'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface IHewan {
    id: number 
    nama: string
    spesies: string
    umur: number
    pemilik_id: number
}

export default function HewanPage () {

    const [data, setData] = useState<IHewan[]>([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('hewan') 
            setData(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Apakah Anda yakin ingin menghapus data ini?')

        if (isAgree) {
            try {
                const res = await api.delete(`hewan/${id}`)
                showToast(res.data.message, 'success')
                getData()
            } catch (error: any) {
                showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
            }
        }
    }

    return (
        <div>
        <h4>Data Hewan</h4>
        <Link href={'/admin/hewan/create'}>
            <button type="button" className="btn btn-primary">Tambah Hewan</button> 
        </Link>
        
        <table className="table table-hover mt-4">
            <thead>
                <tr>
                    <td>Nama Hewan</td>
                    <td>Spesies</td>
                    <td>Umur</td>
                    <td>ID Pemilik</td>
                    <td>Aksi</td>
                </tr>
            </thead>

            <tbody>
                {data.map(d => {
                    return (
                        <tr key={d.id}>
                            <td>{d.nama}</td>
                            <td>{d.spesies}</td>
                            <td>{d.umur} tahun</td>
                            <td>{d.pemilik_id}</td>
                            <td>
                                <div className="d-flex gap-2">
                                    <button type="button" className="btn btn-warning">Edit</button>
                                    <button onClick={() => deleteData(d.id)} type="button" className="btn btn-danger">Delete</button>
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