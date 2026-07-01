'use client'
import { logoutAction } from "./logout";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Navbar(
  { 
    onToggleSidebar, 
    onToggleCollapse
  } : {
    onToggleSidebar: () => void,
    onToggleCollapse: () => void,
  }
) {
  const router = useRouter()
  const [role, setRole] = useState("Klinik Hewan")

  useEffect(() => {
    const userCookie = document.cookie.split('; ').find(row => row.startsWith('user='));
    if (userCookie) {
      try {
        const user = JSON.parse(decodeURIComponent(userCookie.split('=')[1]));
        setRole(user.role === 'admin' ? 'Admin Klinik' : 'User')
      } catch (e) {
        console.error("Gagal membaca user role");
      }
    }
  }, [])

  const logout = () => {
    logoutAction()
    router.push('/')
  }

  return (
    <nav className="navbar navbar-light bg-white border-bottom px-3">
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-sm btn-outline-secondary d-md-none"
          onClick={onToggleSidebar}
        >
          ☰
        </button>
        <button
          className="btn btn-sm btn-outline-secondary d-none d-md-inline-flex"
          onClick={onToggleCollapse}
        >
          ☰
        </button>
        {}
        <span className="text-muted small fw-semibold">{role}</span>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-sm btn-outline-danger"
          onClick={logout}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}