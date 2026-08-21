function Navbar({ onNavigate, userName, theme, onToggleTheme }) {
  return (
    <nav className="navbar navbar-expand-lg border-bottom">
      <div className="container">
        {/* Brand + mobile menu button */}

        <div className="d-flex align-items-center">
          <button
            className="navbar-toggler me-3"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#skillPilotNav"
            aria-controls="skillPilotNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <button
            type="button"
            className="navbar-brand fw-bold border-0 bg-transparent"
            onClick={() => onNavigate("dashboard")}
          >
            SkillPilot
          </button>
        </div>

        {/* Navigation */}

        <div className="collapse navbar-collapse" id="skillPilotNav">
          <ul className="navbar-nav mx-auto">
            <li className="nav-item">
              <button
                className="nav-link"
                onClick={() => onNavigate("dashboard")}
              >
                Home
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link"
                onClick={() => onNavigate("explore")}
              >
                Explore
              </button>
            </li>

            <li className="nav-item">
              <button
                className="nav-link"
                onClick={() => onNavigate("roadmap")}
              >
                Roadmap
              </button>
            </li>

            <li className="nav-item">
              <button className="nav-link" onClick={() => onNavigate("about")}>
                About
              </button>
            </li>
          </ul>
        </div>

        {/* Theme + User actions */}

        <div className="d-flex align-items-center gap-2">
          {/* Theme toggle */}

          <button
            type="button"
            className="btn btn-outline-secondary rounded-circle"
            onClick={onToggleTheme}
            aria-label={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
            title={
              theme === "light" ? "Switch to dark mode" : "Switch to light mode"
            }
          >
            {theme === "light" ? "🌙" : "☀️"}
          </button>

          {/* User profile */}

          <button
            type="button"
            className="btn btn-outline-secondary rounded-circle"
            aria-label={`Open ${userName}'s profile`}
            title={userName}
            onClick={() => onNavigate("profile")}
          >
            👤
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
