
import { useState } from 'react';
import questions from '../../data/questions.json';

import Username from './Username';
import Timer from './Timer';
import QuestionList from './QuestionList';
import QuizResult from './QuizResult';

/* const shuffleQuestions = (array) => {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [
      shuffled[j],
      shuffled[i]
    ];
  }

  return shuffled;
}; */

const Quiz = ({/* isFinish */}) => {
  const [quizQuestions] = useState(() =>
    shuffleQuestions(questions).slice(0, 30)
  );

  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  const handleAnswer = (questionId, answer) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleFinish = () => {
    setFinished(true);
  };

  const correctAnswers = quizQuestions.filter(
    question => answers[question.id] === question.answer
  ).length;

  const errors = Object.keys(answers).length - correctAnswers;

  if (finished) {
    return (
      <QuizResult
        total={quizQuestions.length}
        correct={correctAnswers}
        errors={errors}
        answers={answers}
      />
    );
  }

  return (
    <main className="quiz">

      <header className="quiz__header">
        <Username />
        <Timer />
      </header>

      <QuestionList
        questions={quizQuestions}
        answers={answers}
        onAnswer={handleAnswer}
      />

      <button
        type="button"
        onClick={handleFinish}
      >
        Termina quiz
      </button>

    </main>
  );
};

export default Quiz;
