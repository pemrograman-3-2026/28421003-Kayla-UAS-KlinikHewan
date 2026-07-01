'use client'
import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { IHewan } from "../../hewan/page" 
import { showToast } from "@/components/toast/toast"
import { useRouter } from "next/navigation"

export default function AdminRekamMedisCreatePage () {

    const router = useRouter()
    const [hewanList, setHewanList] = useState<IHewan[]>([])
    const [hewan_id, setHewanId] = useState('')
    const [keluhan, setKeluhan] = useState('')
    const [diagnosis, setDiagnosis] = useState('')
    const [resep_obat, setResepObat] = useState('')

    const getHewan = async () => {
        try {
            const res = await api.get('hewan') 
            setHewanList(res.data)
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        getHewan()
    }, [])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const res = await api.post('rekammedis', {
                hewan_id: Number(hewan_id),
                keluhan,
                diagnosis,
                resep_obat
            })
            
            showToast(res.data.message, 'success')
            router.push('/admin/rekammedis')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    return (
        <div>
            <h4>Tambah Rekam Medis</h4>
            <div className="row">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Pilih Hewan</label>
                            <select 
                                className="form-control"
                                onChange={(e) => setHewanId(e.target.value)}
                                defaultValue={""}
                            >
                                <option disabled value={""}>Select Hewan</option>
                                {hewanList.map(h => (
                                    <option key={h.id} value={h.id}>{h.nama}</option>
                                ))}
                            </select>
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Keluhan</label>
                            <input 
                                type="text"
                                className="form-control" 
                                onChange={(e) => setKeluhan(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Diagnosis</label>
                            <input 
                                type="text"
                                className="form-control"
                                onChange={(e) => setDiagnosis(e.target.value)}
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Resep Obat</label>
                            <textarea 
                                className="form-control"
                                onChange={(e) => setResepObat(e.target.value)}
                                rows={3}
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary">Simpan Rekam Medis</button>
                    </form>
                </div>
            </div>
        </div>
    )
}