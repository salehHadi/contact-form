import { useState } from "react";
import g2 from "../img/Group2.svg";
import g2s from "../img/Frame2s.svg";
import g3 from "../img/Group3.svg";
import g3s from "../img/Frame3s.svg";

export default function useSliderCaptcha() {
  const [verified, setVerified] = useState(false);
  const [currentNum, setCurrentNum] = useState(1);

  const display = {
    1: { image: g2, solution: g2s, answer: { min: 158, max: 160 } },
    2: { image: g3, solution: g3s, answer: { min: 113, max: 116 } },
  };

  const handleRequestPuzzle = async () => {
    const nextNum = currentNum === 1 ? 2 : 1;
    setCurrentNum(nextNum);
    return {
      bgUrl: display[nextNum].image,
      puzzleUrl: display[nextNum].solution,
    };
  };

  const handleVerify = async (data) => {
    if (
      data.x > display[currentNum].answer.min &&
      data.x < display[currentNum].answer.max
    ) {
      setVerified(true);
      return Promise.resolve();
    } else {
      setVerified(false);
      return Promise.reject();
    }
  };

  return { verified, handleRequestPuzzle, handleVerify };
}
