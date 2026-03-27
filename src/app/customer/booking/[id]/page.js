"use client"

import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import BookingModal from "@/components/customer/BookingModal"

export default function BookingPage() {
  const { id } = useParams()

  const [car, setCar] = useState(null)
  const [vendor, setVendor] = useState(null)
  const [loading, setLoading] = useState(true)
  const [open, setOpen] = useState(false)

  // 🔥 calculator states
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [totalPrice, setTotalPrice] = useState(0)

  // 🚀 Fetch Data
  useEffect(() => {
    async function fetchData() {
      try {
        const carRes = await fetch(`/api/cars/${id}`)
        const carData = await carRes.json()
        setCar(carData)

        if (carData?.vendor_id) {
          const vendorRes = await fetch(`/api/user/${carData.vendor_id}`)
          const vendorData = await vendorRes.json()
          setVendor(vendorData.data || vendorData)
        }

      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    if (id) fetchData()
  }, [id])

  // 🔥 LIVE CALCULATOR
  useEffect(() => {
    if (startDate && endDate && car?.vehicle_rate) {
      const start = new Date(startDate)
      const end = new Date(endDate)

      const hours = (end - start) / (1000 * 60 * 60)

      if (hours > 0) {
        setTotalPrice(Math.round(hours * car.vehicle_rate))
      } else {
        setTotalPrice(0)
      }
    }
  }, [startDate, endDate, car])

  if (loading) return <p className="p-6">Loading...</p>

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      
      <h1 className="text-3xl font-bold mb-6">
        Car Details
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* 🚗 CAR DETAILS */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow p-6">

          <img
            src={car.vehicle_images?.[0] || "/images/default-car.jpg"}
            className="w-full h-64 object-cover rounded-lg"
          />

          <h2 className="text-2xl font-semibold mt-4">
            {car.vehicle_brand_name} {car.vehicle_model_name}
          </h2>

          <p className="text-gray-500">
            {car.vehicle_color} • {car.vehicle_year}
          </p>

          <p className="text-blue-600 text-xl font-bold mt-2">
            ₹{car.vehicle_rate}/hour
          </p>

          <div className="grid grid-cols-2 gap-4 mt-6 text-sm">
            <p><b>Fuel:</b> {car.fueltype}</p>
            <p><b>Transmission:</b> {car.transmission}</p>
            <p><b>Seats:</b> {car.seatingcapacity}</p>
            <p><b>Location:</b> {car.pickup_location}</p>
          </div>

          {car.vehicle_booking_status !== "Available" && (
            <p className="text-red-500 mt-4 font-semibold">
              Not Available
            </p>
          )}
        </div>

        {/* 👤 VENDOR + BOOKING */}
        <div className="bg-white rounded-xl shadow p-6">

          <h3 className="text-lg font-semibold mb-3">
            Vendor Details
          </h3>

          <p><b>Name:</b> {vendor?.name}</p>
          <p><b>Email:</b> {vendor?.email}</p>
          <p><b>Phone:</b> {vendor?.phone}</p>

          {/* 🔥 BOOKING + CALCULATOR */}
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">
              Book Now
            </h3>

            {/* Start */}
            <label className="text-sm font-medium">Start Date & Time</label>
            <input
              type="datetime-local"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border p-2 rounded mb-3"
            />

            {/* End */}
            <label className="text-sm font-medium">End Date & Time</label>
            <input
              type="datetime-local"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border p-2 rounded mb-3"
            />

            {/* 💰 LIVE CALCULATOR */}
            <div className="bg-green-50 border border-green-200 p-4 rounded-lg mb-3">

              <p className="text-sm text-gray-600 mb-2">
                Price Breakdown
              </p>

              <div className="flex justify-between">
                <span>Rate / hour</span>
                <span>₹{car.vehicle_rate}</span>
              </div>

              <div className="flex justify-between">
                <span>Total Hours</span>
                <span>
                  {startDate && endDate
                    ? Math.max(
                        (new Date(endDate) - new Date(startDate)) /
                          (1000 * 60 * 60),
                        0
                      ).toFixed(1)
                    : 0}
                </span>
              </div>

              <hr className="my-2" />

              <div className="flex justify-between font-bold text-green-700">
                <span>Total Price</span>
                <span>₹{totalPrice}</span>
              </div>
            </div>

            {/* Button */}
            <button
              onClick={() => setOpen(true)}
              disabled={
                car.vehicle_booking_status !== "Available" ||
                totalPrice <= 0
              }
              className="w-full mt-2 bg-blue-600 text-white py-2 rounded disabled:bg-gray-400"
            >
              Book Now
            </button>
          </div>
        </div>
      </div>

      {/* ✅ MODAL */}
      {open && (
        <BookingModal
          car={{
            ...car,
            vendor_name: vendor?.name,
            vendor_email: vendor?.email,
            total_price: totalPrice,
            start_date: startDate,
            end_date: endDate,
          }}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  )
}