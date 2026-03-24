"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Spinner } from "@/components/ui/spinner"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { ArrowLeft, Upload, X } from "lucide-react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"

const transmissions = ["Automatic", "Manual"]
const fuelTypes = ["Petrol", "Diesel", "Electric", "Hybrid"]
const selectTriggerClass =
  "h-11 w-full rounded-lg border border-border/40 bg-transparent px-3 text-sm font-normal focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"

const parseOptionalNumber = (value) => {
  if (value === "" || value === undefined || value === null) {
    return undefined
  }

  const parsed = Number(value)
  if (Number.isNaN(parsed)) {
    return value
  }
  return parsed
}

const vehicleFormSchema = z.object({
  vehicle_brand_name: z.string().min(1, "Brand is required"),
  vehicle_model_name: z.string().min(1, "Model is required"),
  vehicle_year: z.preprocess(
    parseOptionalNumber,
    z
      .number()
      .optional()
      .refine(
        (val) => val === undefined || (Number.isInteger(val) && val > 0),
        { message: "Invalid year" },
      ),
  ),
  vehicle_color: z.string().min(1, "Color is required"),
  description: z.string().optional(),
  seatingcapacity: z.preprocess(
    parseOptionalNumber,
    z.number().int().min(1, "Enter a valid seating capacity").optional(),
  ),
  transmission: z.string().min(1, "Select transmission"),
  fueltype: z.string().min(1, "Select fuel type"),
  vehicle_rate: z.preprocess(
    (value) => Number(value),
    z.number().gt(0, "Rate must be greater than ₹0"),
  ),
  pickup_location: z.string().min(1, "Location is required"),
  license_plate_no: z.string().min(1, "License plate is required"),
  chassey_no: z.string().min(1, "Chassis number is required"),
  registration_certificate: z
    .string()
    .min(1, "Registration certificate is required"),
});

const defaultVehicleValues = {
  vehicle_brand_name: "",
  vehicle_model_name: "",
  vehicle_year: undefined,
  vehicle_color: "",
  description: "",
  seatingcapacity: undefined,
  transmission: "",
  fueltype: "",
  vehicle_rate: undefined,
  pickup_location: "",
  license_plate_no: "",
  chassey_no: "",
  registration_certificate: "",
}

