"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import VehicleForm from "@/components/vendor/VehicleForm"

export default function EditVehiclePage() {
  const router = useRouter()
  const { id } = useParams()
  const [vehicle, setVehicle] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchVehicle()
  }, [id])

  const fetchVehicle = async () => {
    try {
      const res = await fetch(`/api/registeredVehicle/${id}`)
      const data = await res.json()
      if (data.success) {
        const vehicle = data.data
        const normalizedVehicle = {
          ...vehicle,
          vehicle_type: vehicle.vehicle_type?._id || vehicle.vehicle_type,
          vehicle_specification: vehicle.vehicle_specification?._id || vehicle.vehicle_specification,
          vendor_id: vehicle.vendor_id?._id || vehicle.vendor_id,
        }
        setVehicle(normalizedVehicle)
      } else {
        alert("Vehicle not found")
        router.push("/vendor/vehicles")
      }
    } catch (error) {
      console.error("Failed to fetch vehicle", error)
    } finally {
      setLoading(false)
    }
  }

  const handleSuccess = () => {
    router.push("/vendor/vehicles")
  }

  const handleCancel = () => {
    router.back()
  }

  if (loading) {
    return <div>Loading...</div>
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Edit Vehicle</h1>
          <p className="text-gray-600 mt-2">Update the vehicle information below.</p>
        </div>
        <VehicleForm
          vehicle={vehicle}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  )
}