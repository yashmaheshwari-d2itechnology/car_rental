"use client"

import { useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardFooter, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Spinner } from "@/components/ui/spinner"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, Mail, User, Car, Phone } from "lucide-react"
import { STEP, LABELS } from "@/utils/uiconstants"
import { toast } from "react-toastify"

export default function Signup() {
  const router = useRouter()

  const [step, setStep] = useState(STEP.DETAILS)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "customer",
  })
  const [otp, setOtp] = useState("")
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
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          role: formData.role,
          mode: "signup",
        }),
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
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: formData.phone,
            otp: value,
            role: formData.role,
            mode: "signup",
          }),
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

  // 🔹 Resend OTP
  const handleResendOTP = async () => {
    setIsLoading(true)

    try {
      await fetch("/api/auth/generateOtp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          phone: formData.phone,
          role: formData.role,
        }),
      })
    } catch (err) {
      console.error(err)
    }

    setIsLoading(false)
  }

  return (
    <Card className="border-0 shadow-none lg:border lg:shadow-sm">
      {/* 🔹 Header */}
      <CardHeader className="space-y-1">
        {step === STEP.OTP && (
          <Button
            variant="ghost"
            size="sm"
            className="-ml-2 mb-2 w-fit"
            onClick={() => setStep(STEP.DETAILS)}
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            {LABELS.BACK}
          </Button>
        )}

        <CardTitle className="text-2xl font-bold">
          {step === STEP.DETAILS
            ? LABELS.SIGNUP_TITLE
            : LABELS.VERIFY_EMAIL}
        </CardTitle>

        <CardDescription>
          {step === STEP.DETAILS
            ? LABELS.SIGNUP_DESC
            : `${LABELS.OTPDESCRIPTION} ${formData.email}`}
        </CardDescription>
      </CardHeader>

      {/* 🔹 Content */}
      <CardContent>
        {step === STEP.DETAILS ? (
          <form onSubmit={generateOtp} className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label>{LABELS.NAME}</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-10"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label>{LABELS.EMAIL}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-10"
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label>{LABELS.PHONE}</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  className="pl-10"
                  type="tel"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            {/* Role */}
            <div className="space-y-3">
              <Label>{LABELS.ROLE}</Label>
              <RadioGroup
                value={formData.role}
                onValueChange={(value) =>
                  setFormData({ ...formData, role: value })
                }
                className="grid gap-3 sm:grid-cols-2"
              >
                <div>
                  <RadioGroupItem value="customer" id="customer" className="peer sr-only" />
                  <Label htmlFor="customer" className="flex cursor-pointer flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <Car className="mb-2 h-6 w-6" />
                    <span>{LABELS.CUSTOMER}</span>
                  </Label>
                </div>

                <div>
                  <RadioGroupItem value="vendor" id="vendor" className="peer sr-only" />
                  <Label htmlFor="vendor" className="flex cursor-pointer flex-col items-center justify-between rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary">
                    <User className="mb-2 h-6 w-6" />
                    <span>{LABELS.VENDOR}</span>
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Button className="w-full" type="submit" disabled={isLoading}>
              {isLoading && <Spinner className="mr-2" />}
              {LABELS.CREATE_ACCOUNT}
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
                onClick={handleResendOTP}
                disabled={isLoading}
              >
                {LABELS.RESEND_OTP}
              </Button>
            </div>
          </div>
        )}
      </CardContent>

      {/* Footer */}
      <CardFooter className="flex flex-col gap-4">
        <div className="relative w-full">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t" />
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">
              {LABELS.ALREADY}
            </span>
          </div>
        </div>
        <Button variant="outline" className="w-full" asChild>
          <Link href="/auth/login">{LABELS.SIGNIN}</Link>
        </Button>
      </CardFooter>
    </Card>
  )
}