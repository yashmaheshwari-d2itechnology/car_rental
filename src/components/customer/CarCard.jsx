"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"

export default function CarCard(props) {
  const router = useRouter()
  const [vender, setVender] = useState({})

  useEffect(() => {
    async function fetchVender() {
      try {
        const res = await fetch(`/api/user/${props.vendor_id}`)
        const data = await res.json()
        setVender(data)
      } catch (error) {
        console.error(error)
      }
    }

    if (props.vendor_id) {
      fetchVender()
    }
  }, [props.vendor_id])

  return (
    <div className="h-85 bg-white rounded-xl shadow p-4">

      <img
        src="/images/default-car.jpg"
        className="h-40 w-full object-cover rounded"
      />

      <h3 className="mt-3 font-semibold">
        {props.brand} {props.name}
      </h3>

      <p className="text-sm text-gray-500">
        {props.color} • {props.year}
      </p>

      <p className="text-blue-600 font-bold mt-2">
        ₹{props.rate}/hour
      </p>

      <button
        onClick={() =>
          router.push(`/customer/booking/${props._id}`)
        }
        disabled={props.status !== "Available"}
        className="w-full mt-3 bg-blue-600 text-white py-2 rounded"
      >
        Book
      </button>
    </div>
  )
}