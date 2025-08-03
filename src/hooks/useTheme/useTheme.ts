import { useContext } from "react";
import { ThemeContext } from "../../contexts";

// 'use'Theme
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw Error("useTheme must be used inside an ThemeProvider");
  }

  return context;
};

// react library provides
// useState, useEffect, useMemo, useRef, useReducer, useContext, useCallback, useParams, useSearchParams, useNavigate, useLocation,

// useTheme
