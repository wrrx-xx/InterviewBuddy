import { useState } from 'react';
import Landing from './Landing';
import QuestionCard from './QuestionCard';
import SessionHeader from './SessionHeader';
import { questions } from './question';

const TRANSITION_DURATION = 400; // ms — must match the CSS animation duration

function App() {
  const [hasStarted, setHasStarted] = useState(false);
  const [isExiting, setIsExiting] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  const currentQuestion = questions[currentIndex];
  const isLastQuestion = currentIndex === questions.length - 1;

  const handleStart = () => {
    setIsExiting(true);
    setTimeout(() => {
      setHasStarted(true);
      setIsExiting(false);
    }, TRANSITION_DURATION);
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) => prevIndex + 1);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setHasStarted(false);
  };

  return (
    <div className="app">
      {!hasStarted ? (
        <Landing
          onStart={handleStart}
          totalQuestions={questions.length}
          isExiting={isExiting}
        />
      ) : currentQuestion ? (
        <div className="session session-enter">
          <SessionHeader
            currentIndex={currentIndex}
            totalQuestions={questions.length}
            onExit={handleRestart}
          />
          <div className="session-body">
            <QuestionCard
              key={currentQuestion.id}
              question={currentQuestion.text}
              category={currentQuestion.category}
              questionNumber={currentIndex + 1}
              totalQuestions={questions.length}
              sampleAnswer={currentQuestion.sampleAnswer}
            />
            <button onClick={handleNext} disabled={isLastQuestion} className="next-button">
              {isLastQuestion ? 'Last question' : 'Next Question →'}
            </button>
          </div>
        </div>
      ) : (
        <div className="complete">
          <h2>You're done! 🎉</h2>
          <p>You practiced all {questions.length} questions.</p>
          <button onClick={handleRestart}>Restart</button>
        </div>
      )}
    </div>
  );
}

export default App;