"use client"

import { useEffect, useMemo, useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const STATUS_OPTIONS = ["All", "Pending", "Verified", "Rejected"]

function statusClassName(status) {
  if (status === "Verified") return "bg-emerald-100 text-emerald-700"
  if (status === "Rejected") return "bg-red-100 text-red-700"
  return "bg-amber-100 text-amber-700"
}

export default function AdminUserApprovalPage() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [statusFilter, setStatusFilter] = useState("Pending")
  const [search, setSearch] = useState("")
  const [selectedId, setSelectedId] = useState(null)
  const [rejectReason, setRejectReason] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [actionMessage, setActionMessage] = useState("")

  const fetchUsers = async () => {
    setLoading(true)
    try {
      const response = await fetch("/api/user?page=1&limit=200")
      const data = await response.json()
      if (data.success) {
        setUsers(data.data || [])
      }
    } catch (error) {
      console.error("Failed to load users:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesStatus =
        statusFilter === "All" || user.verification_status === statusFilter
      const query = search.trim().toLowerCase()
      const matchesSearch =
        !query ||
        user.name?.toLowerCase().includes(query) ||
        user.email?.toLowerCase().includes(query) ||
        user.phone?.toLowerCase().includes(query)
      return matchesStatus && matchesSearch
    })
  }, [users, search, statusFilter])

  const stats = useMemo(() => {
    const pending = users.filter((u) => u.verification_status === "Pending").length
    const verified = users.filter((u) => u.verification_status === "Verified").length
    const rejected = users.filter((u) => u.verification_status === "Rejected").length
    return {
      total: users.length,
      pending,
      verified,
      rejected,
    }
  }, [users])

  const selectedUser = useMemo(
    () => users.find((user) => user._id === selectedId) || filteredUsers[0] || null,
    [users, filteredUsers, selectedId],
  )

  useEffect(() => {
    if (selectedUser && selectedUser._id !== selectedId) {
      setSelectedId(selectedUser._id)
    }
  }, [selectedId, selectedUser])

  const updateVerificationStatus = async (status) => {
    if (!selectedUser?._id) return
    if (status === "Rejected" && !rejectReason.trim()) {
      setActionMessage("Reject reason is required.")
      return
    }

    setSubmitting(true)
    setActionMessage("")
    try {
      const response = await fetch(`/api/user/${selectedUser._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          verification_status: status,
          additional_details: status === "Rejected" ? rejectReason.trim() : null,
        }),
      })
      const data = await response.json()
      if (!data.success) {
        setActionMessage(data.message || "Unable to update user status.")
        return
      }
      setRejectReason("")
      setActionMessage(`User ${status.toLowerCase()} successfully.`)
      await fetchUsers()
    } catch (error) {
      console.error("Status update failed:", error)
      setActionMessage("Status update failed.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User & Document Approval</h1>
        <p className="text-muted-foreground">
          Review user KYC fields and approve or reject verification requests.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>Total Users</CardDescription>
            <CardTitle>{stats.total}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Pending Verification</CardDescription>
            <CardTitle>{stats.pending}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Verified</CardDescription>
            <CardTitle>{stats.verified}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>Rejected</CardDescription>
            <CardTitle>{stats.rejected}</CardTitle>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="space-y-4">
            <div>
              <CardTitle>All Users</CardTitle>
              <CardDescription>Filter and inspect verification applications.</CardDescription>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                placeholder="Search by name, email, or phone"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="h-8 rounded-lg border border-input bg-transparent px-2.5 text-sm"
              >
                {STATUS_OPTIONS.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
          </CardHeader>
          <CardContent>
            {loading ? (
              <p className="text-sm text-muted-foreground">Loading users...</p>
            ) : (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Contact</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredUsers.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center text-muted-foreground">
                        No users found for this filter.
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredUsers.map((user) => (
                      <TableRow
                        key={user._id}
                        className={user._id === selectedUser?._id ? "bg-muted/40" : ""}
                      >
                        <TableCell>
                          <div className="font-medium">{user.name || "Unnamed User"}</div>
                          <div className="text-xs text-muted-foreground">{user._id}</div>
                        </TableCell>
                        <TableCell>
                          <div className="text-sm">{user.email || "No email"}</div>
                          <div className="text-xs text-muted-foreground">{user.phone || "No phone"}</div>
                        </TableCell>
                        <TableCell>
                          <span
                            className={`inline-flex rounded-full px-2 py-1 text-xs font-medium ${statusClassName(user.verification_status)}`}
                          >
                            {user.verification_status}
                          </span>
                        </TableCell>
                        <TableCell>
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedId(user._id)}
                          >
                            Review
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Review Details</CardTitle>
            <CardDescription>Approve or reject this user verification request.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {!selectedUser ? (
              <p className="text-sm text-muted-foreground">Select a user to review.</p>
            ) : (
              <>
                <div className="space-y-2 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground">Name</p>
                    <p>{selectedUser.name || "-"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Email</p>
                    <p>{selectedUser.email || "-"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p>{selectedUser.phone || "-"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Aadhar Number</p>
                    <p>{selectedUser.aadhar_no || "-"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">PAN Card Number</p>
                    <p>{selectedUser.pan_card_no || "-"}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Driving License Number</p>
                    <p>{selectedUser.driving_license_no || "-"}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-muted-foreground">Reject Reason (required for reject)</p>
                  <Textarea
                    value={rejectReason}
                    onChange={(event) => setRejectReason(event.target.value)}
                    placeholder="Enter rejection reason"
                    rows={4}
                  />
                </div>

                {actionMessage ? (
                  <p className="text-xs text-muted-foreground">{actionMessage}</p>
                ) : null}

                <div className="flex gap-2">
                  <Button
                    className="flex-1"
                    disabled={submitting}
                    onClick={() => updateVerificationStatus("Verified")}
                  >
                    Approve
                  </Button>
                  <Button
                    className="flex-1"
                    variant="destructive"
                    disabled={submitting}
                    onClick={() => updateVerificationStatus("Rejected")}
                  >
                    Reject
                  </Button>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
