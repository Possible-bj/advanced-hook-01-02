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

export type Priority = "low" | "medium" | "high";

export interface CreateTodoInput {
  title: string;
  description: string;
  priority: Priority;
  category?: string;
}

// User Types
export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

// Weather Types
export interface WeatherData {
  temperature: number;
  condition: string;
  description: string;
  humidity: number;
  windSpeed: number;
  city: string;
  country: string;
  icon: string;
}

export interface WeatherApiResponse {
  main: {
    temp: number;
    humidity: number;
  };
  weather: Array<{
    main: string;
    description: string;
    icon: string;
  }>;
  wind: {
    speed: number;
  };
  name: string;
  sys: {
    country: string;
  };
}

// State Management Types
export interface TodoState {
  todos: Todo[];
  filter: TodoFilter;
  loading: boolean;
  error: string | null;
  categories: string[];
}

export type TodoFilter = "all" | "active" | "completed";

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

// Theme Types
export type Theme = "light" | "dark";

export type ThemeAction = { type: "TOGGLE_THEME"; payload: Theme };

export interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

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

// Form Types
export type FormErrors<T> = Partial<Record<keyof T, string>>;

export interface UseFormReturn<T> {
  values: T;
  errors: Partial<FormErrors<T>>;
  handleChange: (name: keyof T, value: T[keyof T]) => void;
  validate: (rules: ValidationRules<T>) => boolean;
  reset: () => void;
  setValues: (values: T) => void;
  setErrors: (errors: Partial<FormErrors<T>>) => void;
}

export type ValidationRules<T> = Partial<
  Record<keyof T, (value: T[keyof T]) => string | undefined>
>;

// API Types
export interface ApiResponse<T> {
  data: T;
  loading: boolean;
  error: string | null;
}

export interface UseApiReturn<T> extends ApiResponse<T> {
  refetch: () => void;
}

// Local Storage Types
export type UseLocalStorageReturn<T> = [
  T,
  (value: T | ((val: T) => T)) => void
];

// Debounce Types
export interface UseDebounceReturn<T> {
  debouncedValue: T;
  isDebouncing: boolean;
}
