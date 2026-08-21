function Assessment({ assessmentData, setAssessmentData, onSubmit }) {
  function handleChange(event) {
    const { name, value } = event.target;

    setAssessmentData((currentData) => ({
      ...currentData,
      [name]: value,
    }));
  }

  return (
    <section className="assessment-section py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-7">
            {/* Heading */}

            <div className="text-center mb-5">
              <p className="text-primary fw-semibold mb-2">SKILL ASSESSMENT</p>

              <h1 className="fw-bold mb-3">Let's discover your path</h1>

              <p className="text-secondary">
                Tell us a little about your interests and experience so
                SkillPilot can recommend a learning path for you.
              </p>
            </div>

            {/* Assessment Form */}

            <form onSubmit={onSubmit}>
              {/* Career Goal */}

              <div className="mb-4">
                <label htmlFor="careerGoal" className="form-label fw-semibold">
                  What career are you interested in?
                </label>

                <select
                  id="careerGoal"
                  name="careerGoal"
                  className="form-select form-select-lg"
                  value={assessmentData.careerGoal}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a career</option>

                  <option value="Frontend Developer">Frontend Developer</option>

                  <option value="Backend Developer">Backend Developer</option>

                  <option value="Data Analyst">Data Analyst</option>

                  <option value="UI/UX Designer">UI/UX Designer</option>
                </select>
              </div>

              {/* Experience */}

              <div className="mb-4">
                <label
                  htmlFor="experienceLevel"
                  className="form-label fw-semibold"
                >
                  What is your experience level?
                </label>

                <select
                  id="experienceLevel"
                  name="experienceLevel"
                  className="form-select form-select-lg"
                  value={assessmentData.experienceLevel}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select your level</option>

                  <option value="Beginner">Beginner</option>

                  <option value="Intermediate">Intermediate</option>

                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              {/* Learning Preference */}

              <div className="mb-4">
                <label
                  htmlFor="learningPreference"
                  className="form-label fw-semibold"
                >
                  How do you prefer to learn?
                </label>

                <select
                  id="learningPreference"
                  name="learningPreference"
                  className="form-select form-select-lg"
                  value={assessmentData.learningPreference}
                  onChange={handleChange}
                  required
                >
                  <option value="">Select a preference</option>

                  <option value="Hands-on Projects">Hands-on Projects</option>

                  <option value="Video Lessons">Video Lessons</option>

                  <option value="Reading">Reading & Documentation</option>

                  <option value="Mixed Learning">
                    A mixture of learning methods
                  </option>
                </select>
              </div>

              {/* Submit */}

              <button type="submit" className="btn btn-primary btn-lg w-100">
                Generate My Learning Path →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Assessment;
