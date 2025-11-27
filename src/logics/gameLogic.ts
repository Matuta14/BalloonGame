import * as PIXI from "pixi.js";
import { Theme } from "../theme";
import {
  BALLOON_OFFSET,
  BALLOON_SPEED,
  CLOUD_MIN_SIZE,
  CLOUDS_AMOUNT,
  DANGER_ZONE,
  MAX_HEIGHT,
  MIN_POP_HEIGHT,
} from "../constants";
import { createCloud, createBalloon } from "../helper";

type GameCallbacks = {
  setScore: (score: number) => void;
  setHeight: (altitude: number) => void;
  setIsDanger: (danger: boolean) => void;
  setGameState: (state: "start" | "playing" | "landed" | "popped") => void;
};

export const initBalloonGame = async (
  container: HTMLDivElement,
  { setScore, setHeight, setIsDanger, setGameState }: GameCallbacks
) => {
  const app = new PIXI.Application();

  try {
    await app.init({
      width: window.innerWidth,
      height: window.innerHeight,
      backgroundColor: Theme.skyColor,
    });

    if (container) {
      container.appendChild(app.canvas);
    }
  } catch (error) {
    console.error(error);
    return;
  }

  const cloudsContainer = new PIXI.Container();
  app.stage.addChild(cloudsContainer);

  for (let i = 0; i < CLOUDS_AMOUNT; i++) {
    const cloud = createCloud(
      Math.random() * app.screen.width,
      Math.random() * app.screen.height,
      CLOUD_MIN_SIZE + Math.random()
    );
    cloudsContainer.addChild(cloud);
  }

  const { balloonContainer, balloon } = createBalloon(app);

  let currentHeight = 0;
  let currentScore = 0;
  let wiggleTime = 0;

  let randomPopHeight =
    MIN_POP_HEIGHT + (MAX_HEIGHT - MIN_POP_HEIGHT) * Math.random();
  let isGameActive = false;
  let isPopped = false;
  let isLanded = false;

  app.ticker.add(() => {
    if (!isGameActive) return;

    currentHeight += BALLOON_SPEED;
    currentScore = Math.floor(currentHeight * 10);

    setScore(currentScore);
    setHeight(currentHeight);

    balloonContainer.y = app.screen.height - BALLOON_OFFSET - currentHeight * 5;

    wiggleTime += 0.05;
    balloonContainer.x = app.screen.width / 2 + Math.sin(wiggleTime) * 15;

    cloudsContainer.children.forEach((cloud) => {
      cloud.y += 0.5;

      if (cloud.y > app.screen.height + 100) {
        cloud.y = -100;
        cloud.x = Math.random() * app.screen.width;
      }
    });

    if (currentHeight > DANGER_ZONE) {
      setIsDanger(true);
      balloonContainer.rotation = (Math.random() - 0.5) * 0.1;
    }

    if (currentHeight >= randomPopHeight && !isPopped && !isLanded) {
      isPopped = true;
      isGameActive = false;

      balloon.clear();
      balloon
        .circle(-20, -10, 15)
        .circle(20, -10, 15)
        .circle(-15, 15, 12)
        .circle(15, 15, 12);
      balloon.fill(Theme.balloonColor);

      setGameState("popped");
    }
  });

  (window as any).startGame = () => {
    currentHeight = 0;
    currentScore = 0;
    wiggleTime = 0;
    randomPopHeight =
      MIN_POP_HEIGHT + (MAX_HEIGHT - MIN_POP_HEIGHT) * Math.random();
    isGameActive = true;
    isPopped = false;
    isLanded = false;

    balloon.clear();
    balloon.circle(0, 0, 50);
    balloon.fill(Theme.balloonColor);
    balloonContainer.rotation = 0;
    balloonContainer.y = app.screen.height - 150;

    setScore(0);
    setHeight(0);
    setIsDanger(false);
    setGameState("playing");
  };

  (window as any).landBalloon = () => {
    if (isGameActive && !isPopped && !isLanded) {
      isLanded = true;
      isGameActive = false;
      setGameState("landed");
    }
  };

  return app;
};
