"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/sidebar"
export default function CustomerLayout({ children }) {

  const pathname = usePathname()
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

  return (
    <SidebarProvider>
      <DashboardSidebar />
        <SidebarInset>
            <SidebarTrigger />
          <main className="flex-1 p-4 md:p-6">{children}</main>
        </SidebarInset>
    </SidebarProvider>
  )
}