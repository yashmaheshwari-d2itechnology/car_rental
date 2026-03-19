"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function VendorLayout({ children }) {

  const pathname = usePathname()
  // temporary router for logout, will replace with proper auth handling later
  const router = useRouter()

  const handleLogout = async () => {
    try {
      const res = await fetch("/api/auth/logout", { method: "POST" })
      if (res.ok) {
        router.push("/auth/login")
      } else {
        alert("Logout failed")
      }
    } catch (err) {
      console.error(err)
      alert("Logout error")
    }
  }
  //temporary
  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-gray-100 w-full">
        <Sidebar className="bg-gradient-to-b from-cyan-900 via-cyan-800 to-cyan-700 text-white">
          <SidebarHeader className="rounded-b-lg bg-cyan-950 px-5 py-5 flex items-center justify-center">
            <Image
              src="/drivenow.svg"
              alt="DriveNow Logo"
              width={44}
              height={44}
              className="h-12 w-auto object-contain"
            />
          </SidebarHeader>

          <SidebarContent className="px-3 py-5">
            <SidebarMenu className="space-y-1">
              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/vendor/dashboard"}>
                  <Link href="/vendor/dashboard">Dashboard</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/vendor/vehicles"}>
                  <Link href="/vendor/vehicles">Vehicles</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/vendor/bookings"}>
                  <Link href="/vendor/bookings">Bookings</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/vendor/earnings"}>
                  <Link href="/vendor/earnings">Earnings</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>

              <SidebarMenuItem>
                <SidebarMenuButton asChild isActive={pathname === "/vendor/documents"}>
                  <Link href="/vendor/documents">Documents</Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarContent>

          <SidebarFooter className="px-5 py-4">
            {/* temporary logout button */}
            <button
              onClick={handleLogout}
              className="w-full mt-2 px-3 py-2 bg-red-600 hover:bg-red-700 text-white rounded text-sm"
            >
              Logout
            </button>
            {/* temporary logout button */}
          </SidebarFooter>
        </Sidebar>

        <SidebarInset>
          <header className="bg-white shadow flex items-center justify-between px-6 py-4">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold">Vendor</h1>
            <div className="flex items-center gap-3" />
          </header>

          <main className="p-6">{children}</main>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}
