"use client"

import { useState, useEffect } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"

export default function VehicleList({ onEdit, onDelete, onAdd }) {
  const [vehicles, setVehicles] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState(null)

  useEffect(() => {
    checkAuth()
  }, [])

  useEffect(() => {
    if (currentUser) {
      fetchVehicles()
    }
  }, [currentUser])

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me")
      const data = await res.json()
      if (data.success) {
        setCurrentUser(data.user)
      } else {
        console.warn("Authentication failed:", data.message)
      }
    } catch (error) {
      console.error("Auth check error:", error)
      setCurrentUser(null)
    }
  }

  const fetchVehicles = async () => {
    try {
      if (!currentUser) return
      const res = await fetch(`/api/registeredVehicle?vendor_id=${currentUser.userId}`)
      const data = await res.json()
      if (data.success) {
        setVehicles(data.data)
      }
    } catch (error) {
      console.error("Failed to fetch vehicles", error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return <div>Loading vehicles...</div>
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">My Vehicles</h2>
          <Button onClick={onAdd} className="bg-blue-600 hover:bg-blue-700">
            Add Vehicle
          </Button>
        </div>
      </div>
      <div className="p-6">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[200px]">Brand & Model</TableHead>
                <TableHead className="min-w-[150px]">License Plate</TableHead>
                <TableHead className="min-w-[120px]">Status</TableHead>
                <TableHead className="min-w-[150px]">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {vehicles.map((vehicle) => (
                <TableRow key={vehicle._id}>
                  <TableCell className="font-medium">
                    {vehicle.vehicle_brand_name} {vehicle.vehicle_model_name}
                  </TableCell>
                  <TableCell>{vehicle.license_plate_no}</TableCell>
                  <TableCell>
                    <span className={`inline-flex px-2 py-1 text-xs font-medium rounded-full ${
                      vehicle.vehicle_booking_status === 'Available'
                        ? 'bg-green-100 text-green-800'
                        : vehicle.vehicle_booking_status === 'Booked'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {vehicle.vehicle_booking_status}
                    </span>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onEdit(vehicle)}
                        className="text-blue-600 border-blue-600 hover:bg-blue-50"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => onDelete(vehicle._id)}
                        className="text-red-600 border-red-600 hover:bg-red-50"
                      >
                        Delete
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        {vehicles.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No vehicles found. Click "Add Vehicle" to get started.
          </div>
        )}
      </div>
    </div>
  )
}