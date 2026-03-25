"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardFooter, CardTitle } from "@/components/ui/card"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { ArrowLeft, Mail, Phone } from "lucide-react"
import { STEP, LABELS } from "@/utils/uiconstants"
import { toast } from "react-toastify"

export default function Login() {
  const router = useRouter()

  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [otp, setOtp] = useState("")
  const [step, setStep] = useState(STEP.EMAIL)
  const [isLoading, setIsLoading] = useState(false)

  const getRedirectPathByRole = (role) => {
    if (role === "admin") return "/admin/dashboard"
    if (role === "vendor") return "/vendor/dashboard"
    return "/customer/dashboard"
  }

  const generateOtp = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const res = await fetch("/api/auth/generateOtp", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, mode: "login" }),
      })

      const data = await res.json()

      if (data.success) {
        setStep(STEP.OTP)
      } else {
        toast.error(data.message)
      }
    } catch (err) {
      console.error(err)
    }

    setIsLoading(false)
  }

  const handleVerifyOTP = async (value) => {
    setOtp(value)

    if (value.length === 6) {
      setIsLoading(true)

      try {
        const res = await fetch("/api/auth/verifyOtp", {
          method: "POST",
          credentials: "include",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, phone, otp: value }),
        })

        const data = await res.json()

        if (data.success) {
          router.push(getRedirectPathByRole(data.role))
        } else {
          toast.error(data.message)
        }
      } catch (err) {
        console.error(err)
      }

      setIsLoading(false)
    }
  }

  const handleResendOTP = async () => {
    setIsLoading(true)

    try {
      await fetch("/api/auth/generateOtp", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone, mode: "login" }),
      })
    } catch (err) {
      console.error(err)
    }

    setIsLoading(false)
  }

  return (
    <Card className="border-0 shadow-none lg:border lg:shadow-sm">
      <CardHeader className="space-y-1">
        {step === STEP.OTP && (
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 mb-2 w-fit"
            onClick={() => setStep(STEP.EMAIL)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {LABELS.BACK}
          </Button>
        )}

        <CardTitle className="text-2xl font-bold">
          {step === STEP.EMAIL
            ? LABELS.EMAILTITLE
            : LABELS.ENTER_OTP}
        </CardTitle>

        <CardDescription>
          {step === STEP.EMAIL
            ? LABELS.EMAILDESCRIPTION
            : `${LABELS.OTPDESCRIPTION} ${email || phone}`}
        </CardDescription>
      </CardHeader>

      <CardContent>
        {step === STEP.EMAIL ? (
          <form onSubmit={generateOtp} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{LABELS.EMAIL}</Label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  className="pl-10"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>

              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />

                <Input
                  id="phone"
                  type="tel"
                  placeholder="Enter your phone number"
                  className="pl-10"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <Button
              className="w-full"
              type="submit"
              disabled={isLoading || (!email && !phone)}
            >
              {isLoading && <Spinner className="mr-2" />}
              {LABELS.CONTINUE}
            </Button>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="flex justify-center">
              <InputOTP
                maxLength={6}
                value={otp}
                onChange={handleVerifyOTP}
                disabled={isLoading}
              >
                <InputOTPGroup>
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>

            {isLoading && (
              <div className="flex justify-center">
                <Spinner className="h-6 w-6" />
              </div>
            )}

            <div className="text-center">
              <Button
                variant="link"
                className="text-sm"
                onClick={handleResendOTP}
                disabled={isLoading}
              >
                {LABELS.RESEND_OTP}
              </Button>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="flex flex-col gap-4">
        <div className="relative w-full">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>

          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              {LABELS.NEW_USER}
            </span>
          </div>
        </div>

        <Button variant="outline" className="w-full" asChild>
          <Link href="/auth/signup">
            {LABELS.CREATE_ACCOUNT}
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}