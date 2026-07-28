interface LandingProps {
  onStart: () => void;
  totalQuestions: number;
  isExiting: boolean;
}

const FEATURES = [
  {
    title: 'Timed practice',
    description: 'Every question runs on a real clock, so you build the instinct to answer concisely under pressure.',
  },
  {
    title: 'Model answers',
    description: 'Compare your response against a strong example answer, then see exactly where yours could improve.',
  },
  {
    title: 'Behavioral & technical',
    description: 'A mixed question bank covering both soft-skill and technical rounds, so you prep for the whole loop.',
  },
];

const STEPS = [
  { number: '01', title: 'Pick a question', description: 'Get a real behavioral or technical interview question.' },
  { number: '02', title: 'Answer on the clock', description: 'Type your response within the time limit, just like the real thing.' },
  { number: '03', title: 'Compare & improve', description: 'Reveal the model answer and see what a strong response looks like.' },
];

function Landing({ onStart, totalQuestions, isExiting }: LandingProps) {
  return (
    <div className={`landing ${isExiting ? 'landing-exit' : ''}`}>
      <nav className="landing-nav">
        <span className="logo">InterviewBuddy</span>
        <div className="nav-links">
          <a href="#features">Features</a>
          <a href="#how-it-works">How it works</a>
          <button className="nav-cta" onClick={onStart}>Start Practice</button>
        </div>
      </nav>

      <div className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Mock Interview Practice</p>
          <h1>
            Walk into your next interview
            <br />
            already having answered it.
          </h1>
          <p className="hero-subtext">
            Practice real behavioral and technical questions on the clock,
            then compare your answer against a model response — no
            scheduling, no pressure, just reps.
          </p>
          <button className="cta-button" onClick={onStart}>
            Start Practice
          </button>
          <p className="hero-meta">{totalQuestions} questions · Free · No sign-up</p>
        </div>

        <div className="hero-visual">
          <div className="preview-card" data-index="1 / 5">
            <p className="question-label">Question 1 of 5</p>
            <h2>Tell me about yourself.</h2>
            <p className="question-category">Behavioral</p>
            <div className="preview-line" />
            <div className="preview-line short" />
          </div>
        </div>
      </div>

      <section id="features" className="features">
        <p className="section-eyebrow">Why InterviewBuddy</p>
        <div className="features-grid">
          {FEATURES.map((feature) => (
            <div className="feature-card" key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="how-it-works">
        <p className="section-eyebrow">How it works</p>
        <div className="steps">
          {STEPS.map((step) => (
            <div className="step" key={step.number}>
              <span className="step-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="footer-cta">
        <h2>Ready to run through a few questions?</h2>
        <button className="cta-button" onClick={onStart}>
          Start Practice
        </button>
      </section>

      <footer className="landing-footer">
        <span>InterviewBuddy</span>
        <span>Built for practice, not pressure.</span>
      </footer>
    </div>
  );
}

export default Landing;