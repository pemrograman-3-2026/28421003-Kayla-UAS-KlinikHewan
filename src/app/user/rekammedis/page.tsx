'use client'
import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { IRekamMedis } from "../../admin/rekammedis/page"

export default function UserRekamMedisPage() {
    const [rekamMedisList, setRekamMedisList] = useState<IRekamMedis[]>([])

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await api.get('rekammedis/my-rekammedis');
                setRekamMedisList(res.data)
            } catch (error) {
                console.log(error)
            }
        }
        getData()
    }, [])

    return (
        <div>
            <h4 className="mb-4">Riwayat Rekam Medis Saya</h4>
            <table className="table table-hover mt-4">
                <thead>
                    <tr>
                        <th>Nama Hewan</th>
                        <th>Keluhan</th>
                        <th>Diagnosis</th>
                        <th>Resep Obat</th>
                        <th>Tanggal</th>
                    </tr>
                </thead>
                <tbody>
                    {rekamMedisList.map((rm) => (
                        <tr key={rm.id}>
                            <td>{rm.hewan?.nama}</td>
                            <td>{rm.keluhan}</td>
                            <td>{rm.diagnosis}</td>
                            <td>{rm.resep_obat}</td>
                            <td>{new Date(rm.tanggal).toLocaleDateString()}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}