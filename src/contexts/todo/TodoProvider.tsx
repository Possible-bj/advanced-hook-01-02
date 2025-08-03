import React, { useReducer, useCallback, useMemo, useEffect } from "react";
import type { CreateTodoInput, Todo } from "../../types";
import { todoReducer, initialTodoState } from "./index";
import { TodoContext } from "./TodoContext";
import { useLocalStorage } from "../../hooks";

interface TodoProviderProps {
  children: React.ReactNode;
}

/**
 * Todo Provider Component
 * Provides todo state and actions to the entire app
 */
export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const [storedTodos, setStoredTodos] = useLocalStorage<Todo[]>("todos", []);
  const [storedCategories, setStoredCategories] = useLocalStorage<string[]>(
    "categories",
    initialTodoState.categories
  );
  // const { addNotification } = useNotifications();

  // Load todos and categories from localStorage on mount
  useEffect(() => {
    if (storedTodos.length > 0) {
      dispatch({ type: "SET_TODOS", payload: storedTodos });
    }
    if (storedCategories.length > 0) {
      // Set categories by dispatching multiple ADD_CATEGORY actions
      storedCategories.forEach((category) => {
        if (!initialTodoState.categories.includes(category)) {
          dispatch({ type: "ADD_CATEGORY", payload: category });
        }
      });
    }
  }, []);

  // Sync todos to localStorage whenever they change
  useEffect(() => {
    setStoredTodos(state.todos);
  }, [state.todos, setStoredTodos]);

  // Sync categories to localStorage whenever they change
  useEffect(() => {
    setStoredCategories(state.categories);
  }, [state.categories, setStoredCategories]);

  const addTodo = useCallback((todoData: CreateTodoInput) => {
    const newTodo: Todo = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...todoData,
      completed: false,
      createdAt: new Date(),
    };
    dispatch({ type: "ADD_TODO", payload: newTodo });

    // addNotification({
    //   message: "Todo added successfully",
    //   title: "Todo added",
    //   type: "success",
    //   duration: 5000,
    // });
  }, []);

  const updateTodo = useCallback((id: string, updates: Partial<Todo>) => {
    dispatch({ type: "UPDATE_TODO", payload: { id, updates } });
  }, []);

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: "TOGGLE_TODO", payload: id });
  }, []);

  const deleteTodo = useCallback((id: string) => {
    dispatch({ type: "DELETE_TODO", payload: id });
  }, []);

  const addCategory = useCallback((category: string) => {
    dispatch({ type: "ADD_CATEGORY", payload: category });
  }, []);

  const deleteCategory = useCallback((category: string) => {
    dispatch({ type: "DELETE_CATEGORY", payload: category });
  }, []);

  const clearCompleted = useCallback(() => {
    dispatch({ type: "CLEAR_COMPLETED" });
  }, []);

  const value = useMemo(
    () => ({
      state,
      dispatch,
      addTodo,
      updateTodo,
      toggleTodo,
      deleteTodo,
      addCategory,
      deleteCategory,
      clearCompleted,
    }),
    [
      state,
      addTodo,
      updateTodo,
      toggleTodo,
      deleteTodo,
      addCategory,
      deleteCategory,
      clearCompleted,
    ]
  );

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};
