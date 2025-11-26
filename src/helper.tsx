import * as PIXI from "pixi.js";
import { Theme } from "./theme";
export const createCloud = (x: number, y: number, scale: number) => {
  const cloud = new PIXI.Graphics();
  cloud
    .circle(0, 0, 30)
    .circle(-20, 5, 25)
    .circle(20, 5, 25)
    .circle(10, -10, 20);
  cloud.fill({ color: Theme.cloudColor, alpha: 0.7 });
  cloud.x = x;
  cloud.y = y;
  cloud.scale.set(scale);
  return cloud;
};

export const createBalloon = (app: PIXI.Application<PIXI.Renderer>) => {
  const balloonContainer = new PIXI.Container();
  app.stage.addChild(balloonContainer);

  const balloon = new PIXI.Graphics();
  balloon.circle(0, 0, 50);
  balloon.fill(Theme.balloonColor);

  const balloonBasket = new PIXI.Graphics();
  balloonBasket.rect(-15, 60, 30, 25);
  balloonBasket.fill(Theme.basketColor);

  const balloonString = new PIXI.Graphics();
  balloonString.moveTo(0, 50).lineTo(0, 60);
  balloonString.stroke({ width: 2, color: 0x000000 });

  balloonContainer.addChild(balloonString);
  balloonContainer.addChild(balloon);
  balloonContainer.addChild(balloonBasket);
  balloonContainer.x = app.screen.width / 2;
  balloonContainer.y = app.screen.height - 150;

  return { balloonContainer, balloon };
};
