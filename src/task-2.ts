type SuccessNotification = {
  type: "success";
  message: string;
  duration: number;
};

type ErrorNotification = {
  type: "error";
  message: string;
  retry: boolean;
  errorCode: number;
};

type WarningNotification = {
  type: "warning";
  message: string;
};

type Notification =
  | SuccessNotification
  | ErrorNotification
  | WarningNotification;

type NotificationConfig = {
  [K in Notification["type"]]: { icon: string; color: string };
};

const notificationConfig = {
  success: { icon: "path/to/success_icon", color: "green" },
  warning: { icon: "path/to/warn_icon", color: "yellow" },
  error: { icon: "path/to/error_icon", color: "red" },
} as const satisfies NotificationConfig;

function renderNotification(notif: Notification): string {
  switch (notif.type) {
    case "success":
      return `[SUCCESS] ${notif.message}; Duration: ${notif.duration}`;
    case "warning":
      return `[WARNING] ${notif.message}`;
    case "error":
      return `[ERROR] ${notif.message}; Error code: ${notif.errorCode}; ${notif.retry && "retry"}`;
    default:
      const _exhaustiveCheck: never = notif;
      return _exhaustiveCheck;
  }
}

function isErrorNotification(n: Notification): n is ErrorNotification {
  if (n.type === "error" && "errorCode" in n && "retry" in n) {
    return true;
  }
  return false;
}

type NotificationPreview = Pick<Notification, "type" | "message">;
type NotificationWithoutMeta = Omit<ErrorNotification, "errorCode">;

type TrackedNotification = Notification & {
  id: number;
  createdAt: Date;
  readedAt?: Date;
};

function getUnread(
  notifications: TrackedNotification[],
): TrackedNotification[] {
  return notifications.filter((n) => n.readedAt === undefined);
}
