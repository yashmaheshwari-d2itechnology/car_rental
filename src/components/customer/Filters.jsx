"use client"

import { useState } from "react"

export default function Filters({ setFilters }) {
  const [fromLocation, setFromLocation] = useState("")
  const [toLocation, setToLocation] = useState("")
  const [price, setPrice] = useState(100)
  const [fuelTypes, setFuelTypes] = useState([])

  const handleFuelChange = (type) => {
    if (fuelTypes.includes(type)) {
      setFuelTypes(fuelTypes.filter((f) => f !== type))
    } else {
      setFuelTypes([...fuelTypes, type])
    }
  }

  const applyFilters = () => {
    setFilters({
      fromLocation,
      toLocation,
      price,
      fuelTypes,
    })
  }

  return (
    <div className="col-span-1 space-y-4">

      {/* MAIN HEADER */}
      <div className="bg-white p-5 rounded-xl shadow-md">
        <h2 className="font-semibold text-lg">Filters</h2>
      </div>

      {/* 📍 LOCATION BOX */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="text-sm font-semibold mb-3">Location</h3>

        <div className="mb-3">
          <label className="text-xs text-gray-500">From</label>
          <input
            type="text"
            value={fromLocation}
            onChange={(e) => setFromLocation(e.target.value)}
            placeholder="Pickup location"
            className="border w-full p-2 rounded mt-1"
          />
        </div>

        <div>
          <label className="text-xs text-gray-500">To</label>
          <input
            type="text"
            value={toLocation}
            onChange={(e) => setToLocation(e.target.value)}
            placeholder="Drop location"
            className="border w-full p-2 rounded mt-1"
          />
        </div>
      </div>

      {/* 💰 PRICE BOX */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="text-sm font-semibold mb-3">
          Price Range (₹{price}/day)
        </h3>

        <input
          type="range"
          min="0"
          max="200"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="w-full"
        />

        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>₹0</span>
          <span>₹200</span>
        </div>
      </div>

      {/* ⛽ FUEL BOX */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h3 className="text-sm font-semibold mb-3">Fuel Type</h3>

        <div className="space-y-2">
          {["Petrol", "Diesel", "Electric", "Hybrid"].map((type) => (
            <label key={type} className="flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={fuelTypes.includes(type)}
                onChange={() => handleFuelChange(type)}
              />
              {type}
            </label>
          ))}
        </div>
      </div>

      {/* 🔘 BUTTON BOX */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <button
          onClick={applyFilters}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg w-full hover:bg-blue-700"
        >
          Apply Filters
        </button>
      </div>
    </div>
  )
}