import { useState, useEffect } from 'react';

interface QuestionCardProps {
  question: string;
  category: string;
  questionNumber: number;
  totalQuestions: number;
  sampleAnswer: string;
}

const TIME_LIMIT = 60;

function QuestionCard({
  question,
  category,
  questionNumber,
  totalQuestions,
  sampleAnswer,
}: QuestionCardProps) {
  const [userAnswer, setUserAnswer] = useState('');
  const [showSample, setShowSample] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(TIME_LIMIT);

  useEffect(() => {
    if (secondsLeft === 0) return;
    const intervalId = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [secondsLeft]);

  const isTimeUp = secondsLeft === 0;

  return (
    <div className="question-card" data-index={`${questionNumber} / ${totalQuestions}`}>
      <div className="card-header">
        <p className="question-label">
          Question {questionNumber} of {totalQuestions}
        </p>
        <p className={`timer ${isTimeUp ? 'timer-up' : ''}`}>
          {isTimeUp ? "Time's up" : `0:${secondsLeft.toString().padStart(2, '0')}`}
        </p>
      </div>

      <h2>{question}</h2>
      <p className="question-category">{category}</p>

      <div className="answer-section">
        <label className="answer-label" htmlFor="answer">Your answer</label>
        <textarea
          id="answer"
          className="answer-input"
          placeholder="Type your answer here..."
          value={userAnswer}
          onChange={(e) => setUserAnswer(e.target.value)}
          rows={5}
        />
      </div>

      <button className="reveal-button" onClick={() => setShowSample(true)}>
        Reveal Model Answer
      </button>

      {showSample && (
        <div className="sample-answer">
          <p className="sample-label">Model Answer</p>
          <p>{sampleAnswer}</p>
        </div>
      )}
    </div>
  );
}

export default QuestionCard;