import { LayoutDashboard, PawPrint, FileHeart, Users } from "lucide-react";

export const adminMenu = [
  { to: "/admin", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/admin/hewan", icon: PawPrint, label: "Data Hewan" },
  { to: "/admin/rekammedis", icon: FileHeart, label: "Rekam Medis" },
  { to: "/admin/user", icon: Users, label: "Manajemen User" },
]

export type IMenu = typeof adminMenu[0]