import { useRef, useState } from 'react';
import QUESTIONS from '../utils/questions';
import quizCompleteImg from '../assets/quiz-complete.png';
import Answers from './Answers';
import QuestionTimer from './QuestionTimer';

export default function Quiz({}) {
  const [userAnswers, setUserAnswers] = useState([]);
  const activeQuestionIndex = userAnswers.length;
  const isQuizCompleted = activeQuestionIndex === QUESTIONS.length;

  const handleSelectAnswer = function (e, i) {
    const correctAnswer = QUESTIONS[activeQuestionIndex].answers[0];
    const selectedAnswer = e.target.textContent;
    setUserAnswers(prevAnswer => {
      return [...prevAnswer, selectedAnswer];
    });
  };

  const handleTimeExpired = function () {
    setUserAnswers(prevAnswer => {
      return [...prevAnswer, null];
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
        <Answers
          shuffledAnswers={shuffledAnswers}
          handleSelectAnswer={handleSelectAnswer}
        />
        <QuestionTimer
          key={activeQuestionIndex}
          handleTimeExpired={handleTimeExpired}
          reset={activeQuestionIndex}
        />
      </div>
    </div>
  );
}
