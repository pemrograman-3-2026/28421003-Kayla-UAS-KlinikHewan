'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateHewanPage() {
    const [nama, setNama] = useState('')
    const [spesies, setSpesies] = useState('')
    const [umur, setUmur] = useState('')
    const [pemilik_id, setPemilikId] = useState('')
    const [users, setUsers] = useState<any[]>([]) 
    
    const router = useRouter()

    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await api.get('user')
                setUsers(res.data)
            } catch (error) {
                console.error("Gagal ambil data user", error)
            }
        }
        fetchUsers()
    }, [])

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await api.post('hewan/admin', {
                nama,
                spesies,
                umur: Number(umur),
                pemilik_id: Number(pemilik_id)
            })
            
            showToast(res.data.message || 'Data berhasil disimpan', 'success')
            router.push('/admin/hewan') 
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    return (
        <div>
            <h4>Input Data Hewan</h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Hewan</label>
                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={nama}
                                onChange={(e) => setNama(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Spesies</label>
                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={spesies}
                                onChange={(e) => setSpesies(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Umur</label>
                            <input
                                type="number"
                                className="form-control form-control-sm py-2"
                                value={umur}
                                onChange={(e) => setUmur(e.target.value)}
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Pilih Pemilik</label>
                            <select 
                                className="form-control form-control-sm py-2"
                                value={pemilik_id}
                                onChange={(e) => setPemilikId(e.target.value)}
                                required
                            >
                                <option value="">-- Pilih Pemilik --</option>
                                {users.map(user => (
                                    <option key={user.id} value={user.id}>{user.username}</option>
                                ))}
                            </select>
                        </div>
                        <button type="submit" className="btn btn-primary">Simpan</button>
                    </form>
                </div>
            </div>
        </div>
    )
}