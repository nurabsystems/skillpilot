function Features() {
  const features = [
    {
      icon: "🎯",
      title: "Personalized Learning",
      description:
        "Get learning recommendations based on your goals and experience.",
    },
    {
      icon: "🤖",
      title: "AI Insights",
      description:
        "Receive intelligent suggestions to help guide your learning journey.",
    },
    {
      icon: "🧭",
      title: "Career Discovery",
      description:
        "Explore career paths and discover the skills you need to grow.",
    },
  ];

  return (
    <section className="features-section py-5">
      <div className="container">

        {/* Section heading */}

        <div className="text-center mb-5">

          <p className="text-primary fw-semibold mb-2">
            WHY SKILLPILOT?
          </p>

          <h2 className="fw-bold">
            Everything you need to grow
          </h2>

          <p className="text-secondary mx-auto" style={{ maxWidth: "600px" }}>
            SkillPilot helps you discover career opportunities,
            identify important skills, and build a personalized
            learning journey.
          </p>

        </div>


        {/* Feature cards */}

        <div className="row g-4">

          {features.map((feature) => (
            <div
              className="col-12 col-md-4"
              key={feature.title}
            >

             <div className="card feature-card h-100 border-0 shadow-sm">

                <div className="card-body p-4">

                  <div
                    className="fs-1 mb-3"
                    aria-hidden="true"
                  >
                    {feature.icon}
                  </div>

                  <h3 className="h5 fw-bold">
                    {feature.title}
                  </h3>

                  <p className="text-secondary mb-0">
                    {feature.description}
                  </p>

                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Features;