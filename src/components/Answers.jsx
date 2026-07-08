import { useEffect, useState } from 'react';
import QUESTIONS from '../utils/questions';

export default function Answers({ onSelectAnswer, activeQuestionIndex }) {
  const [answerState, setAnswerState] = useState('');
  const shuffledAnswers = [...QUESTIONS[activeQuestionIndex].answers];
  shuffledAnswers.sort(() => Math.random() - 0.5);

  //:TODO: Need to Complete this feature
  const handleSelect = function (index, answer) {
    const correctAnswer = QUESTIONS[activeQuestionIndex].answers[0];
    const isSelected = QUESTIONS[activeQuestionIndex].answers[index];
    const userAnswer = answer;

    onSelectAnswer(index);
  };

  // useEffect(() => {
  //   const timeout = setTimeout(setAnswerState(''), 2000);

  //   return () => {
  //     clearTimeout(timeout);
  //   };
  // }, []);

  return (
    <>
      <ul id="answers">
        {shuffledAnswers.map((answer, i) => {
          const correctAnswer = QUESTIONS[activeQuestionIndex].answers[0];
          const isSelected = QUESTIONS[activeQuestionIndex].answers[i];
          let styleClass = '';

          if (correctAnswer === answer && isSelected) {
            styleClass = 'correct';
          } else {
            styleClass = 'wrong';
          }

          return (
            <li key={i} className="answer">
              {/* <button onClick={() => handleSelectAnswer(i)}>{answer}</button> */}
              <button
                className={styleClass}
                onClick={() => handleSelect(i, answer)}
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
