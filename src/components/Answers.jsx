import { act, useEffect, useRef, useState } from 'react';
import QUESTIONS from '../utils/questions';

export default function Answers(props) {
  const { onSelectAnswer, activeQuestionIndex } = props;

  const btnRef = useRef();
  const shuffledAnswersRef = useRef();
  const [btnDisable, setBtnDisable] = useState(false);

  const handleSelect = function (e, answer, i) {
    const btnEl = e.target;
    btnEl.classList.value = 'selected';
    setBtnDisable(true);

    setTimeout(() => {
      if (answer === QUESTIONS[activeQuestionIndex].answers[0]) {
        btnEl.classList.value = 'correct';
      } else {
        btnEl.classList.value = 'wrong';
      }

      setTimeout(() => {
        btnEl.classList.value = '';
        btnEl.blur();
        onSelectAnswer(i, answer);
        setBtnDisable(false);
      }, 2000);
    }, 1000);
  };

  if (!shuffledAnswersRef.current) {
    shuffledAnswersRef.current = [...QUESTIONS[activeQuestionIndex].answers];
    shuffledAnswersRef.current.sort(() => Math.random() - 0.5);
  }

  return (
    <>
      <ul id="answers">
        {shuffledAnswersRef.current.map((answer, i) => {
          return (
            <li key={i} className="answer">
              <button
                ref={btnRef}
                onClick={e => handleSelect(e, answer, i)}
                disabled={btnDisable}
              >
                {answer}
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
