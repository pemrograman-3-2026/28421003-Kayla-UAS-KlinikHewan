'use client'
import { useState } from "react"
import { api } from "@/lib/axios"
import { useRouter } from "next/navigation"

export default function TambahHewanPage() {
    const [nama, setNama] = useState("")
    const [spesies, setSpesies] = useState("")
    const [umur, setUmur] = useState("")
    const router = useRouter()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            await api.post('hewan', { nama, spesies, umur: Number(umur) })
            router.push('/user/')
        } catch (error) {
            alert("Gagal menambah hewan")
        }
    }

    return (
        <form onSubmit={handleSubmit} className="container mt-4">
            <h4>Tambah Data Hewan</h4>
            <div className="mb-3">
                <label>Nama Hewan</label>
                <input className="form-control" onChange={(e) => setNama(e.target.value)} required />
            </div>
            <div className="mb-3">
                <label>Spesies</label>
                <input className="form-control" onChange={(e) => setSpesies(e.target.value)} required />
            </div>
            <div className="mb-3">
                <label>Umur</label>
                <input type="number" className="form-control" onChange={(e) => setUmur(e.target.value)} required />
            </div>
            <button type="submit" className="btn btn-success">Simpan</button>
        </form>
    )
}