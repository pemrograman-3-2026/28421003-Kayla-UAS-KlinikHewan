'use client'
import { api } from "@/lib/axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IHewan } from "../hewan/page";
import { showToast } from "@/components/toast/toast";

export interface IRekamMedis {
    id: number
    hewan_id: number
    keluhan: string
    diagnosis: string
    resep_obat: string
    tanggal: string
    hewan: IHewan
}

export default function AdminRekamMedisPage () {

    const [rekamMedis, setRekamMedis] = useState<IRekamMedis[]>([])

    const getData = async () => {
        try {
            const res = await api.get('rekammedis')
            setRekamMedis(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getData()
    }, [])

    const deleteData = async (id: number) => {
        const isAgree = confirm('Apakah Anda yakin ingin menghapus data ini?')
        if (isAgree) {
            try {
                const res = await api.delete(`rekammedis/${id}`)
                showToast(res.data.message, 'success')
                getData()
            } catch (error: any) {
                showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
            }
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Rekam Medis</h4>
                <Link href={'/admin/rekammedis/create'}>
                    <button type="button" className="btn btn-primary">Tambah Rekam Medis</button>
                </Link>
            </div>

            <table className="table table-hover mt-4 table-striped">
                <thead>
                    <tr>
                        <td>Nama Hewan</td>
                        <td>Keluhan</td>
                        <td>Diagnosis</td>
                        <td>Resep Obat</td>
                        <td>Tanggal</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {rekamMedis.map(rm => {
                        return (
                            <tr key={rm.id}>
                                <td>{rm.hewan?.nama}</td>
                                <td>{rm.keluhan}</td>
                                <td>{rm.diagnosis}</td>
                                <td>{rm.resep_obat}</td>
                                <td>{new Date(rm.tanggal).toLocaleDateString()}</td>
                                <td> 
                                    <div className="d-flex gap-2">
                                        <button type="button" className="btn btn-warning">Edit</button>
                                        <button onClick={() => deleteData(rm.id)} type="button" className="btn btn-danger">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}