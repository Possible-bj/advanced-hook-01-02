import { useContext } from "react";
import { TodoContext } from "../../contexts/todo/TodoContext";
import type { TodoContextType } from "../../types";

/**
 * Custom hook to use todo context
 * @returns Todo context value
 * @throws Error if used outside TodoProvider
 */
export const useTodos = (): TodoContextType => {
  const context = useContext(TodoContext);

  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
};
