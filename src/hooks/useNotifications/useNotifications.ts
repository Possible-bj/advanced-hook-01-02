import { useContext } from "react";
import type { NotificationContextType } from "../../types";
import { NotificationContext } from "../../contexts/notification/NotificationContext";

/**
 * Custom hook to use notification context
 * @returns Notification context value
 * @throws Error if used outside NotificationProvider
 */
export const useNotifications = (): NotificationContextType => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error(
      "useNotifications must be used within a NotificationProvider"
    );
  }
  return context;
};
