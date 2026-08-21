import { useState } from "react";

import Navbar from "./components/Navbar";
import Onboarding from "./components/Onboarding";
import Welcome from "./components/Welcome";
import Dashboard from "./components/DashBoard";
import Assessment from "./components/Assessment";
import Roadmap from "./components/Roadmap";
import AIInsights from "./components/AIInsights";
import About from "./components/About";
import Profile from "./components/Profile";


function App() {
  const [userName, setUserName] = useState("");
  const [currentScreen, setCurrentScreen] = useState("onboarding");

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("skillpilot-theme") || "light";
  });

  const [assessmentData, setAssessmentData] = useState({
    careerGoal: "",
    experienceLevel: "",
    learningPreference: "",
  });

  // =========================
  // Assessment
  // =========================

  function handleStartAssessment() {
    setCurrentScreen("assessment");
  }

  function handleSubmitAssessment(event) {
    event.preventDefault();

    setCurrentScreen("roadmap");
  }

  // =========================
  // Theme
  // =========================

  function handleToggleTheme() {
    setTheme((currentTheme) => {
      const newTheme = currentTheme === "light" ? "dark" : "light";

      localStorage.setItem("skillpilot-theme", newTheme);

      return newTheme;
    });
  }

  // =========================
  // Onboarding
  // =========================

  function handleOnboardingSubmit(event) {
    event.preventDefault();

    if (!userName.trim()) {
      return;
    }

    setCurrentScreen("welcome");
  }

  // =========================
  // Welcome
  // =========================

  function handleWelcomeContinue() {
    setCurrentScreen("dashboard");
  }

  // =========================
  // Navigation
  // =========================

  function handleNavigation(screen) {
    setCurrentScreen(screen);
  }

  // =========================
  // AI Insights
  // =========================

  function handleViewAIInsights() {
    setCurrentScreen("ai-insights");
  }

  function handleBackToRoadmap() {
    setCurrentScreen("roadmap");
  }

  // =========================
  // Dashboard
  // =========================

  function handleBackToDashboard() {
    setCurrentScreen("dashboard");
  }

  return (
    <div className="skillpilot-app" data-bs-theme={theme}>
      <Navbar
        onNavigate={handleNavigation}
        userName={userName}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />

      <main>
        {/* Onboarding */}

        {currentScreen === "onboarding" && (
          <Onboarding
            userName={userName}
            setUserName={setUserName}
            onContinue={handleOnboardingSubmit}
          />
        )}

        {/* Welcome */}

        {currentScreen === "welcome" && (
          <Welcome userName={userName} onContinue={handleWelcomeContinue} />
        )}

        {/* Dashboard */}

        {currentScreen === "dashboard" && (
          <Dashboard
            userName={userName}
            onStartAssessment={handleStartAssessment}
          />
        )}

        {/* Assessment */}

        {currentScreen === "assessment" && (
          <Assessment
            assessmentData={assessmentData}
            setAssessmentData={setAssessmentData}
            onSubmit={handleSubmitAssessment}
          />
        )}

        {/* Roadmap */}

        {currentScreen === "roadmap" && (
          <Roadmap
            userName={userName}
            assessmentData={assessmentData}
            onViewAIInsights={handleViewAIInsights}
          />
        )}

        {/* AI Insights */}

        {currentScreen === "ai-insights" && (
          <AIInsights
            userName={userName}
            assessmentData={assessmentData}
            onBackToRoadmap={handleBackToRoadmap}
          />
        )}

        {/* About */}

        {currentScreen === "about" && <About onBack={handleBackToDashboard} />}

        {/* Profile */}

        {currentScreen === "profile" && (
          <Profile userName={userName} onBack={handleBackToDashboard} />
        )}
      </main>

      
    </div>
  );
}

export default App;
