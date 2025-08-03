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

/**
 * NotificationContainer Component
 * Container for displaying notifications
 */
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
