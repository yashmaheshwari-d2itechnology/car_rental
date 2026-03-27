"use client"

import { useEffect, useState } from "react"
import CarCard from "@/components/customer/CarCard"
import Filters from "@/components/customer/Filters"

export default function BrowseCars() {
  const [cars, setCars] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({})

  useEffect(() => {
    async function fetchCars() {
      try {
        const res = await fetch("/api/cars")
        const data = await res.json()
        setCars(data)
      } catch (error) {
        console.error(error)
      } finally {
        setLoading(false)
      }
    }
    fetchCars()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-3xl font-semibold mb-1">Browse Cars</h1>
      <p className="text-gray-500 mb-6">
        Find the perfect car for your trip
      </p>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        
        {/* FILTERS */}
        <Filters setFilters={setFilters} />

        {/* CARS */}
        <div className="col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading ? (
            <p>Loading cars...</p>
          ) : (
            cars.map((car) => (
              <CarCard
                key={car._id}
                _id={car._id}
                name={car.vehicle_model_name}
                brand={car.vehicle_brand_name}
                rate={car.vehicle_rate}
                color={car.vehicle_color}
                year={car.vehicle_year}
                status={car.vehicle_booking_status}
                vendor_id ={car.vendor_id}
                imageUrl="/images/default-car.jpg"
              />
            ))
          )}
        </div>
      </div>
    </div>
  )
}