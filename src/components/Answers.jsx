import { useImperativeHandle, useRef } from 'react';

export default function Answers({ shuffledAnswers, handleSelectAnswer }) {
  return (
    <>
      <ul id="answers">
        {shuffledAnswers.map((answer, i) => {
          return (
            <li key={i} className="answer">
              <button onClick={e => handleSelectAnswer(e, i)}>{answer}</button>
            </li>
          );
        })}
      </ul>
    </>
  );
}
