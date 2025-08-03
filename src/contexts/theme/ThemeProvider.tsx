import React, { useCallback, useMemo, useReducer } from "react";
import type { Theme, ThemeAction } from "../../types";
import { ThemeContext } from "./ThemeContext";

type ThemeState = {
  theme: Theme;
};

interface ThemeProviderProps {
  children: React.ReactNode;
}

const themeReducer = (state: ThemeState, action: ThemeAction) => {
  switch (action.type) {
    case "TOGGLE_THEME":
      return {
        ...state,
        theme: action.payload
          ? action.payload
          : state?.theme == "light"
          ? "dark"
          : "light",
      };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }: ThemeProviderProps) => {
  const [state, dispatch] = useReducer(themeReducer, {
    theme: "light",
  });

  const toggleTheme = useCallback(() => {
    dispatch({
      type: "TOGGLE_THEME",
      payload: state?.theme == "light" ? "dark" : "light",
    });
  }, [state]);

  const value = useMemo(() => {
    return {
      state,
      theme: state.theme,
      toggleTheme,
    };
  }, [state, toggleTheme]);

  return (
    <ThemeContext.Provider value={value}>
      <div className={`app theme-${state.theme}`} data-theme={state.theme}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
};
