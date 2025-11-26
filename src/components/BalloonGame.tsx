import { useEffect, useRef, useState } from "react";
import * as PIXI from "pixi.js";
import {
  GameContainer,
  MainWrapper,
  ScoreDisplay,
  ButtonContainer,
  LandButton,
  StartScreen,
  ModalTitle,
  Instructions,
  PlayAgainButton,
  Modal,
  ModalScore,
  HeightBar,
  HeightProgress,
} from "../styles/styles";

import { initBalloonGame } from "../logics/gameLogic";

type GameState = "start" | "playing" | "landed" | "popped";

const BalloonGame = () => {
  const canvasRef = useRef<HTMLDivElement>(null);
  const appRef = useRef<PIXI.Application | null>(null);
  const [score, setScore] = useState(0);
  const [height, setHeight] = useState(0);
  const [gameState, setGameState] = useState<GameState>("start");
  const [isDanger, setIsDanger] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;

    const initApp = async () => {
      const app = await initBalloonGame(canvasRef.current!, {
        setScore,
        setHeight,
        setIsDanger,
        setGameState,
      });
      if (app) appRef.current = app;
    };

    initApp();

    return () => {
      if (appRef.current) {
        appRef.current.destroy(true, { children: true });
        appRef.current = null;
      }
    };
  }, []);

  const handleStart = () => {
    (window as any).startGame();
  };

  const handleLand = () => {
    (window as any).landBalloon();
  };

  const handlePlayAgain = () => {
    (window as any).startGame();
  };

  return (
    <GameContainer>
      <div ref={canvasRef} />

      <MainWrapper>
        {gameState === "playing" && (
          <>
            <ScoreDisplay>Score: {score}</ScoreDisplay>
            <HeightBar>
              <HeightProgress $progress={height} $danger={isDanger} />
            </HeightBar>
            <ButtonContainer>
              <LandButton onClick={handleLand}>🪂 Land Now</LandButton>
            </ButtonContainer>
          </>
        )}

        <StartScreen $show={gameState === "start"}>
          <ModalTitle $success={true}>🎈 Balloon Adventure</ModalTitle>
          <Instructions>
            Rise as high as you can to collect points!
            <br />
            But be careful - the higher you go, the more dangerous it gets.
            <br />
            <strong>Land before your balloon pops!</strong>
          </Instructions>
          <PlayAgainButton onClick={handleStart}>
            Start Adventure
          </PlayAgainButton>
        </StartScreen>

        <Modal $show={gameState === "landed"}>
          <ModalTitle $success={true}>🎉 Safe Landing!</ModalTitle>
          <ModalScore>Final Score: {score}</ModalScore>
          <p>You landed safely and collected all your points!</p>
          <PlayAgainButton onClick={handlePlayAgain}>
            Play Again
          </PlayAgainButton>
        </Modal>

        <Modal $show={gameState === "popped"}>
          <ModalTitle $success={false}>💥 Balloon Popped!</ModalTitle>
          <ModalScore>Score: {score}</ModalScore>
          <p>You went too high and the balloon burst!</p>
          <PlayAgainButton onClick={handlePlayAgain}>Try Again</PlayAgainButton>
        </Modal>
      </MainWrapper>
    </GameContainer>
  );
};

export default BalloonGame;
