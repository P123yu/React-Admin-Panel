import type { LucideIcon } from "lucide-react";

export interface MenuItem {
  id: string; // Unique ID for state management
  label: string; // Display Name
  icon?: LucideIcon; // Icon Component
  route?: string; // URL Path
  type: "link" | "sub"; // 'link' = clickable page, 'sub' = dropdown
  children?: MenuItem[]; // Nested items
}
