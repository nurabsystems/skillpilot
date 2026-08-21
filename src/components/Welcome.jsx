function Welcome({ userName, onContinue }) {
  return (
    <section className="welcome-section py-5">
      <div className="container">

        <div className="row align-items-center g-5">

          {/* Hero Content */}

          <div className="col-12 col-lg-6">

            <div className="hero-content">

              <p className="text-uppercase fw-semibold text-primary mb-2">
                Welcome to SkillPilot
              </p>

              <h1 className="display-4 fw-bold mb-3">
                Welcome, {userName}! 👋
              </h1>

              <p className="lead text-secondary mb-3">
                Your career. Your roadmap. Guided by AI.
              </p>

              <p className="text-secondary mb-4">
                Discover your strengths, build in-demand skills,
                and move toward your career goals with a
                personalized learning journey.
              </p>

              <button
                type="button"
                className="btn btn-primary btn-lg px-4 hero-button"
                onClick={onContinue}
              >
                Start Your Journey →
              </button>

            </div>

          </div>


          {/* AI Generated Image */}

          <div className="col-12 col-lg-6">

            <div className="hero-image-wrapper">

              <img
                src="images/hero.png"
                alt="SkillPilot AI helping a learner explore a personalized career roadmap"
                className="img-fluid hero-image"
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Welcome;