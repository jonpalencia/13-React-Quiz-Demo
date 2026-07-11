import quizCompleteImg from '../assets/quiz-complete.png';
import QUESTIONS from '../utils/questions.js';

export default function Summary({ userAnswers }) {
  const getCalcAvg = function (num) {
    return Math.round((num / userAnswers.length) * 100);
  };

  const skippedAnswers = userAnswers.filter(answer => answer === null) // prettier-ignore
  const correctAnswersArr = userAnswers.filter((answer, i) => answer === QUESTIONS[i].answers[0]); // prettier-ignore
  const wrongAnswersArr = userAnswers.filter(
    (answer, i) => answer !== QUESTIONS[i].answers[0] && answer !== null,
  );

  const correctAnswersAvg = getCalcAvg(correctAnswersArr.length);
  const skipResultAvg = getCalcAvg(skippedAnswers.length);
  const wrongAnswersAvg = getCalcAvg(wrongAnswersArr.length);

  const answersListResult = userAnswers.map((answer, i) => {
    const questionText = QUESTIONS[i].text;
    let answerClass;
    if (answer === null) {
      answerClass = 'skipped';
    } else if (answer === QUESTIONS[i].answers[0]) {
      answerClass = 'correct';
    } else {
      answerClass = 'wrong';
    }

    return (
      <li key={i + 1}>
        <h3>{i + 1}</h3>
        <p className="question">{questionText}</p>
        <p className={`user-answer ${answerClass}`}>{answer ?? 'Skipped'}</p>
      </li>
    );
  });

  return (
    <div id="summary">
      <img src={quizCompleteImg} alt="Trophy icon" />
      <h2>Quiz Completed</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{skipResultAvg}%</span>
          <span className="text">Skipped</span>
        </p>
        <p>
          <span className="number">{correctAnswersAvg}%</span>
          <span className="text">Answered correctly</span>
        </p>
        <p>
          <span className="number">{wrongAnswersAvg}%</span>
          <span className="text">Answered Incorectly</span>
        </p>
      </div>
      <ol>{answersListResult}</ol>
    </div>
  );
}
