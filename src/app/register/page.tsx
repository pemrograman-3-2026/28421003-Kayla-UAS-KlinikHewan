'use client'

import { showToast } from "@/components/toast/toast";
import { api } from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [no_telp, setNo_Telp] = useState('') 
  const router = useRouter()

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
        const res = await api.post('user/register', {
            username,
            password,
            no_telp 
        })
        showToast(res.data.message, 'success')
        router.push('/')
    } catch (error: any) {
        showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-white">
      <div
        className="card border-0 shadow-sm"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Register Klinik</h5>
            <p className="text-muted small mb-4">Daftarkan akun anda</p>
          </div>

          <form onSubmit={onSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Username anda"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="Masukan Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">No Telp</label>
              <input
                type="number"
                name="no_telp"
                className="form-control form-control-sm py-2"
                placeholder="Masukan no telp"
                value={no_telp}
                onChange={(e) => setNo_Telp(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-semibold"
              style={{ borderRadius: "8px" }}
            >
              Daftar
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-3">
            Sudah punya akun?
          </p>
          <Link href={'/'}>
            <button
              type="button"
              className="btn w-100 py-2 fw-semibold"
              style={{ 
                background: "transparent", 
                color: "#3b82f6", 
                border: "1px solid #3b82f6", 
                borderRadius: "8px" 
              }}
            >
              Login
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}