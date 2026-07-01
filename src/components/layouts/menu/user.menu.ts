import { LayoutDashboard, PawPrint, FileHeart,} from "lucide-react";

export const userMenu = [
  { to: "/user", icon: LayoutDashboard, label: "Dashboard" },
  { to: "/user/hewan", icon: PawPrint, label: "Hewan Saya" },
  { to: "/user/rekammedis", icon: FileHeart, label: "Rekam Medis" },
]

export type IMenu = typeof userMenu[0]