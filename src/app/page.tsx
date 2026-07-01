'use client'

import { showToast } from "@/components/toast/toast";
import { api } from "@/lib/axios";
import { IUser } from "@/proxy";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const onLogin = async(e: React.FormEvent) => {
    e.preventDefault()
    try {
      const res = await api.post('user/login', {
        username,
        password
      }, {
        withCredentials: true
      })
      showToast(res.data.message, 'success')
      const data = res.data.data as IUser
      router.push(`/${data.role.toLocaleLowerCase()}`)
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Login Gagal', 'danger')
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
            <h5 className="fw-bold mb-1">Selamat Datang</h5>
            <p className="text-muted small mb-4">Sistem Informasi Klinik Hewan</p>
          </div>

          <form onSubmit={onLogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Username</label>
              <input
                type="text"
                name="username"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan username anda"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                name="password"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan password anda"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 fw-semibold"
              style={{ borderRadius: "8px" }}
            >
              Masuk
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-3">
            Belum punya akun?
          </p>
          <Link href={'/register'}>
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
              Daftar
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
