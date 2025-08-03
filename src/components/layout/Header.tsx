import React, { useEffect, useMemo } from "react";
import { useTodos } from "../../hooks";
import { getTodoStats } from "../../contexts/todo";
import { useTheme } from "../../hooks/useTheme/useTheme";

/**
 * Header Component
 * App header with title, stats, and theme toggle
 */
export const Header: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { state } = useTodos();

  const stats = getTodoStats(state.todos);

  const themeData = useMemo(() => {
    return theme;
  }, [theme]);

  useEffect(() => {
    if (String(themeData) == String("dark")) {
      alert("Yaaaaayyy!!! it is dark!");
    }
  }, [themeData]);

  return (
    <header className="app-header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="app-title">
            <span className="title-icon">📝</span>
            React Hooks Todo App
          </h1>
          <div className="header-stats">
            {stats.total > 0 && (
              <span className="stats-summary">
                {stats.active} active, {stats.completed} completed
              </span>
            )}
          </div>
        </div>

        <div className="header-right">
          <div className="header-actions">
            <button
              onClick={toggleTheme}
              className="btn btn-secondary theme-toggle"
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? "🌙" : "☀️"}
              <span className="theme-text">
                {theme === "light" ? "Dark" : "Light"} Mode
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      {stats.total > 0 && (
        <div className="progress-container">
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${stats.completionRate}%` }}
            />
          </div>
          <span className="progress-text">
            {stats.completionRate}% Complete
          </span>
        </div>
      )}
    </header>
  );
};
