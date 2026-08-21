import Features from "./Features";

function Dashboard({ userName, onStartAssessment }) {
  return (
    <section className="dashboard-section py-4">
      <div className="container">

        {/* Greeting */}

        <div className="mb-4">
          <p className="text-primary fw-semibold mb-1">
            SKILLPILOT AI
          </p>

          <h1 className="fw-bold">
            Welcome back, {userName}! 👋
          </h1>

          <p className="text-secondary">
            Ready to explore your learning journey?
          </p>
        </div>


        {/* Assessment Card */}

        <div className="card border-0 shadow-sm mb-4">
          <div className="card-body p-4">

            <div className="fs-1 mb-3">
              🎯
            </div>

            <h2 className="h4 fw-bold">
              Discover Your Learning Path
            </h2>

            <p className="text-secondary">
              Tell SkillPilot about your interests and
              experience, and we'll recommend a path
              designed around your goals.
            </p>

            <button
              type="button"
              className="btn btn-primary"
              onClick={onStartAssessment}
            >
              Start Assessment →
            </button>

          </div>
        </div>


        {/* Explore */}

        <h2 className="h5 fw-bold mb-3">
          Explore SkillPilot
        </h2>

        <div className="row g-3">

          {/* Career Card */}

          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">

                <div className="fs-2">
                  🧭
                </div>

                <h3 className="h5 fw-bold mt-3">
                  Explore Careers
                </h3>

                <p className="text-secondary">
                  Discover skills and career paths.
                </p>

              </div>
            </div>
          </div>


          {/* Skills Card */}

          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">

                <div className="fs-2">
                  📚
                </div>

                <h3 className="h5 fw-bold mt-3">
                  Learning Skills
                </h3>

                <p className="text-secondary">
                  Find skills worth developing.
                </p>

              </div>
            </div>
          </div>


          {/* AI Card */}

          <div className="col-12 col-md-4">
            <div className="card h-100 border-0 shadow-sm">
              <div className="card-body">

                <div className="fs-2">
                  🤖
                </div>

                <h3 className="h5 fw-bold mt-3">
                  AI Insights
                </h3>

                <p className="text-secondary">
                  Get personalized recommendations.
                </p>

              </div>
            </div>
          </div>

        </div>

      </div>
      

      {/* Features Card */}
      <Features />



    </section>
  );
}

export default Dashboard;