import styled from "styled-components";
import { Theme } from "../theme";

export const GameContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100vh;
  overflow: hidden;
  background: ${Theme.skyGradient};
`;

export const MainWrapper = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
`;

export const ScoreDisplay = styled.div`
  background: ${Theme.modalBg}
  padding: 15px 30px;
  border-radius: 10px;
  font-size: 24px;
  font-weight: bold;
  color: #333;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
`;

export const HeightBar = styled.div`
  width: 200px;
  height: 20px;
  background: rgba(255, 255, 255, 0.5);
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid white;
  margin-bottom: auto;
`;

export const HeightProgress = styled.div<{
  $progress: number;
  $danger: boolean;
}>`
  height: 100%;
  width: ${(props) => props.$progress}%;
  background: ${(props) => (props.$danger ? Theme.dangerRed : Theme.safeGreen)};
  transition: width 0.1s linear, background 0.3s;
`;

export const ButtonContainer = styled.div`
  pointer-events: all;
  margin-bottom: 40px;
`;

export const LandButton = styled.button`
  background: ${Theme.safeGreen};
  color: white;
  border: none;
  padding: 20px 40px;
  font-size: 24px;
  font-weight: bold;
  border-radius: 50px;
  cursor: pointer;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.2);
  transition: all 0.2s;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    background: linear-gradient(to bottom, #5cbf60, #4caf50);
  }

  &:active {
    transform: translateY(0);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  }
`;

export const Modal = styled.div<{ $show: boolean }>`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  text-align: center;
  pointer-events: all;
  display: ${(props) => (props.$show ? "block" : "none")};
  min-width: 300px;
`;

export const ModalTitle = styled.h2<{ $success: boolean }>`
  color: ${(props) => (props.$success ? Theme.green : Theme.red)};
  font-size: 32px;
  margin: 0 0 20px 0;
`;

export const ModalScore = styled.p`
  font-size: 24px;
  margin: 15px 0;
  color: #333;
`;

export const PlayAgainButton = styled.button`
  background: ${Theme.buttonBg};
  color: white;
  border: none;
  padding: 15px 30px;
  font-size: 18px;
  font-weight: bold;
  border-radius: 30px;
  cursor: pointer;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  transition: all 0.2s;
  margin-top: 20px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
  }
`;

export const StartScreen = styled(Modal)`
  display: ${(props) => (props.$show ? "flex" : "none")};
  flex-direction: column;
  gap: 20px;
`;

export const Instructions = styled.p`
  font-size: 16px;
  line-height: 1.6;
  font-weight: 600;
  margin: 10px 0;
`;
