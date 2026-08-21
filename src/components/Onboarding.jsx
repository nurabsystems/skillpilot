function Onboarding({ userName, setUserName, onContinue }) {
  return (
    <section className="onboarding-section">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <div className="text-center">
              <div className="mb-4">
                <span className="display-4">👋</span>
              </div>

              <h1 className="fw-bold mb-3">Welcome to SkillPilot</h1>

              <p className="lead text-secondary mb-4">
                Your personal learning and career companion.
              </p>

              <form onSubmit={onContinue}>
                <div className="mb-3 text-start">
                  <label htmlFor="userName" className="form-label fw-semibold">
                    What's your name?
                  </label>

                  <input
                    type="text"
                    id="userName"
                    className="form-control form-control-lg"
                    placeholder="Enter your name"
                    value={userName}
                    onChange={(event) => setUserName(event.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary btn-lg w-100">
                  Continue →
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Onboarding;
