# React Hooks Todo App - Complete Tutorial Guide 📝

A comprehensive two-session tutorial for building a modern React application demonstrating React hooks, Context API, useReducer, and performance optimizations. Built with TypeScript, Vite, and featuring a complete todo management system with weather integration and theme switching.

## 🎯 Tutorial Overview

This tutorial is divided into **two focused sessions** to help you master React hooks step by step:

### **Session 1: Core Todo App with Notifications** (2-3 hours)

- ✅ **Todo Management** - Create, edit, delete, and organize todos
- 🔔 **Notification System** - Real-time feedback for user actions
- 🎯 **Priority & Categories** - Organize todos by priority and custom categories
- 💾 **Local Storage** - Persistent data storage
- ⚡ **Performance Optimizations** - React.memo, useCallback, useMemo
- 🔍 **Advanced Filtering** - Filter todos by status (all, active, completed)
- 📊 **Statistics Dashboard** - Track your productivity

### **Session 2: Advanced Features** (2-3 hours)

- 🎨 **Dark/Light Theme** - Toggle between themes with persistent storage
- 🌤️ **Weather Integration** - Get todo suggestions based on weather conditions
- � **Responsive Design** - Polish the UI for all devices
- 🚀 **Final Integration** - Combine all features into a complete app

## �🛠️ Technologies You'll Learn

- **React 18** - Latest React with hooks
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tool and development server
- **CSS Custom Properties** - Modern styling with CSS variables
- **Context API** - Global state management
- **Custom Hooks** - Reusable logic extraction
- **useReducer** - Complex state management
- **Local Storage API** - Data persistence

## 🚀 Prerequisites & Setup

### What You Need

- Node.js (v16 or higher)
- npm or yarn
- Basic knowledge of React and TypeScript
- Code editor (VS Code recommended)

### Quick Start

