import { Home, Table, CreditCard, Globe, User, LogIn, UserPlus } from "lucide-react";

export const navItems = [
  { icon: <Home size={20} />, label: "Dashboard", path: "/" },
  { icon: <Table size={20} />, label: "Tables", path: "/tables" },
  { icon: <CreditCard size={20} />, label: "Billing", path: "/billing" },
  { icon: <Globe size={20} />, label: "RTL", path: "/rtl" },
  { icon: <User size={20} />, label: "Accounts", path: "/accounts" },
  { icon: <LogIn size={20} />, label: "Sign In", path: "/login" },
  { icon: <UserPlus size={20} />, label: "Sign Up", path: "/register" },
];