export type NotificationType = "report" | "info" | "warning";

export interface Notification {
  id: string;
  title: string;
  body: string;
  type: NotificationType;
  read: boolean;
  createdAt: string;
  href?: string;
}
