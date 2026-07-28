interface SessionHeaderProps {
  currentIndex: number;
  totalQuestions: number;
  onExit: () => void;
}

function SessionHeader({ currentIndex, totalQuestions, onExit }: SessionHeaderProps) {
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <header className="session-header">
      <div className="session-header-top">
        <span className="logo">InterviewBuddy</span>
        <button className="exit-link" onClick={onExit}>
          Exit practice
        </button>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${progressPercent}%` }} />
      </div>
    </header>
  );
}

export default SessionHeader;