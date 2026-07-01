'use client'
import { api } from "@/lib/axios"
import { useEffect, useState } from "react"
import { IHewan } from "../admin/hewan/page"
import Link from "next/link" 

export default function UserDashboardPage() {
    const [hewanList, setHewanList] = useState<IHewan[]>([])

    const getData = async () => {
        try {
            const res = await api.get('hewan/my-hewan') 
            setHewanList(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h4 className="mb-0">Dashboard User - Klinik Hewan</h4>
                <Link href="/user/hewan/tambah"> 
                    <button className="btn btn-primary">+ Tambah Hewan</button>
                </Link>
            </div>

            <div className="row">
                {hewanList.map(hewan => (
                    <div key={hewan.id} className="col-md-4 col-sm-6 col-12 mb-4">
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h5 className="card-title text-primary">{hewan.nama}</h5>
                                <p className="card-text mb-1">
                                    <strong>Spesies:</strong> {hewan.spesies}
                                </p>
                                <p className="card-text mb-3">
                                    <strong>Umur:</strong> {hewan.umur} tahun
                                </p>
                                <div className="d-flex gap-2">
                                    <Link href="/user/rekammedis">
                                        <button className="btn btn-outline-primary btn-sm">Lihat Rekam Medis</button>
                                    </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            
            {hewanList.length === 0 && (
                <div className="alert alert-info">
                    Belum ada data hewan terdaftar.
                </div>
            )}
        </div>
    )
}