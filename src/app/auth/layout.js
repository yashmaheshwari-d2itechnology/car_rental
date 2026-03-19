import Link from "next/link"
import { Car } from "lucide-react"
import { AUTH_LAYOUT } from "@/utils/uiconstants"

export default function AuthLayout({ children }) {
  return (
    <div className="flex min-h-screen">
      
      <div className="hidden w-1/2 flex-col justify-between bg-primary p-10 text-primary-foreground lg:flex">
        
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground">
            <Car className="h-6 w-6 text-primary" />
          </div>
          <span className="text-2xl font-bold">
            {AUTH_LAYOUT.APP_NAME}
          </span>
        </Link>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold leading-tight text-balance">
            {AUTH_LAYOUT.HEADING}
          </h1>

          <p className="max-w-md text-lg opacity-90 text-pretty">
            {AUTH_LAYOUT.SUBTEXT}
          </p>
        </div>

        <p className="text-sm opacity-70">
          © {new Date().getFullYear()} {AUTH_LAYOUT.APP_NAME}. {AUTH_LAYOUT.RIGHTS}
        </p>
      </div>

      <div className="flex w-full flex-col items-center justify-center p-8 lg:w-1/2">
        
        <div className="lg:hidden mb-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Car className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-2xl font-bold">
              {AUTH_LAYOUT.APP_NAME}
            </span>
          </Link>
        </div>

        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
  )
}