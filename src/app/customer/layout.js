import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { DashboardSidebar } from "@/components/Sidebar"
export default function CustomerLayout({ children }) {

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