function Roadmap({ userName, assessmentData, onViewAIInsights }) {
  const roadmapData = {
    "Frontend Developer": [
      {
        step: 1,
        title: "HTML & CSS",
        description:
          "Build a strong foundation in semantic HTML, CSS layouts, responsive design, and accessibility.",
        icon: "🎨",
      },
      {
        step: 2,
        title: "JavaScript Fundamentals",
        description:
          "Learn variables, functions, arrays, objects, DOM manipulation, events, and modern JavaScript.",
        icon: "⚡",
      },
      {
        step: 3,
        title: "Git & GitHub",
        description:
          "Learn version control and how to collaborate, manage projects, and publish your work.",
        icon: "🔧",
      },
      {
        step: 4,
        title: "React",
        description:
          "Build component-based applications using props, state, hooks, forms, and reusable components.",
        icon: "⚛️",
      },
      {
        step: 5,
        title: "APIs & Integration",
        description:
          "Learn how frontend applications communicate with APIs and work with real-world data.",
        icon: "🔗",
      },
    ],

    "Backend Developer": [
      {
        step: 1,
        title: "Programming Fundamentals",
        description:
          "Strengthen your understanding of programming logic, functions, data structures, and problem solving.",
        icon: "💻",
      },
      {
        step: 2,
        title: "Node.js",
        description:
          "Learn how JavaScript can be used to build server-side applications.",
        icon: "🟢",
      },
      {
        step: 3,
        title: "Express",
        description:
          "Build APIs and backend services using Express and modern JavaScript.",
        icon: "🚀",
      },
      {
        step: 4,
        title: "Databases",
        description:
          "Learn how applications store, retrieve, update, and manage data.",
        icon: "🗄️",
      },
      {
        step: 5,
        title: "API Development",
        description: "Build structured, secure, and maintainable REST APIs.",
        icon: "🔗",
      },
    ],

    "Data Analyst": [
      {
        step: 1,
        title: "Data Fundamentals",
        description:
          "Understand datasets, variables, data quality, and basic analytical concepts.",
        icon: "📊",
      },
      {
        step: 2,
        title: "Excel & Spreadsheets",
        description:
          "Learn formulas, data cleaning, pivot tables, and practical spreadsheet analysis.",
        icon: "📈",
      },
      {
        step: 3,
        title: "SQL",
        description:
          "Learn how to query, filter, join, and analyze data stored in databases.",
        icon: "🗄️",
      },
      {
        step: 4,
        title: "Data Visualization",
        description:
          "Turn data into meaningful charts, dashboards, and visual stories.",
        icon: "📉",
      },
      {
        step: 5,
        title: "Python for Data",
        description:
          "Use Python and popular data tools to perform deeper analysis.",
        icon: "🐍",
      },
    ],

    "UI/UX Designer": [
      {
        step: 1,
        title: "Design Fundamentals",
        description:
          "Understand visual hierarchy, typography, spacing, color, and composition.",
        icon: "🎨",
      },
      {
        step: 2,
        title: "User Research",
        description:
          "Learn how to understand users, their needs, behaviors, and problems.",
        icon: "🔎",
      },
      {
        step: 3,
        title: "Wireframing",
        description: "Translate ideas into structured layouts and user flows.",
        icon: "📝",
      },
      {
        step: 4,
        title: "UI Design",
        description:
          "Create polished and accessible interfaces using modern design principles.",
        icon: "🖥️",
      },
      {
        step: 5,
        title: "Prototyping",
        description:
          "Build interactive prototypes and test your designs with users.",
        icon: "✨",
      },
    ],
  };

  const selectedRoadmap = roadmapData[assessmentData.careerGoal] || [];

  return (
    <section className="roadmap-section py-5">
      <div className="container">
        {/* Header */}

        <div className="text-center mb-5">
          <p className="text-primary fw-semibold mb-2">
            YOUR PERSONALIZED ROADMAP
          </p>

          <h1 className="fw-bold mb-3">
            Your {assessmentData.careerGoal} journey
          </h1>

          <p className="text-secondary mx-auto">
            Great job, {userName}! Based on your assessment, we've created a
            learning path to help you move toward your career goal.
          </p>
        </div>

        {/* Assessment summary */}

        <div className="row justify-content-center mb-5">
          <div className="col-12 col-md-10 col-lg-8">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h2 className="h5 fw-bold mb-3">Your Assessment</h2>

                <div className="row g-3">
                  <div className="col-12 col-md-4">
                    <small className="text-secondary d-block">
                      Career Goal
                    </small>

                    <strong>{assessmentData.careerGoal}</strong>
                  </div>

                  <div className="col-12 col-md-4">
                    <small className="text-secondary d-block">Experience</small>

                    <strong>{assessmentData.experienceLevel}</strong>
                  </div>

                  <div className="col-12 col-md-4">
                    <small className="text-secondary d-block">
                      Learning Style
                    </small>

                    <strong>{assessmentData.learningPreference}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Roadmap */}

        <div className="row justify-content-center">
          <div className="col-12 col-lg-9">
            {selectedRoadmap.map((item) => (
              <div
                className="card roadmap-card border-0 shadow-sm mb-4"
                key={item.step}
              >
                <div className="card-body p-4">
                  <div className="d-flex align-items-start">
                    {/* Step number */}

                    <div
                      className="roadmap-step-number bg-primary text-white rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 me-3"
                      style={{
                        width: "48px",
                        height: "48px",
                      }}
                    >
                      {item.step}
                    </div>

                    {/* Content */}

                    <div>
                      <div className="fs-3 mb-2">{item.icon}</div>

                      <h2 className="h5 fw-bold">{item.title}</h2>

                      <p className="text-secondary mb-0">{item.description}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Next step */}

        <div className="text-center mt-5">
          <button
            type="button"
            className="btn btn-primary"
            onClick={onViewAIInsights}
          >
            View AI Insights →
          </button>
        </div>
      </div>
    </section>
  );
}

export default Roadmap;
