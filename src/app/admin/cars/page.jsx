"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const APPROVAL_FILTERS = ["All", "Pending", "Approved", "Rejected"]
const BOOKING_FILTERS = ["All", "Available", "Booked", "Maintenance"]

function approvalChipClass(status) {
  if (status === "Approved") return "bg-emerald-100 text-emerald-700"
  if (status === "Rejected") return "bg-red-100 text-red-700"
  return "bg-amber-100 text-amber-700"
}

export default function AdminCarManagementPage() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [approvalFilter, setApprovalFilter] = useState("All")
  const [bookingFilter, setBookingFilter] = useState("All")
  const [updatingId, setUpdatingId] = useState(null)

  const fetchCars = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/registeredVehicle?page=1&limit=300")
      const data = await response.json()
      if (data.success) {
        setCars(data.data || [])
      }
    } catch (error) {
      console.error("Failed to fetch vehicles:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCars()
  }, [])

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const approvalStatus = car.approval_status || "Pending"
      const bookingStatus = car.vehicle_booking_status || "Available"

      const matchesApproval =
        approvalFilter === "All" || approvalStatus === approvalFilter
      const matchesBooking =
        bookingFilter === "All" || bookingStatus === bookingFilter

      const query = search.trim().toLowerCase()
      const vendorName = car.vendor_id?.name || ""
      const modelName = car.vehicle_model_name || ""
      const brandName = car.vehicle_brand_name || ""
      const plateNo = car.license_plate_no || ""
      const matchesSearch =
        !query ||
        vendorName.toLowerCase().includes(query) ||
        modelName.toLowerCase().includes(query) ||
        brandName.toLowerCase().includes(query) ||
        plateNo.toLowerCase().includes(query)

      return matchesApproval && matchesBooking && matchesSearch
    })
  }, [cars, search, approvalFilter, bookingFilter])

  const stats = useMemo(() => {
    const total = cars.length
    const approved = cars.filter((car) => (car.approval_status || "Pending") === "Approved").length
    const pending = cars.filter((car) => (car.approval_status || "Pending") === "Pending").length
    const rejected = cars.filter((car) => (car.approval_status || "Pending") === "Rejected").length
    return { total, approved, pending, rejected }
  }, [cars])

  const updateCarApproval = async (carId, approvalStatus) => {
    setUpdatingId(carId)
    try {
      const response = await fetch(`/api/registeredVehicle/${carId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approval_status: approvalStatus }),
      })
      const data = await response.json()
      if (data.success) {
        await fetchCars()
      } else {
        alert(data.message || "Failed to update vehicle status")
      }
    } catch (error) {
      console.error("Failed to update status:", error)
      alert("Failed to update vehicle status")
    } finally {
      setUpdatingId(null)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Car Management</h1>
        <p className="text-muted-foreground">
          Review, approve, and manage all car listings on the platform.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Total Cars</CardDescription>
            <CardTitle>{stats.total}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Approved</CardDescription>
            <CardTitle>{stats.approved}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Pending</CardDescription>
            <CardTitle>{stats.pending}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Rejected</CardDescription>
            <CardTitle>{stats.rejected}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <Card>
        <CardHeader className="space-y-4">
          <div>
            <CardTitle>All Cars</CardTitle>
            <CardDescription>Search and filter listings, then take moderation actions.</CardDescription>
          </div>
          <div className="flex flex-col gap-3 md:flex-row">
            <Input
              placeholder="Search by car, vendor, or plate number"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            <select
              value={approvalFilter}
              onChange={(event) => setApprovalFilter(event.target.value)}
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
            >
              {APPROVAL_FILTERS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
            <select
              value={bookingFilter}
              onChange={(event) => setBookingFilter(event.target.value)}
              className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
            >
              {BOOKING_FILTERS.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </CardHeader>
        <CardContent>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading cars...</p>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Car</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Price/Day</TableHead>
                  <TableHead>Booking Status</TableHead>
                  <TableHead>Approval</TableHead>
                  <TableHead>Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredCars.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={6} className="text-center text-muted-foreground">
                      No cars found for this filter.
                    </TableCell>
                  </TableRow>
                ) : (
                  filteredCars.map((car) => {
                    const approvalStatus = car.approval_status || "Pending"
                    return (
                      <TableRow key={car._id}>
                        <TableCell>
                          <div className="font-medium">
                            {[car.vehicle_brand_name, car.vehicle_model_name].filter(Boolean).join(" ")}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {car.license_plate_no || "No plate number"}
                          </div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{car.vendor_id?.name || "Unknown vendor"}</div>
                          <div className="text-xs text-muted-foreground">{car.vendor_id?.email || "-"}</div>
                        </TableCell>
                        <TableCell>Rs. {car.vehicle_rate ?? "-"}</TableCell>
                        <TableCell>{car.vehicle_booking_status || "Available"}</TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${approvalChipClass(approvalStatus)}`}
                          >
                            {approvalStatus}
                          </span>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              disabled={updatingId === car._id}
                              onClick={() => updateCarApproval(car._id, "Approved")}
                            >
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              disabled={updatingId === car._id}
                              onClick={() => updateCarApproval(car._id, "Rejected")}
                            >
                              Reject
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    )
                  })
                )}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
