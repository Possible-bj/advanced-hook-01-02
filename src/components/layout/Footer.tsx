import React from 'react';

/**
 * Footer Component
 * App footer with information and links
 */
export const Footer: React.FC = () => {
  return (
    <footer className="app-footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>React Hooks Todo App</h4>
          <p>Built with React, TypeScript, and modern hooks patterns</p>
        </div>

        <div className="footer-section">
          <h4>Features</h4>
          <ul>
            <li>✅ Custom Hooks</li>
            <li>🔄 useReducer State Management</li>
            <li>🌐 Context API</li>
            <li>🎨 Theme Switching</li>
            <li>📱 Responsive Design</li>
          </ul>
        </div>

        <div className="footer-section">
          <h4>Hooks Used</h4>
          <ul>
            <li>useState & useEffect</li>
            <li>useReducer & useContext</li>
            <li>useCallback & useMemo</li>
            <li>Custom hooks (useLocalStorage, useForm, etc.)</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2024 React Hooks Learning Project</p>
      </div>
    </footer>
  );
};