1. **Create a new project** (we'll do this together in Session 1)
2. **Follow along** with the step-by-step instructions
3. **Build and test** each feature as we go
4. **Ask questions** and experiment with the code

---

# 📚 SESSION 1: Core Todo App with Notifications

## 🎯 Session 1 Learning Objectives

By the end of Session 1, you will have mastered:

1. **Custom Hooks** - Extract and reuse stateful logic
2. **useReducer** - Manage complex state with predictable updates
3. **Context API** - Share state across component trees without prop drilling
4. **Form Handling** - Validation and state management with custom hooks
5. **Performance Optimization** - Prevent unnecessary re-renders
6. **TypeScript Integration** - Type-safe React development
7. **Local Storage** - Persist application state
8. **Notification System** - Global user feedback system

## 🏗️ What We'll Build in Session 1

A fully functional todo application with:

- ✅ Add, edit, delete, and toggle todos
- 🎯 Priority levels (low, medium, high) and categories
- 🔍 Filter todos (all, active, completed)
- 📊 Real-time statistics dashboard
- 🔔 Toast notifications for user actions
- 💾 Automatic data persistence
- ⚡ Optimized performance

## 🚀 Step-by-Step Session 1 Guide

### Step 1: Initialize React Project with TypeScript

Let's start by creating our project from scratch:

```bash
# Create new Vite project with React TypeScript template
npm create vite@latest react-hooks-todo-app -- --template react-ts

# Navigate to project directory
cd react-hooks-todo-app

# Install dependencies
npm install

# Start development server to verify setup
npm run dev
```

**🎯 Checkpoint:** You should see the default Vite React app running at `http://localhost:5173`

### Step 2: Create Project Structure for Session 1

We'll create a focused structure for Session 1 features:

```bash
# Create organized folder structure for Session 1
mkdir -p src/{components,hooks,contexts,types,utils,styles}
mkdir -p src/components/{todo,ui,layout}
mkdir -p src/hooks/{storage,form}
mkdir -p src/contexts/{todo,notification}
```

Your Session 1 project structure:

```
src/
├── components/
│   ├── todo/          # Todo-related components
│   ├── ui/           # Reusable UI components (notifications)
│   └── layout/       # Layout components (Header)
├── hooks/
│   ├── storage/      # Storage hooks (localStorage)
│   └── form/         # Form handling hooks
├── contexts/
│   ├── todo/         # Todo state management
│   └── notification/ # Notification system
├── types/            # TypeScript type definitions
├── utils/            # Utility functions and reducers
└── styles/           # CSS styles
```

### Step 3: Define TypeScript Types

Create `src/types/index.ts` with comprehensive type definitions for Session 1:

```typescript
// Core Todo Types
export interface Todo {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  priority: Priority;
  category?: string;
  createdAt: Date;
  updatedAt?: Date;
}

export type Priority = "low" | "medium" | "high";

export interface CreateTodoInput {
  title: string;
  description: string;
  priority: Priority;
  category?: string;
}

// Todo State Management Types
export interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
  loading: boolean;
  error: string | null;
  categories: string[];
}

export type TodoFilter = "all" | "active" | "completed";

export interface TodoContextType {
  state: TodoState;
  dispatch: React.Dispatch<TodoAction>;
  addTodo: (todo: CreateTodoInput) => void;
  updateTodo: (id: string, updates: Partial<Todo>) => void;
  toggleTodo: (id: string) => void;
  deleteTodo: (id: string) => void;
  addCategory: (category: string) => void;
  deleteCategory: (category: string) => void;
  clearCompleted: () => void;
}

export type TodoAction =
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_ERROR"; payload: string | null }
  | { type: "SET_TODOS"; payload: Todo[] }
  | { type: "ADD_TODO"; payload: Todo }
  | { type: "UPDATE_TODO"; payload: { id: string; updates: Partial<Todo> } }
  | { type: "TOGGLE_TODO"; payload: string }
  | { type: "DELETE_TODO"; payload: string }
  | { type: "SET_FILTER"; payload: TodoFilter }
  | { type: "CLEAR_COMPLETED" }
  | { type: "ADD_CATEGORY"; payload: string }
  | { type: "DELETE_CATEGORY"; payload: string };

// Notification Types
export interface Notification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  duration?: number;
  createdAt: Date;
}

export type NotificationType = "success" | "error" | "warning" | "info";

export interface NotificationContextType {
  notifications: Notification[];
  addNotification: (
    notification: Omit<Notification, "id" | "createdAt">
  ) => void;
  removeNotification: (id: string) => void;
  clearNotifications: () => void;
}
```

**🎯 Checkpoint:** Save the file and make sure there are no TypeScript errors.

### Step 4: Build Custom Hooks

Create reusable custom hooks for common patterns:

#### 4.1 useLocalStorage Hook

Create `src/hooks/storage/useLocalStorage.ts`:

```typescript
import { useState, useCallback } from "react";

export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((val: T) => T)) => {
      try {
        const valueToStore =
          value instanceof Function ? value(storedValue) : value;
        setStoredValue(valueToStore);
        if (typeof window !== "undefined") {
          window.localStorage.setItem(key, JSON.stringify(valueToStore));
        }
      } catch (error) {
        console.error(`Error setting localStorage key "${key}":`, error);
      }
    },
    [key, storedValue]
  );

  return [storedValue, setValue] as const;
}
```

#### 4.2 useForm Hook

Create `src/hooks/form/useForm.ts` for form state management with validation:

```typescript
import { useState, useCallback } from "react";

type ValidationRule<T> = (value: T) => string | undefined;
type ValidationRules<T> = Partial<Record<keyof T, ValidationRule<T[keyof T]>>>;

export function useForm<T extends Record<string, any>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);
  const [errors, setErrors] = useState<Partial<Record<keyof T, string>>>({});

  const handleChange = useCallback(
    <K extends keyof T>(field: K, value: T[K]) => {
      setValues((prev) => ({ ...prev, [field]: value }));
      // Clear error when user starts typing
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    },
    [errors]
  );

  const validate = useCallback(
    (rules: ValidationRules<T>): boolean => {
      const newErrors: Partial<Record<keyof T, string>> = {};
      let isValid = true;

      Object.keys(rules).forEach((key) => {
        const field = key as keyof T;
        const rule = rules[field];
        if (rule) {
          const error = rule(values[field]);
          if (error) {
            newErrors[field] = error;
            isValid = false;
          }
        }
      });

      setErrors(newErrors);
      return isValid;
    },
    [values]
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
  }, [initialValues]);

  return {
    values,
    errors,
    handleChange,
    validate,
    reset,
  };
}
```

#### 4.3 Create Hook Index Files

Create `src/hooks/storage/index.ts`:

```typescript
export * from "./useLocalStorage";
```

Create `src/hooks/form/index.ts`:

```typescript
export * from "./useForm";
```

Create `src/hooks/index.ts`:

```typescript
export * from "./storage";
export * from "./form";
```

**🎯 Checkpoint:** Test your hooks by importing them in a component to make sure there are no errors.

### Step 5: Implement useReducer State Management

Create `src/contexts/todo/todoReducer.ts` for complex state management:

```typescript
import { TodoState, TodoAction } from "../types";

export const initialTodoState: TodoState = {
  todos: [],
  filter: "all",
  loading: false,
  error: null,
  categories: ["Personal", "Work", "Shopping", "Health"],
};

export function todoReducer(state: TodoState, action: TodoAction): TodoState {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        todos: [...state.todos, action.payload],
        error: null,
      };
    case "TOGGLE_TODO":
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed, updatedAt: new Date() }
            : todo
        ),
      };

    case "UPDATE_TODO": {
      const { id, updates } = action.payload;
      return {
        ...state,
        todos: state.todos.map((todo) =>
          todo.id === id ? { ...todo, ...updates, updatedAt: new Date() } : todo
        ),
      };
    }

    case "DELETE_TODO":
      return {
        ...state,
        todos: state.todos.filter((todo) => todo.id !== action.payload),
      };

    case "SET_FILTER":
      return {
        ...state,
        filter: action.payload,
      };

    case "CLEAR_COMPLETED":
      return {
        ...state,
        todos: state.todos.filter((todo) => !todo.completed),
      };

    case "ADD_CATEGORY":
      return {
        ...state,
        categories: [...state.categories, action.payload],
      };

    case "DELETE_CATEGORY":
      return {
        ...state,
        categories: state.categories.filter((cat) => cat !== action.payload),
      };

    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload,
      };

    case "SET_ERROR":
      return {
        ...state,
        error: action.payload,
        loading: false,
      };

    case "SET_TODOS":
      return {
        ...state,
        todos: action.payload,
        loading: false,
        error: null,
      };

    default:
      return state;
  }
}

// Helper functions for filtering and statistics
export function getFilteredTodos(todos: Todo[], filter: TodoFilter) {
  switch (filter) {
    case "active":
      return todos.filter((todo) => !todo.completed);
    case "completed":
      return todos.filter((todo) => todo.completed);
    default:
      return todos;
  }
}

export function getTodoStats(todos: Todo[]) {
  const total = todos.length;
  const completed = todos.filter((todo) => todo.completed).length;
  const active = total - completed;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return { total, completed, active, completionRate };
}
```

**🎯 Checkpoint:** Make sure to import the Todo and TodoFilter types at the top of the reducer file:

```typescript
import type { TodoState, TodoAction, Todo, TodoFilter } from "../types";
```

### Step 6: Create Context Providers for Session 1

#### 6.1 Todo Context and Provider

First, create `src/contexts/todo/TodoContext.tsx`:

```typescript
import { createContext } from "react";
import type { TodoContextType } from "../../types";

export const TodoContext = createContext<TodoContextType | undefined>(
  undefined
);
```

Now create `src/contexts/todo/TodoProvider.tsx`:

```typescript
import React, { useReducer, useCallback, useMemo, useEffect } from "react";
import type { CreateTodoInput, Todo } from "../../types";
import { todoReducer, initialTodoState } from "../../utils";
import { TodoContext } from "./TodoContext";
import { useLocalStorage } from "../../hooks";

interface TodoProviderProps {
  children: React.ReactNode;
}

export const TodoProvider: React.FC<TodoProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, initialTodoState);
  const [storedTodos, setStoredTodos] = useLocalStorage<Todo[]>("todos", []);

  // Load todos from localStorage on mount
  useEffect(() => {
    if (storedTodos.length > 0) {
      dispatch({ type: "SET_TODOS", payload: storedTodos });
    }
  }, []);

  // Sync todos to localStorage whenever they change
  useEffect(() => {
    setStoredTodos(state.todos);
  }, [state.todos, setStoredTodos]);

  const addTodo = useCallback((todoData: CreateTodoInput) => {
    const newTodo: Todo = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...todoData,
      completed: false,
      createdAt: new Date(),
    };
    dispatch({ type: "ADD_TODO", payload: newTodo });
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
```

Create `src/contexts/todo/index.ts`:

```typescript
export * from "./TodoContext";
export * from "./TodoProvider";
export * from "../../utils/todoReducer";
```

#### 6.2 Notification Provider

Create `src/contexts/notification/NotificationContext.tsx`:

```typescript
import { createContext } from "react";
import type { NotificationContextType } from "../../types";

export const NotificationContext = createContext<
  NotificationContextType | undefined
>(undefined);
```

Create `src/contexts/notification/NotificationProvider.tsx`:

```typescript
import React, { useState, useCallback, useMemo } from "react";
import type { Notification } from "../../types";
import { NotificationContext } from "./NotificationContext";

interface NotificationProviderProps {
  children: React.ReactNode;
}

export const NotificationProvider: React.FC<NotificationProviderProps> = ({
  children,
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const addNotification = useCallback(
    (notification: Omit<Notification, "id" | "createdAt">) => {
      const newNotification: Notification = {
        ...notification,
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
        duration: notification.duration || 5000,
      };

      setNotifications((prev) => [...prev, newNotification]);

      // Auto-dismiss notification after duration
      if (newNotification.duration && newNotification.duration > 0) {
        setTimeout(() => {
          removeNotification(newNotification.id);
        }, newNotification.duration);
      }
    },
    []
  );

  const removeNotification = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.filter((notification) => notification.id !== id)
    );
  }, []);

  const clearNotifications = useCallback(() => {
    setNotifications([]);
  }, []);

  const value = useMemo(
    () => ({
      notifications,
      addNotification,
      removeNotification,
      clearNotifications,
    }),
    [notifications, addNotification, removeNotification, clearNotifications]
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
};
```

#### 6.3 Create Custom Hooks for Contexts

Create `src/hooks/useTodos/useTodos.ts`:

```typescript
import { useContext } from "react";
import { TodoContext } from "../../contexts/todo/TodoContext";
import type { TodoContextType } from "../../types";

export const useTodos = (): TodoContextType => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos must be used within a TodoProvider");
  }
  return context;
};
```

Create `src/hooks/useNotifications/useNotifications.ts`:

```typescript
import { useContext } from "react";
import type { NotificationContextType } from "../../types";
import { NotificationContext } from "../../contexts/notification/NotificationContext";

export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return context;
};
```

Update `src/hooks/index.ts`:

```typescript
export * from "./storage";
export * from "./form";
export * from "./useTodos/useTodos";
export * from "./useNotifications/useNotifications";
```

**🎯 Checkpoint:** Test that all contexts are working by importing the hooks in a component.

### Step 7: Build Core Components

#### 7.1 TodoForm Component

Create `src/components/todo/TodoForm.tsx`:

```typescript
import React from "react";
import type { CreateTodoInput, Priority } from "../../types";
import { useForm } from "../../hooks";
import { useTodos, useNotifications } from "../../hooks";

interface TodoFormProps {
  onSubmit?: (todo: CreateTodoInput) => void;
}

export const TodoForm: React.FC<TodoFormProps> = ({ onSubmit }) => {
  const { addTodo, state } = useTodos();
  const { addNotification } = useNotifications();

  const { values, errors, handleChange, validate, reset } =
    useForm<CreateTodoInput>({
      title: "",
      description: "",
      priority: "medium",
      category: "",
    });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validate({
      title: (value) => {
        if (!value?.trim()) return "Title is required";
        if (value.length < 3) return "Title must be at least 3 characters";
        if (value.length > 100) return "Title must be less than 100 characters";
        return undefined;
      },
      description: (value) => {
        if (value!.length > 500)
          return "Description must be less than 500 characters";
        return undefined;
      },
    });

    if (isValid) {
      const todoData: CreateTodoInput = {
        ...values,
        category: values.category || undefined,
      };

      if (onSubmit) {
        onSubmit(todoData);
      } else {
        addTodo(todoData);
        addNotification({
          type: "success",
          title: "Todo Added",
          message: `"${values.title}" has been added to your todos`,
          duration: 3000,
        });
      }
      reset();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-group">
        <label htmlFor="title">Title *</label>
        <input
          id="title"
          type="text"
          value={values.title}
          onChange={(e) => handleChange("title", e.target.value)}
          placeholder="Enter todo title..."
          className={errors.title ? "error" : ""}
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          value={values.description}
          onChange={(e) => handleChange("description", e.target.value)}
          placeholder="Enter description (optional)..."
          rows={3}
          className={errors.description ? "error" : ""}
        />
        {errors.description && (
          <span className="error-message">{errors.description}</span>
        )}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select
            id="priority"
            value={values.priority}
            onChange={(e) =>
              handleChange("priority", e.target.value as Priority)
            }
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            value={values.category}
            onChange={(e) => handleChange("category", e.target.value)}
          >
            <option value="">Select category...</option>
            {state.categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button type="submit" className="btn btn-primary">
        Add Todo
      </button>
    </form>
  );
};
```

#### 7.2 NotificationContainer Component

Create `src/components/ui/NotificationContainer.tsx`:

```typescript
import React from "react";
import { useNotifications } from "../../hooks";
import type { Notification } from "../../types";

interface NotificationItemProps {
  notification: Notification;
  onRemove: (id: string) => void;
}

const NotificationItem: React.FC<NotificationItemProps> = ({
  notification,
  onRemove,
}) => {
  const getIcon = (type: Notification["type"]) => {
    switch (type) {
      case "success":
        return "✅";
      case "error":
        return "❌";
      case "warning":
        return "⚠️";
      case "info":
        return "ℹ️";
      default:
        return "ℹ️";
    }
  };

  return (
    <div className={`notification notification-${notification.type}`}>
      <div className="notification-content">
        <div className="notification-header">
          <span className="notification-icon">
            {getIcon(notification.type)}
          </span>
          <h4 className="notification-title">{notification.title}</h4>
          <button
            onClick={() => onRemove(notification.id)}
            className="notification-close"
            title="Close notification"
          >
            ×
          </button>
        </div>
        <p className="notification-message">{notification.message}</p>
      </div>
    </div>
  );
};

export const NotificationContainer: React.FC = () => {
  const { notifications, removeNotification } = useNotifications();

  if (notifications.length === 0) {
    return null;
  }

  return (
    <div className="notification-container">
      {notifications.map((notification) => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRemove={removeNotification}
        />
      ))}
    </div>
  );
};
```

#### 7.3 Header Component

Create `src/components/layout/Header.tsx`:

```typescript
import React from "react";
import { useTodos } from "../../hooks";
import { getTodoStats } from "../../contexts/todo";

export const Header: React.FC = () => {
  const { state } = useTodos();
  const stats = getTodoStats(state.todos);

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
      </div>
    </header>
  );
};
```

#### 7.4 Component Index Files

Create `src/components/todo/index.ts`:

```typescript
export * from "./TodoForm";
```

Create `src/components/ui/index.ts`:

```typescript
export * from "./NotificationContainer";
```

Create `src/components/layout/index.ts`:

```typescript
export * from "./Header";
```

Create `src/components/index.ts`:

```typescript
export * from "./todo";
export * from "./ui";
export * from "./layout";
```

### Step 8: Basic Styling for Session 1

Create `src/styles/index.css`:

```css
/* Import all styles */
@import "./globals.css";
@import "./components.css";
@import "./notifications.css";
```

Create `src/styles/globals.css`:

```css
:root {
  /* Colors */
  --primary-500: #3b82f6;
  --primary-600: #2563eb;
  --success-500: #10b981;
  --error-500: #ef4444;
  --warning-500: #f59e0b;
  --info-500: #06b6d4;

  /* Background colors */
  --bg-primary: #ffffff;
  --bg-secondary: #f8fafc;
  --bg-tertiary: #e2e8f0;

  /* Text colors */
  --text-primary: #1a202c;
  --text-secondary: #4a5568;
  --text-muted: #718096;

  /* Border colors */
  --border-color: #e2e8f0;

  /* Spacing */
  --space-1: 0.25rem;
  --space-2: 0.5rem;
  --space-3: 0.75rem;
  --space-4: 1rem;
  --space-6: 1.5rem;
  --space-8: 2rem;

  /* Border radius */
  --radius-sm: 0.25rem;
  --radius-md: 0.375rem;
  --radius-lg: 0.5rem;

  /* Shadows */
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);

  /* Transitions */
  --transition-fast: 0.15s ease-in-out;
  --transition-normal: 0.3s ease-in-out;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", "Roboto",
    sans-serif;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  line-height: 1.6;
}

.app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  max-width: 800px;
  margin: 0 auto;
  padding: var(--space-6);
  width: 100%;
}
```

### Step 9: Wire Everything Together for Session 1

Create `src/contexts/index.ts`:

```typescript
export * from "./todo";
export * from "./notification";
```

Update `src/App.tsx`:

```typescript
import { TodoProvider, NotificationProvider } from "./contexts";
import { Header, TodoForm, NotificationContainer } from "./components";

function App() {
  return (
    <NotificationProvider>
      <TodoProvider>
        <div className="app">
          <Header />
          <main className="main-content">
            <TodoForm />
          </main>
          <NotificationContainer />
        </div>
      </TodoProvider>
    </NotificationProvider>
  );
}

export default App;
```

Update `src/main.tsx`:

```typescript
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./styles/index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
```

**🎯 Final Checkpoint:** Run `npm run dev` and test:

1. ✅ Add a new todo
2. ✅ See success notification
3. ✅ Data persists on page refresh

## 🎉 Session 1 Complete!

Congratulations! You've built a functional React hooks todo application with:

- ✅ **Custom Hooks** - useLocalStorage, useForm
- ✅ **useReducer** - Complex state management
- ✅ **Context API** - Global state sharing
- ✅ **TypeScript** - Type-safe development
- ✅ **Form Handling** - Validation and submission
- ✅ **Notifications** - User feedback system
- ✅ **Local Storage** - Data persistence

### 🚀 Ready for Session 2?

In Session 2, we'll add:

- 🎨 **Theme System** - Dark/light mode toggle
- 🌤️ **Weather Integration** - API calls and suggestions
- 📱 **Complete UI** - TodoList, TodoItem, and full styling
- ⚡ **Performance** - React.memo and optimizations

See `SESSION-2-TUTORIAL.md` for the next part of the journey!

## 📖 Session 1 Resources

- [React Hooks Documentation](https://react.dev/reference/react)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev/)
- [useReducer Guide](https://react.dev/reference/react/useReducer)
- [Context API Guide](https://react.dev/reference/react/createContext)

---

🎉 **Great job completing Session 1!** You've mastered the fundamentals of React hooks and are ready for advanced features in Session 2.
