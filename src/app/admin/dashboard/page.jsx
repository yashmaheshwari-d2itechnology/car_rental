import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">Reports and analytics module will be added here.</p>
      </div>

      <Card className="border-dashed">
        <CardHeader>
          <CardTitle>Dashboard Coming Soon</CardTitle>
          <CardDescription>
            We will add report cards, booking trends, and analytics charts in this module.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">
            For now, use User Approvals from the sidebar to review and approve documents.
          </p>
        </CardContent>
      </Card>
    </div>
  )
}
