import { useState } from 'react';
import QUESTIONS from '../utils/questions';
import quizCompleteImg from '../assets/quiz-complete.png';
import QuestionTimer from './QuestionTimer';
import Questions from './Questions';

export default function Quiz({}) {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;
  const isQuizCompleted = activeQuestionIndex === QUESTIONS.length;

  const handleSelectAnswer = function (e, i) {
    const correctAnswer = QUESTIONS[activeQuestionIndex].answers[0];
    const selectedAnswer = e.target.textContent;
    setUserAnswers(ans => {
      return [...ans, selectedAnswer];
    });
  };

  if (isQuizCompleted) {
    return (
      <div id="summary">
        <img src={quizCompleteImg} alt="Quiz Trophy" />
        <h2>Quiz Completed</h2>
      </div>
    );
  }

  const shuffledAnswers = [...QUESTIONS[activeQuestionIndex].answers];
  shuffledAnswers.sort(() => Math.random() - 0.5);

  return (
    <div id="quiz">
      <div id="question">
        <h2>{QUESTIONS[activeQuestionIndex].text}</h2>
        <Questions
          shuffledAnswers={shuffledAnswers}
          handleSelectAnswer={handleSelectAnswer}
        />
        {/* <ul id="answers">
          {shuffledAnswers.map((answer, i) => {
            return (
              <li key={i} className="answer">
                <button onClick={e => handleSelectAnswer(e, i)}>
                  {answer}
                </button>
              </li>
            );
          })}
        </ul> */}
        <QuestionTimer reset={activeQuestionIndex} />
      </div>
    </div>
  );
}
