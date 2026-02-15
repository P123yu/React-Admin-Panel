import {
  Box,
  Calendar,
  CreditCard,
  FileText,
  LayoutDashboard,
  List,
  Settings,
  Shield,
  Type,
  User,
} from "lucide-react";
import type { MenuItem } from "../types/menu";

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    route: "/",
    icon: LayoutDashboard,
    type: "link",
  },
  {
    id: "forms",
    label: "Forms",
    icon: FileText,
    type: "sub",
    children: [
      {
        id: "form-elements",
        label: "Form Elements",
        route: "/forms/elements",
        icon: Type,
        type: "link",
      },
      {
        id: "form-dynamic",
        label: "Dynamic Form",
        route: "/forms/dynamic",
        icon: List,
        type: "link",
      },
      {
        id: "form-select",
        label: "Select",
        route: "/forms/select",
        icon: Box,
        type: "link",
      },
      {
        id: "form-datetime",
        label: "Date Time",
        route: "/forms/datetime",
        icon: Calendar,
        type: "link",
      },
    ],
  },
  {
    id: "auth",
    label: "Authentication",
    icon: Shield,
    type: "sub",
    children: [
      {
        id: "login",
        label: "Login",
        route: "/auth/login",
        type: "link",
        icon: User,
      },
      {
        id: "register",
        label: "Register",
        route: "/auth/register",
        type: "link",
        icon: User,
      },
    ],
  },
  {
    id: "pages",
    label: "Pages",
    icon: CreditCard,
    type: "sub",
    children: [
      {
        id: "pricing",
        label: "Pricing",
        route: "/pages/pricing",
        type: "link",
      }, // No icon example
      { id: "profile", label: "Profile", route: "/profile", type: "link" },
    ],
  },
  {
    id: "settings",
    label: "Settings",
    route: "/settings",
    icon: Settings,
    type: "link",
  },
  {
    id: "user-form",
    label: "User Form",
    route: "/user-form",
    icon: User,
    type: "link",
  },
];
