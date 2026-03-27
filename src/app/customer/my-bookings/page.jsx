"use client"

import { useEffect, useState } from "react"

export default function MyBookings() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    fetch("/api/my-bookings")
      .then((res) => res.json())
      .then(setBookings)
  }, [])

  return (
    <div className="p-6">
      <h1 className="text-xl font-semibold mb-4">
        My Bookings
      </h1>

      {bookings.map((b) => (
        <div key={b._id} className="bg-white p-4 mb-3 shadow rounded">

          <h3 className="font-semibold">
            {b.vehicle.vehicle_brand_name}{" "}
            {b.vehicle.vehicle_model_name}
          </h3>

          <p>{b.from_location} → {b.to_location}</p>

          <p>
            {new Date(b.start_date).toDateString()} -{" "}
            {new Date(b.end_date).toDateString()}
          </p>

          <p className="text-blue-600 font-bold">
            ₹{b.total_price}
          </p>
        </div>
      ))}
    </div>
  )
}