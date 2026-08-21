function Profile({ userName, onBack }) {
  return (
    <section className="profile-section py-5">
      <div className="container">

        <div className="row justify-content-center">

          <div className="col-12 col-md-8 col-lg-6">

            <div className="card border-0 shadow-sm">

              <div className="card-body p-4 p-md-5 text-center">

                <div
                  className="profile-avatar mx-auto mb-4"
                  aria-hidden="true"
                >
                  👤
                </div>

                <p className="text-primary fw-semibold text-uppercase mb-2">
                  SkillPilot Profile
                </p>

                <h1 className="h3 fw-bold mb-2">
                  {userName || "SkillPilot User"}
                </h1>

                <p className="text-secondary mb-4">
                  Your personalized learning journey is
                  powered by your goals, interests, and progress.
                </p>

                <div className="d-grid gap-2">

                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={onBack}
                  >
                    Back to Dashboard
                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Profile;