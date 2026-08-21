function AIInsights({
  userName,
  assessmentData,
  onBackToRoadmap,
}) {
  if (!assessmentData) {
    return (
      <section className="py-5">
        <div className="container">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4 text-center">
              <div className="fs-1 mb-3">🤖</div>

              <h1 className="h4 fw-bold">
                AI Insights
              </h1>

              <p className="text-secondary">
                Complete your assessment first to receive
                personalized learning insights.
              </p>

              <button
                type="button"
                className="btn btn-primary"
                onClick={onBackToRoadmap}
              >
                Back to Roadmap
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const careerGoal =
    assessmentData.careerGoal || "Technology Professional";

  const experienceLevel =
    assessmentData.experienceLevel || "Beginner";

  const learningPreference =
    assessmentData.learningPreference || "Hands-on Projects";

  const recommendations = [
    `Build your foundation in ${careerGoal}-related skills.`,
    `Use your ${learningPreference.toLowerCase()} preference to reinforce what you learn.`,
    `Start with practical projects appropriate for your ${experienceLevel.toLowerCase()} level.`,
    "Document your progress and build a portfolio as you develop.",
  ];

  return (
    <section className="ai-insights-section py-5">
      <div className="container">

        {/* Header */}

        <div className="row align-items-center g-4 mb-5">

          <div className="col-12 col-lg-7">

            <p className="text-primary fw-semibold text-uppercase mb-2">
              SkillPilot AI
            </p>

            <h1 className="display-5 fw-bold mb-3">
              Your AI Learning Insights 🤖
            </h1>

            <p className="lead text-secondary">
              {userName}, we've analyzed your learning profile
              and created some personalized guidance for your
              journey.
            </p>

          </div>

          <div className="col-12 col-lg-5">

            <div className="ai-insights-image-wrapper">
              <img
                src="/images/hero.png"
                alt="SkillPilot AI guiding a learner through career and learning paths"
                className="img-fluid ai-insights-image"
              />
            </div>

          </div>

        </div>


        {/* Profile summary */}

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">

            <h2 className="h5 fw-bold mb-4">
              Your Learning Profile
            </h2>

            <div className="row g-4">

              <div className="col-12 col-md-4">
                <div className="insight-summary-item">
                  <small className="text-secondary d-block">
                    Career Goal
                  </small>

                  <strong>
                    {careerGoal}
                  </strong>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div className="insight-summary-item">
                  <small className="text-secondary d-block">
                    Experience Level
                  </small>

                  <strong>
                    {experienceLevel}
                  </strong>
                </div>
              </div>

              <div className="col-12 col-md-4">
                <div className="insight-summary-item">
                  <small className="text-secondary d-block">
                    Learning Preference
                  </small>

                  <strong>
                    {learningPreference}
                  </strong>
                </div>
              </div>

            </div>

          </div>
        </div>


        {/* AI recommendations */}

        <div className="row g-4">

          <div className="col-12 col-md-6">

            <div className="card h-100 border-0 shadow-sm ai-insight-card">

              <div className="card-body p-4">

                <div
                  className="fs-1 mb-3"
                  aria-hidden="true"
                >
                  🎯
                </div>

                <h2 className="h4 fw-bold">
                  Your Recommended Focus
                </h2>

                <p className="text-secondary">
                  Based on your assessment, your current
                  focus should be developing skills that
                  directly support your career goal.
                </p>

                <div className="alert alert-primary border-0 mb-0">
                  <strong>{careerGoal}</strong>
                  <br />
                  Build practical skills and projects that
                  demonstrate your progress.
                </div>

              </div>

            </div>

          </div>


          <div className="col-12 col-md-6">

            <div className="card h-100 border-0 shadow-sm ai-insight-card">

              <div className="card-body p-4">

                <div
                  className="fs-1 mb-3"
                  aria-hidden="true"
                >
                  🚀
                </div>

                <h2 className="h4 fw-bold">
                  Recommended Next Steps
                </h2>

                <ul className="list-group list-group-flush">

                  {recommendations.map(
                    (recommendation, index) => (
                      <li
                        key={index}
                        className="list-group-item px-0 bg-transparent"
                      >
                        <span
                          className="text-primary fw-bold me-2"
                          aria-hidden="true"
                        >
                          ✓
                        </span>

                        {recommendation}
                      </li>
                    )
                  )}

                </ul>

              </div>

            </div>

          </div>

        </div>


        {/* Back button */}

        <div className="text-center mt-5">

          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={onBackToRoadmap}
          >
            ← Back to Roadmap
          </button>

        </div>

      </div>
    </section>
  );
}

export default AIInsights;