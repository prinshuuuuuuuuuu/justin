import React, { useEffect } from "react";

type NotificationType = "success" | "error" | "info";

interface NotificationProps {
  message: string;
  type?: NotificationType;
  onClose?: () => void;
  duration?: number; // ms
}

const colorByType: Record<NotificationType, string> = {
  success: "bg-green-500",
  error: "bg-red-500",
  info: "bg-blue-600",
};

const Notification: React.FC<NotificationProps> = ({
  message,
  type = "info",
  onClose,
  duration = 3500,
}) => {
  useEffect(() => {
    const t = setTimeout(() => onClose && onClose(), duration);
    return () => clearTimeout(t);
  }, [duration, onClose]);

  return (
    <div
      className={`fixed top-6 right-6 z-50 max-w-sm w-full ${colorByType[type]} text-white rounded-lg shadow-lg p-3`}
    >
      <div className="flex items-start space-x-3">
        <div className="flex-1 text-sm">{message}</div>
        <button
          onClick={() => onClose && onClose()}
          className="text-white/90 font-bold"
        >
          ✕
        </button>
      </div>
    </div>
  );
};

export default Notification;
