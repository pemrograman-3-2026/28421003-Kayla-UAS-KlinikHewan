'use client'
import { useEffect, useState } from "react"
import { api } from "@/lib/axios"
import { IHewan } from "../../admin/hewan/page"

export default function UserHewanPage() {
    const [hewanList, setHewanList] = useState<IHewan[]>([])

    useEffect(() => {
        const getData = async () => {
            try {
                const res = await api.get('hewan/my-hewan'); 
                setHewanList(res.data)
            } catch (error) {
                console.log(error)
            }
        }
        getData()
    }, [])

    return (
        <div>
            <h4 className="mb-4">Data Hewan Saya</h4>
            
            <table className="table table-hover mt-4">
                <thead>
                    <tr>
                        <th>Nama Hewan</th>
                        <th>Spesies</th>
                        <th>Umur</th>
                    </tr>
                </thead>
                <tbody>
                    {hewanList.length > 0 ? (
                        hewanList.map((hewan) => (
                            <tr key={hewan.id}>
                                <td>{hewan.nama}</td>
                                <td>{hewan.spesies}</td>
                                <td>{hewan.umur} tahun</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan={3} className="text-center">Tidak ada data hewan</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    )
}