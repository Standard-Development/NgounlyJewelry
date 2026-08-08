"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, X, Lock, CheckCircle, Volume2, Sun, KeyRound } from "lucide-react"

export function InputsSection() {
  const [searchValue, setSearchValue] = useState("Preset b4hsK5y40")
  const [otp, setOtp] = useState(["4", "8", "1", "9"])
  const [sliderVal, setSliderVal] = useState<number[]>([65])
  const [brightVal, setBrightVal] = useState<number[]>([80])
  const [selectedPlan, setSelectedPlan] = useState("pro")

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) return
    const newOtp = [...otp]
    newOtp[index] = val
    setOtp(newOtp)
  }

  return (
    <div className="space-y-6">
      {/* 1. Mobile Text & Search Inputs */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <Search className="w-4 h-4 text-primary" /> Floating & Search Inputs
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Touch-friendly inputs with instant clear, icons & validation badges.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Mobile Clearable Search Input */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">Live Clearable Search Bar</label>
            <div className="relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
              <Input
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-10 pr-9 h-11 bg-background border-input text-xs text-foreground focus-visible:ring-ring"
                placeholder="Search components..."
              />
              {searchValue && (
                <button
                  onClick={() => setSearchValue("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground p-1"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Secure Input with Check */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">Validated Input Field</label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                defaultValue="user_alex@preset.io"
                className="pl-10 pr-9 h-11 bg-background border-primary/50 text-xs text-foreground"
              />
              <CheckCircle className="absolute right-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
            </div>
          </div>

          {/* Custom Select */}
          <div className="space-y-1.5">
            <label className="text-xs font-medium text-foreground">Preset Tier Select</label>
            <Select
              value={selectedPlan}
              onValueChange={(val: any) => {
                if (typeof val === "string") setSelectedPlan(val)
              }}
            >
              <SelectTrigger className="h-11 bg-background border-input text-xs text-foreground">
                <SelectValue placeholder="Select Plan" />
              </SelectTrigger>
              <SelectContent className="bg-popover text-popover-foreground border-border text-xs">
                <SelectItem value="starter">Starter tier - $0/mo</SelectItem>
                <SelectItem value="pro">Pro Mobile tier - $19/mo</SelectItem>
                <SelectItem value="enterprise">Enterprise tier - Custom</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* 2. Security PIN & Range Sliders */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-primary" /> OTP Verification & Sliders
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Interactive security PIN boxes & touch sliders.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-5">
          {/* OTP PIN Input boxes */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-foreground">2FA Security Code</span>
              <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/30">
                Verified
              </Badge>
            </div>
            <div className="flex justify-between gap-2 max-w-xs mx-auto">
              {otp.map((digit, idx) => (
                <input
                  key={idx}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(idx, e.target.value)}
                  className="w-12 h-12 text-center text-base font-bold bg-background border border-primary/40 rounded-xl text-primary focus:outline-none focus:ring-2 focus:ring-ring shadow-sm"
                />
              ))}
            </div>
          </div>

          {/* Interactive Range Sliders */}
          <div className="space-y-4 pt-2 border-t border-border">
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-foreground">
                <span className="flex items-center gap-1.5 font-medium">
                  <Volume2 className="w-3.5 h-3.5 text-primary" /> System Audio Volume
                </span>
                <span className="font-bold text-primary">{sliderVal[0]}%</span>
              </div>
              <Slider
                value={sliderVal}
                onValueChange={(val: any) => {
                  if (Array.isArray(val)) setSliderVal(val)
                  else if (typeof val === "number") setSliderVal([val])
                }}
                max={100}
                step={1}
                className="py-1"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs text-foreground">
                <span className="flex items-center gap-1.5 font-medium">
                  <Sun className="w-3.5 h-3.5 text-primary" /> Display Brightness
                </span>
                <span className="font-bold text-primary">{brightVal[0]}%</span>
              </div>
              <Slider
                value={brightVal}
                onValueChange={(val: any) => {
                  if (Array.isArray(val)) setBrightVal(val)
                  else if (typeof val === "number") setBrightVal([val])
                }}
                max={100}
                step={1}
                className="py-1"
              />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
