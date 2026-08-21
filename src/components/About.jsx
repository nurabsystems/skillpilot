function About({ onBack }) {
  return (
    <section className="about-section py-5">
      <div className="container">

        <div className="row justify-content-center">

          <div className="col-12 col-lg-9">

            <div className="text-center mb-5">

              <p className="text-primary fw-semibold text-uppercase mb-2">
                About SkillPilot
              </p>

              <h1 className="display-5 fw-bold">
                Learn with direction.
              </h1>

              <p className="lead text-secondary mt-3">
                SkillPilot is a personalized learning and
                career companion designed to help learners
                discover meaningful career paths and develop
                the skills needed to pursue them.
              </p>

            </div>


            <div className="row g-4">

              <div className="col-12 col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4 text-center">

                    <div className="fs-1 mb-3">
                      🧭
                    </div>

                    <h2 className="h5 fw-bold">
                      Discover
                    </h2>

                    <p className="text-secondary mb-0">
                      Explore career directions that align
                      with your interests and goals.
                    </p>

                  </div>
                </div>
              </div>


              <div className="col-12 col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4 text-center">

                    <div className="fs-1 mb-3">
                      📚
                    </div>

                    <h2 className="h5 fw-bold">
                      Learn
                    </h2>

                    <p className="text-secondary mb-0">
                      Follow structured learning paths and
                      build practical skills.
                    </p>

                  </div>
                </div>
              </div>


              <div className="col-12 col-md-4">
                <div className="card h-100 border-0 shadow-sm">
                  <div className="card-body p-4 text-center">

                    <div className="fs-1 mb-3">
                      🚀
                    </div>

                    <h2 className="h5 fw-bold">
                      Grow
                    </h2>

                    <p className="text-secondary mb-0">
                      Turn your learning progress into
                      meaningful career opportunities.
                    </p>

                  </div>
                </div>
              </div>

            </div>


            <div className="text-center mt-5">

              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={onBack}
              >
                ← Back to Dashboard
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default About;