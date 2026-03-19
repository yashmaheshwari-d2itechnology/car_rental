"use client"

import { useRouter } from "next/navigation"
import VehicleForm from "@/components/vendor/VehicleForm"

export default function AddVehiclePage() {
  const router = useRouter()

  const handleSuccess = () => {
    router.push("/vendor/vehicles")
  }

  const handleCancel = () => {
    router.back()
  }

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Add New Vehicle</h1>
          <p className="text-gray-600 mt-2">Fill in the details below to add a new vehicle to your fleet.</p>
        </div>
        <VehicleForm
          vehicle={null}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      </div>
    </div>
  )
}