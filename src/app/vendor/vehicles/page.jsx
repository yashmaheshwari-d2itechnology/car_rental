"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "react-toastify"
import VehicleList from "@/components/vendor/VehicleList"

export default function VendorVehicles() {
  const router = useRouter()
  const [refreshKey, setRefreshKey] = useState(0)

  const handleAdd = () => {
    router.push("/vendor/vehicles/add")
  }

  const handleEdit = (vehicle) => {
    router.push(`/vendor/vehicles/edit/${vehicle._id}`)
  }

  const handleDelete = async (id) => {
    if (confirm("Are you sure you want to delete this vehicle?")) {
      try {
        const res = await fetch(`/api/registeredVehicle/${id}`, { method: "DELETE" })
        const data = await res.json()
        if (data.success) {
          setRefreshKey(prev => prev + 1)
        } else {
          toast.error(data.message)
        }
      } catch (error) {
        console.error("Failed to delete vehicle", error)
      }
    }
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold">Vehicle Management</h1>
        </div>
        <VehicleList
          key={refreshKey}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  )
}