export default function VehicleForm({ vehicle }) {
  const router = useRouter()

  const [isLoading, setIsLoading] = useState(false)
  const [images, setImages] = useState([])
  const [imageFiles, setImageFiles] = useState([])
  const [currentUser, setCurrentUser] = useState(null)

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(vehicleFormSchema),
    defaultValues: defaultVehicleValues,
  })

  useEffect(() => {
    const checkAuth = async () => {
      const res = await fetch("/api/auth/me", { credentials: "include" })
      const data = await res.json()
      if (data.success) setCurrentUser(data.user)
    }

    checkAuth()

    if (vehicle) {
      reset({
        vehicle_brand_name: vehicle.vehicle_brand_name || "",
        vehicle_model_name: vehicle.vehicle_model_name || "",
        vehicle_year: vehicle.vehicle_year ?? undefined,
        vehicle_color: vehicle.vehicle_color || "",
        description: vehicle.description || "",
        seatingcapacity: vehicle.seatingcapacity ?? undefined,
        transmission: vehicle.transmission || "",
        fueltype: vehicle.fueltype || "",
        vehicle_rate: vehicle.vehicle_rate ?? undefined,
        pickup_location: vehicle.pickup_location || "",
        license_plate_no: vehicle.license_plate_no || "",
        chassey_no: vehicle.chassey_no || "",
        registration_certificate: vehicle.registration_certificate || "",
      })
      setImages(vehicle.vehicle_images || [])
    }
  }, [vehicle, reset])

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files)
    const previews = files.map((file) => URL.createObjectURL(file))

    setImages((prev) => [...prev, ...previews])
    setImageFiles((prev) => [...prev, ...files])
  }

  const removeImage = (index) => {
    setImages(images.filter((_, i) => i !== index))
    setImageFiles(imageFiles.filter((_, i) => i !== index))
  }

  const onSubmit = async (values) => {
    setIsLoading(true)

    try {
      const form = new FormData()

      Object.entries(values).forEach(([key, value]) => {
        if (value === undefined || value === null) return
        form.append(key, value.toString())
      })

      form.append("vendor_id", currentUser?.userId)

      imageFiles.forEach((file) => {
        form.append("images", file)
      })

      const method = vehicle ? "PUT" : "POST"
      const url = vehicle
        ? `/api/registeredVehicle/${vehicle._id}`
        : "/api/registeredVehicle"

      const res = await fetch(url, {
        method,
        body: form,
      })

      const data = await res.json()

      if (data.success) {
        router.push("/vendor/vehicles")
      } else {
        alert(data.message)
      }
    } catch (err) {
      console.error(err)
      alert("Error submitting form")
    }

    setIsLoading(false)
  }

  return (
    <div className="space-y-6">
      {/* HEADER */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" asChild>
          <Link href="/vendor/vehicles">
            <ArrowLeft className="h-5 w-5" />
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            {vehicle ? "Edit Car" : "Add New Car"}
          </h1>
          <p className="text-muted-foreground">List your car for rent</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* BASIC */}
          <Card className="shadow-sm border border-border/20">
            <CardHeader>
              <CardTitle>Basic Information</CardTitle>
              <CardDescription>Describe your car so guests know what to expect.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Brand<span className="text-red-500">*</span></Label>
                  <Input
                    id="vehicle_brand_name"
                    placeholder="e.g., Tesla"
                    {...register("vehicle_brand_name")}
                    aria-invalid={errors.vehicle_brand_name ? "true" : undefined}
                  />
                  {errors.vehicle_brand_name && (
                    <p className="text-xs text-destructive mt-1">{errors.vehicle_brand_name.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Model<span className="text-red-500">*</span></Label>
                  <Input
                    id="vehicle_model_name"
                    placeholder="e.g., Model 3"
                    {...register("vehicle_model_name")}
                    aria-invalid={errors.vehicle_model_name ? "true" : undefined}
                  />
                  {errors.vehicle_model_name && (
                    <p className="text-xs text-destructive mt-1">{errors.vehicle_model_name.message}</p>
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Year</Label>
                  <Input
                    id="vehicle_year"
                    type="number"
                    placeholder="e.g., 2024"
                    {...register("vehicle_year", { valueAsNumber: true })}
                    aria-invalid={errors.vehicle_year ? "true" : undefined}
                  />
                  {errors.vehicle_year && (
                    <p className="text-xs text-destructive mt-1">{errors.vehicle_year.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Color<span className="text-red-500">*</span></Label>
                  <Input
                    id="vehicle_color"
                    placeholder="e.g., Pearl White"
                    {...register("vehicle_color")}
                    aria-invalid={errors.vehicle_color ? "true" : undefined}
                  />
                  {errors.vehicle_color && (
                    <p className="text-xs text-destructive mt-1">{errors.vehicle_color.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Description<span className="text-red-500">*</span></Label>
                <Textarea
                  id="description"
                  placeholder="Describe your car, its condition, and any special features..."
                  {...register("description")}
                  rows={4}
                />
              </div>
            </CardContent>
          </Card>

          {/* SPEC */}
          <Card className="shadow-sm border border-border/40">
            <CardHeader>
              <CardTitle>Specifications</CardTitle>
              <CardDescription>Share technical details that matter for renters.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label>Number of Seats</Label>
                  <Input
                    id="seatingcapacity"
                    type="number"
                    min={1}
                    placeholder="e.g., 5"
                    {...register("seatingcapacity", { valueAsNumber: true })}
                    aria-invalid={errors.seatingcapacity ? "true" : undefined}
                  />
                  {errors.seatingcapacity && (
                    <p className="text-xs text-destructive mt-1">{errors.seatingcapacity.message}</p>
                  )}
                </div>
                <div className="space-y-2">
                  <Label>Transmission<span className="text-red-500">*</span></Label>
                  <Controller
                    control={control}
                    name="transmission"
                    render={({ field }) => (
                      <Select
                        value={field.value || ""}
                        onValueChange={field.onChange}
                      >
                        <SelectTrigger className={selectTriggerClass}>
                          <SelectValue placeholder="Select transmission" />
                        </SelectTrigger>
                        <SelectContent position="popper" side="bottom" align="start">
                          {transmissions.map((t) => (
                            <SelectItem key={t} value={t}>
                              {t}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    )}
                  />
                  {errors.transmission && (
                    <p className="text-xs text-destructive mt-1">{errors.transmission.message}</p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label>Fuel Type<span className="text-red-500">*</span></Label>
                <Controller
                  control={control}
                  name="fueltype"
                  render={({ field }) => (
                    <Select
                      value={field.value || ""}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger className={selectTriggerClass}>
                        <SelectValue placeholder="Select fuel type" />
                      </SelectTrigger>
                      <SelectContent position="popper" side="bottom" align="start">
                        {fuelTypes.map((f) => (
                          <SelectItem key={f} value={f}>
                            {f}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  )}
                />
                {errors.fueltype && (
                  <p className="text-xs text-destructive mt-1">{errors.fueltype.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* PRICING */}
          <Card className="shadow-sm border border-border/40">
            <CardHeader>
              <CardTitle>Pricing</CardTitle>
              <CardDescription>Hourly rate in Indian Rupees (₹). Enter a number above ₹0.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>Hourly Rate (₹) <span className="text-red-500">*</span></Label>
                <Input
                  id="vehicle_rate"
                  type="number"
                  min={1}
                  step="0.01"
                  inputMode="decimal"
                  placeholder="e.g., 250"
                  {...register("vehicle_rate", { valueAsNumber: true })}
                  aria-invalid={errors.vehicle_rate ? "true" : undefined}
                />
                {errors.vehicle_rate && (
                  <p className="text-xs text-destructive mt-1">{errors.vehicle_rate.message}</p>
                )}
              </div>
              <div className="mt-4 space-y-2">
                <Label>Location <span className="text-red-500">*</span></Label>
                <Input
                  id="pickup_location"
                  placeholder="Pickup or storage location"
                  {...register("pickup_location")}
                  aria-invalid={errors.pickup_location ? "true" : undefined}
                />
                {errors.pickup_location && (
                  <p className="text-xs text-destructive mt-1">{errors.pickup_location.message}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* LEGAL */}
          <Card className="shadow-sm border border-border/40">
            <CardHeader>
              <CardTitle>Legal Documents</CardTitle>
              <CardDescription>Record required identifiers for registration and compliance.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <Label>License Plate No. <span className="text-red-500">*</span></Label>
                <Input
                  id="license_plate_no"
                  placeholder="e.g., KA 01 AB 1234"
                  {...register("license_plate_no")}
                  aria-invalid={errors.license_plate_no ? "true" : undefined}
                />
                {errors.license_plate_no && (
                  <p className="text-xs text-destructive mt-1">{errors.license_plate_no.message}</p>
                )}
              </div>
              <div className="mt-4 space-y-2">
                <Label>Chassis No. <span className="text-red-500">*</span></Label>
                <Input
                  id="chassey_no"
                  placeholder="Enter chassis number"
                  {...register("chassey_no")}
                  aria-invalid={errors.chassey_no ? "true" : undefined}
                />
                {errors.chassey_no && (
                  <p className="text-xs text-destructive mt-1">{errors.chassey_no.message}</p>
                )}
              </div>
              <div className="mt-4 space-y-2">
                <Label>Registration Certificate <span className="text-red-500">*</span></Label>
                <Input
                  id="registration_certificate"
                  placeholder="Document reference or number"
                  {...register("registration_certificate")}
                  aria-invalid={errors.registration_certificate ? "true" : undefined}
                />
                {errors.registration_certificate && (
                  <p className="text-xs text-destructive mt-1">{errors.registration_certificate.message}</p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* PHOTOS */}
        <Card>
          <CardHeader>
            <CardTitle>Photos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-4">

              {images.map((img, index) => (
                <div key={index} className="relative aspect-[4/3] rounded-lg border overflow-hidden">
                  <Button
                    variant="destructive"
                    size="icon"
                    className="absolute right-2 top-2 h-6 w-6"
                    onClick={() => removeImage(index)}
                  >
                    <X className="h-4 w-4" />
                  </Button>

                  <img src={img} className="h-full w-full object-cover" />
                </div>
              ))}

              <label className="flex aspect-[4/3] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed hover:border-primary">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <input type="file" multiple className="hidden" onChange={handleImageUpload} />
              </label>

            </div>
          </CardContent>
        </Card>

        {/* SUBMIT */}
        <div className="flex justify-end gap-4">
          <Button variant="outline" asChild className="p-4.25 text-md">
            <Link href="/vendor/vehicles">Cancel</Link>
          </Button>

          <Button type="submit" disabled={isLoading} className="cursor-pointer p-4.25 text-md">
            {isLoading && <Spinner className="mr-2" />}
            {vehicle ? "Update Car" : "Add Car"}
          </Button>
        </div>

      </form>
    </div>
  )
}
