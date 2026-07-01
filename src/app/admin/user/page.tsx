'use client'
import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import Link from "next/link"
import { showToast } from "@/components/toast/toast"

export default function AdminUserPage() {
    const [users, setUsers] = useState<any[]>([])

    const getUsers = async () => {
        try {
            const res = await api.get('user')
            const data = Array.isArray(res.data) ? res.data : (res.data.data || [])
            setUsers(data)
        } catch (error) {
            console.log(error)
            setUsers([])
        }
    }

    const deleteUser = async (id: number) => {
        if (confirm("Apakah kamu yakin ingin menghapus user ini?")) {
            try {
                await api.delete(`user/${id}`)
                showToast("User berhasil dihapus", "success")
                getUsers()
            } catch (error) {
                showToast("Gagal menghapus user", "danger")
            }
        }
    }

    useEffect(() => {
        getUsers()
    }, [])

    return (
        <div>
            <h4 className="mb-4">Manajemen User</h4>
            <table className="table table-hover">
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>Role</th>
                        <th>No. Telp</th>
                        <th>Aksi</th>
                    </tr>
                </thead>
                <tbody>
                    {users.length > 0 ? (
                        users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.username}</td>
                                <td>{user.role}</td>
                                <td>{user.no_telp}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/user/edit/${user.id}`} className="btn btn-sm btn-warning">
                                            Edit
                                        </Link>
                                        <button 
                                            className="btn btn-sm btn-danger" 
                                            onClick={() => deleteUser(user.id)}
                                        >
                                            Hapus
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={4} className="text-center">Tidak ada data user ditemukan.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}