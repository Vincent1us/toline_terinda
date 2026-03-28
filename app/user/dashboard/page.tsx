"use client"
import axios from "axios"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

const BASE_URL = "https://learn.smktelkom-mlg.sch.id/toko/api"

type Barang = {
  id: number
  nama_barang: string
  harga: number
  stok: number
  deskripsi: string
  image: string
}

export default function Dashboard() {
  const [data, setData] = useState<Barang[]>([])
  const router = useRouter()

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token")

        if (!token) {
          alert("Silakan login dulu 😭")
          router.push("/user/login")
          return
        }

        const res = await axios.get(`${BASE_URL}/user/getbarang`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        setData(res.data.data || [])
      } catch (error: any) {
        if (error.response?.status === 401) {
          alert("Session habis / token salah 😭, login ulang ya")
          localStorage.removeItem("token")
          router.push("/user/login")
        }
      }
    }

    fetchData()
  }, [router])

  return (
    <div className="min-h-screen p-8 
    bg-[#f0f6f6]">

      <h1 className="text-3xl font-bold mb-6 text-[#2f4f4f] text-center">
        Dashboard Barang
      </h1>

      {data.length === 0 ? (
        <p className="text-center text-gray-600">Data belum muncul</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {data.map((item) => (
            <div 
              key={item.id} 
              className="bg-[#f4ecd8] border-4 border-[#d6c3a3] 
              p-5 rounded-2xl shadow-lg hover:shadow-xl transition">

              <h2 className="font-bold text-lg text-[#2f4f4f] mb-2">
                {item.nama_barang}
              </h2>

              <p className="text-[#5a4633] text-sm mb-3">
                {item.deskripsi}
              </p>

              <div className="text-sm text-[#2f4f4f] space-y-1">
                <p><span className="font-semibold">Harga:</span> {item.harga}</p>
                <p><span className="font-semibold">Stok:</span> {item.stok}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}