"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

const profileSchema = z.object({
  name: z.string().min(2, "Name is required"),
  driving_license_no: z.string().optional().nullable(),
  additional_details: z.string().optional().nullable(),
  plot_no: z.string().optional().nullable(),
  street: z.string().optional().nullable(),
  city: z.string().optional().nullable(),
  state: z.string().optional().nullable(),
  country: z.string().optional().nullable(),
  postal_code: z.string().optional().nullable(),
})

export default function VendorDocumentsForm() {
  const [userId, setUserId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [addressId, setAddressId] = useState(null)

  const form = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: "",
      driving_license_no: "",
      additional_details: "",
      plot_no: "",
      street: "",
      city: "",
      state: "",
      country: "",
      postal_code: "",
    },
  })

  useEffect(() => {
    loadUserProfile()
  }, [])

  const loadUserProfile = async () => {
    setLoading(true)
    try {
      const meRes = await fetch("/api/auth/me", { credentials: "include" })
      const meData = await meRes.json()
      if (!meData.success) {
        console.warn("Unable to fetch current user:", meData.message)
        setLoading(false)
        return
      }

      const userId = meData.user._id || meData.user.userId
      setUserId(userId)
      setEmail(meData.user.email ?? "")
      setPhone(meData.user.phone ?? "")

      const user = meData.user
      const address = user.user_address || {}
      setAddressId(address._id ?? null)

      form.reset({
        name: user.name ?? "",
        driving_license_no: user.driving_license_no ?? "",
        additional_details: user.additional_details ?? "",
        plot_no: address.plot_no ?? "",
        street: address.street ?? "",
        city: address.city ?? "",
        state: address.state ?? "",
        country: address.country ?? "",
        postal_code: address.postal_code ? String(address.postal_code) : "",
      })
    } catch (error) {
      console.error("Failed to load profile", error)
    } finally {
      setLoading(false)
    }
  }

  const onSubmit = async (values) => {
    if (!userId) return
    setSaving(true)

    const addressPayload = {
      plot_no: values.plot_no,
      street: values.street,
      city: values.city,
      state: values.state,
      country: values.country,
      postal_code: values.postal_code ? parseInt(values.postal_code, 10) : null,
    }

    try {
      // Create or update user address record
      let addressIdToUse = addressId
      if (addressIdToUse) {
        const addressRes = await fetch(`/api/userAddress/${addressIdToUse}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(addressPayload),
        })
        const addressData = await addressRes.json()
        if (!addressData.success) {
          throw new Error(addressData.message || "Failed to update address")
        }
      } else {
        const createRes = await fetch(`/api/userAddress`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(addressPayload),
        })
        const createData = await createRes.json()
        if (!createData.success) {
          throw new Error(createData.message || "Failed to create address")
        }
        addressIdToUse = createData.data._id
        setAddressId(addressIdToUse)
      }

      // Update user profile with address reference
      const userPayload = {
        name: values.name,
        driving_license_no: values.driving_license_no,
        additional_details: values.additional_details,
        user_address: addressIdToUse,
      }

      const res = await fetch(`/api/user/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(userPayload),
      })
      const data = await res.json()
      if (data.success) {
        alert("Profile updated successfully")
      } else {
        alert(data.message)
      }
    } catch (error) {
      console.error("Failed to update profile", error)
      alert("Failed to update profile: " + error.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return <div>Loading profile...</div>
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="rounded-lg bg-white p-6 shadow">
        <h2 className="text-2xl font-semibold">Vendor Documents & Profile</h2>
        <p className="text-sm text-gray-500 mt-1">
          Email and phone are read-only. Add any additional vendor details below.
        </p>
      </div>

      <div className="rounded-lg bg-white p-6 shadow">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <h3 className="text-sm font-medium text-gray-600">Email</h3>
            <p className="mt-1 text-base font-medium text-gray-900">{email || "Not set"}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-600">Phone</h3>
            <p className="mt-1 text-base font-medium text-gray-900">{phone || "Not set"}</p>
          </div>
        </div>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="driving_license_no"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Driving License Number</FormLabel>
                  <FormControl>
                    <Input {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="additional_details"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Additional Details</FormLabel>
                  <FormControl>
                    <textarea
                      {...field}
                      className="w-full rounded border border-gray-300 px-3 py-2 text-sm shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                      rows={5}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-lg font-semibold">Address</h3>
              <p className="text-sm text-gray-500">
                This will be stored separately and linked to your profile.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <FormField
                  control={form.control}
                  name="plot_no"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Plot / Unit No.</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="street"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Street</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="city"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>City</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="state"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>State</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="postal_code"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Postal Code</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="country"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Country</FormLabel>
                      <FormControl>
                        <Input {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
            </div>

            <div className="flex justify-end">
              <Button type="submit" disabled={saving} className="px-6">
                {saving ? "Saving..." : "Save Details"}
              </Button>
            </div>
          </form>
        </Form>
      </div>
    </div>
  )
}
