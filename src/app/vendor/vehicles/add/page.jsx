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
        <VehicleForm
          vehicle={null}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
  )
}