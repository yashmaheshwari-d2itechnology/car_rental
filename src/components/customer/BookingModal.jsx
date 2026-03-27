"use client"

import { useState } from "react"

export default function BookingModal({ car, onClose }) {
  const [fromLocation, setFromLocation] = useState("")
  const [toLocation, setToLocation] = useState("")

  const handleConfirm = async () => {
    if (!fromLocation || !toLocation) {
      alert("Please fill all fields")
      return
    }
    try {
      const bookingData = {
        vehicle_id: car._id,
        vendor_id: car.vendor_id,
        start_date: car.start_date,
        end_date: car.end_date,
        from_location: fromLocation,
        to_location: toLocation,
        total_price: car.total_price,
      }
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(bookingData),
      })
      const data = await res.json()
      if (data.success) {
        alert("Booking Success")
        onClose()
      } else {
        alert("Booking failed")
      }

    } catch (error) {
      console.error(error)
      alert("Error occurred")
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">

        <h2 className="text-xl font-bold mb-4">
          Confirm Booking
        </h2>

        <p><b>Car:</b> {car.vehicle_brand_name} {car.vehicle_model_name}</p>
        <p><b>Vendor:</b> {car.vendor_name}</p>

        <p><b>Start:</b> {car.start_date}</p>
        <p><b>End:</b> {car.end_date}</p>

        <p className="text-green-600 font-bold mt-2">
          Total: ₹{car.total_price}
        </p>

        {/* 🔥 NEW INPUT FIELDS */}
        <div className="mt-4">

          <label className="text-sm font-medium">From Location</label>
          <input
            type="text"
            value={fromLocation}
            onChange={(e) => setFromLocation(e.target.value)}
            placeholder="Enter pickup location"
            className="w-full border p-2 rounded mb-3"
          />

          <label className="text-sm font-medium">To Location</label>
          <input
            type="text"
            value={toLocation}
            onChange={(e) => setToLocation(e.target.value)}
            placeholder="Enter drop location"
            className="w-full border p-2 rounded mb-3"
          />
        </div>

        <div className="flex gap-3 mt-4">
          <button
            onClick={onClose}
            className="w-full bg-gray-400 text-white py-2 rounded"
          >
            Cancel
          </button>

          <button
            onClick={handleConfirm}
            className="w-full bg-blue-600 text-white py-2 rounded"
          >
            Confirm
          </button>
        </div>

      </div>
    </div>
  )
}