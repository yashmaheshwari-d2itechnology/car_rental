"use client"

import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const vehicleSchema = z.object({
  license_plate_no: z.string().min(1, "License plate is required"),
  registration_no: z.string().min(1, "Registration number is required"),
  chassey_no: z.string().min(1, "Chassis number is required"),
  vehicle_type: z.string().min(1, "Vehicle type is required"),
  vehicle_model: z.string().min(1, "Vehicle model is required"),
  vehicle_color: z.string().min(1, "Color is required"),
  vehicle_brand_name: z.string().min(1, "Brand name is required"),
  vehicle_year: z.number().min(1900).max(new Date().getFullYear()),
  vehicle_model_name: z.string().min(1, "Model name is required"),
  vehicle_rate: z.number().min(0),
  vehicle_booking_status: z.enum(["Available", "Booked", "Maintenance"]),
  vehicle_specification: z.string().min(1, "Specification is required"),
})

export default function VehicleForm({ vehicle, onSuccess, onCancel }) {
  const [vehicleTypes, setVehicleTypes] = useState([])
  const [specifications, setSpecifications] = useState([])
  const [loading, setLoading] = useState(false)
  const [currentUser, setCurrentUser] = useState(null)

  // Check authentication on mount
  useEffect(() => {
    checkAuth()
    fetchOptions()
    if (vehicle) {
      form.reset(vehicle)
    }
  }, [vehicle])

  const checkAuth = async () => {
    try {
      const res = await fetch("/api/auth/me", { credentials: "include" })
      const data = await res.json()
      if (data.success) {
        setCurrentUser(data.user)
      } else {
        setCurrentUser(null)
      }
    } catch (error) {
      console.error("Auth check error:", error)
      setCurrentUser(null)
    }
  }

  const form = useForm({
    resolver: zodResolver(vehicleSchema),
    defaultValues: vehicle || {
      license_plate_no: "",
      registration_no: "",
      chassey_no: "",
      vehicle_type: "",
      vehicle_model: "",
      vehicle_color: "",
      vehicle_brand_name: "",
      vehicle_year: new Date().getFullYear(),
      vehicle_model_name: "",
      vehicle_rate: 0,
      vehicle_booking_status: "Available",
      vehicle_specification: "",
    },
  })

  useEffect(() => {
    fetchOptions()
    if (vehicle) {
      form.reset(vehicle)
    }
  }, [vehicle])

  const fetchOptions = async () => {
    try {
      const [typesRes, specsRes] = await Promise.all([
        fetch("/api/vehicleType"),
        fetch("/api/vehicleSpecification"),
      ])
      const typesData = await typesRes.json()
      const specsData = await specsRes.json()
      if (typesData.success) setVehicleTypes(typesData.data)
      if (specsData.success) setSpecifications(specsData.data)
    } catch (error) {
      console.error("Failed to fetch options", error)
    }
  }

  const onSubmit = async (data) => {
    setLoading(true)
    try {
      if (!currentUser) {
        alert("User not authenticated")
        return
      }
      const payload = { ...data, vendor_id: currentUser.userId }
      const method = vehicle ? "PUT" : "POST"
      const url = vehicle ? `/api/registeredVehicle/${vehicle._id}` : "/api/registeredVehicle"
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      })
      const result = await res.json()
      if (result.success) {
        onSuccess()
      } else {
        alert(result.message)
      }
    } catch (error) {
      console.error("Failed to save vehicle", error)
      alert("Failed to save vehicle: " + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border">
      <div className="p-8 border-b">
        <h2 className="text-2xl font-semibold">{vehicle ? "Edit Vehicle" : "Add Vehicle"}</h2>
      </div>
      <div className="p-8">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <FormField
                control={form.control}
                name="license_plate_no"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">License Plate</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="registration_no"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Registration Number</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="chassey_no"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Chassis Number</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_brand_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Brand Name</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_model"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Model Code</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_model_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Model Name</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_color"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Color</FormLabel>
                    <FormControl>
                      <Input {...field} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_year"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Year</FormLabel>
                    <FormControl>
                      <Input type="number" {...field} onChange={(e) => field.onChange(parseInt(e.target.value))} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_rate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Rate (per day)</FormLabel>
                    <FormControl>
                      <Input type="number" step="0.01" {...field} onChange={(e) => field.onChange(parseFloat(e.target.value))} className="h-11" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_booking_status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Status</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="Available">Available</SelectItem>
                        <SelectItem value="Booked">Booked</SelectItem>
                        <SelectItem value="Maintenance">Maintenance</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_type"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Vehicle Type</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {vehicleTypes.map((type) => (
                          <SelectItem key={type._id} value={type._id}>
                            {type.vehicle_type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="vehicle_specification"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-sm font-medium">Specification</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select specification" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {specifications.map((spec) => (
                          <SelectItem key={spec._id} value={spec._id}>
                            {spec.fueltype} - {spec.transmission} - {spec.seatingcapacity} seats
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            <div className="flex justify-end gap-4 pt-6 border-t">
              <Button type="button" variant="outline" onClick={onCancel} className="px-6 h-11">
                Cancel
              </Button>
              <Button type="submit" disabled={loading} className="px-6 h-11 bg-blue-600 hover:bg-blue-700">
                {loading ? "Saving..." : vehicle ? "Update Vehicle" : "Add Vehicle"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}