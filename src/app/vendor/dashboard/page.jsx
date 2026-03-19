export default function VendorDashboard() {

  return (

    <div className="space-y-6">

      {/* Stats */}
      <div className="grid grid-cols-3 gap-6">

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Total Vehicles</h2>
          <p className="text-3xl font-bold">12</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Active Bookings</h2>
          <p className="text-3xl font-bold">5</p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h2 className="text-gray-500">Total Earnings</h2>
          <p className="text-3xl font-bold">₹25,000</p>
        </div>

      </div>

      {/* Recent Bookings */}
      <div className="bg-white rounded shadow p-6">

        <h2 className="text-lg font-semibold mb-4">
          Recent Bookings
        </h2>

        <table className="w-full text-left">

          <thead>
            <tr className="border-b">
              <th className="py-2">Customer</th>
              <th>Vehicle</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-b">
              <td className="py-2">Rahul Sharma</td>
              <td>Honda City</td>
              <td>12 Mar</td>
              <td className="text-green-600">Completed</td>
            </tr>

            <tr className="border-b">
              <td className="py-2">Ankit Verma</td>
              <td>Hyundai Creta</td>
              <td>13 Mar</td>
              <td className="text-yellow-600">Pending</td>
            </tr>

            <tr>
              <td className="py-2">Priya Singh</td>
              <td>Swift Dzire</td>
              <td>14 Mar</td>
              <td className="text-blue-600">Ongoing</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>

  )
}