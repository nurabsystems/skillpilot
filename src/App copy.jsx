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

  //Helper Function - Start Assesment  Handler
  function handleStartAssessment() {
    setCurrentScreen("assessment");
  }

  //Helper Function - Assesement Submit  Handler
  function handleSubmitAssessment(event) {
    event.preventDefault();

    setCurrentScreen("roadmap");
  }

  //Helper Function - Theme Toggle Handler
  function handleToggleTheme() {
    setTheme((currentTheme) => {
      const newTheme = currentTheme === "light" ? "dark" : "light";

      localStorage.setItem("skillpilot-theme", newTheme);

      return newTheme;
    });
  }

  //Helper Function - Onboarding Screen Handler
  function handleOnboardingSubmit(event) {
    event.preventDefault();

    if (!userName.trim()) {
      return;
    }

    setCurrentScreen("welcome");
  }

  //Helper Function - Welcome Screen Handler
  function handleWelcomeContinue() {
    setCurrentScreen("dashboard");
  }

  //Helper Function - Screen Navigation  Handler
  function handleNavigation(screen) {
    setCurrentScreen(screen);
  }

  //Helper Function - AI Insights Handler
  function handleViewAIInsights() {
    setCurrentScreen("ai-insights");
  }

  //Helper Function - Back To Roadmap Handler
  function handleBackToRoadmap() {
    setCurrentScreen("roadmap");
  }

  //Helper Function - Back To Back To Dashboard Handler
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
        {currentScreen === "onboarding" && (
          <Onboarding
            userName={userName}
            setUserName={setUserName}
            onContinue={handleOnboardingSubmit}
          />
        )}

        {currentScreen === "welcome" && (
          <Welcome userName={userName} onContinue={handleWelcomeContinue} />
        )}

        {currentScreen === "dashboard" && (
          <Dashboard
            userName={userName}
            onStartAssessment={handleStartAssessment}
          />
        )}

        {currentScreen === "assessment" && (
          <Assessment
            assessmentData={assessmentData}
            setAssessmentData={setAssessmentData}
            onSubmit={handleSubmitAssessment}
          />
        )}

        {currentScreen === "roadmap" && (
          <Roadmap
            userName={userName}
            assessmentData={assessmentData}
            onViewAIInsights={handleViewAIInsights}
          />
        )}

        {currentScreen === "ai-insights" && (
          <AIInsights
            userName={userName}
            assessmentData={assessmentData}
            onBackToRoadmap={handleBackToRoadmap}
          />
        )}

        {currentScreen === "about" && <About onBack={handleBackToDashboard} />}

        {currentScreen === "profile" && (
          <Profile userName={userName} onBack={handleBackToDashboard} />
        )}
      </main>
    </div>
  );
}

export default App;
