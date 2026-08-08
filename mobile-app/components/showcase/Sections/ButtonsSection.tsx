"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Sparkles, CheckCircle2, Loader2, Heart, Share2, Bookmark, Download, Zap, Bell, Shield } from "lucide-react"

export function ButtonsSection() {
  const [btnState, setBtnState] = useState<"idle" | "loading" | "success">("idle")
  const [liked, setLiked] = useState(false)
  const [bookmarked, setBookmarked] = useState(false)
  const [hapticToggle, setHapticToggle] = useState(true)
  const [pushToggle, setPushToggle] = useState(false)
  const [segmentedTab, setSegmentedTab] = useState("daily")

  const handleAction = () => {
    setBtnState("loading")
    setTimeout(() => {
      setBtnState("success")
      setTimeout(() => setBtnState("idle"), 2000)
    }, 1200)
  }

  return (
    <div className="space-y-6">
      {/* 1. Action & State Buttons using Preset b4hsK5y40 tokens */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" /> Action & State Buttons
            </CardTitle>
            <Badge variant="secondary" className="text-[10px]">
              Preset Design
            </Badge>
          </div>
          <CardDescription className="text-xs text-muted-foreground">
            Built strictly with preset b4hsK5y40 design tokens & primitives.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {/* Primary Action Button */}
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                onClick={handleAction}
                disabled={btnState === "loading"}
                className="w-full h-11 text-xs font-semibold rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 shadow-md"
              >
                {btnState === "idle" && (
                  <span className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4" /> Trigger Action
                  </span>
                )}
                {btnState === "loading" && (
                  <span className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" /> Processing...
                  </span>
                )}
                {btnState === "success" && (
                  <span className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary-foreground" /> Completed!
                  </span>
                )}
              </Button>
            </motion.div>

            {/* Secondary Button */}
            <motion.div whileTap={{ scale: 0.97 }}>
              <Button
                variant="outline"
                className="w-full h-11 text-xs font-semibold rounded-xl border-border bg-secondary text-secondary-foreground hover:bg-secondary/80"
              >
                <Download className="w-4 h-4 mr-2 text-primary" /> Download Asset
              </Button>
            </motion.div>
          </div>

          {/* Micro Reaction Pills */}
          <div className="pt-2 border-t border-border flex items-center justify-between">
            <span className="text-xs font-medium text-foreground">Quick Action Pills</span>
            <div className="flex items-center gap-2">
              <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={() => setLiked(!liked)}
                className={`p-2.5 rounded-full transition-all border ${
                  liked
                    ? "bg-destructive/15 text-destructive border-destructive/40"
                    : "bg-muted text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                <Heart className={`w-4 h-4 ${liked ? "fill-destructive text-destructive" : ""}`} />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.8 }}
                onClick={() => setBookmarked(!bookmarked)}
                className={`p-2.5 rounded-full transition-all border ${
                  bookmarked
                    ? "bg-primary/15 text-primary border-primary/40"
                    : "bg-muted text-muted-foreground border-border hover:text-foreground"
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? "fill-primary text-primary" : ""}`} />
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.8 }}
                className="p-2.5 rounded-full bg-muted text-muted-foreground border border-border hover:text-foreground"
              >
                <Share2 className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2. Segmented Controllers & Switches */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground">Segmented Control & Switches</CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Touch view selector & Base UI toggle switches.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Segmented Tab */}
          <div className="bg-muted p-1 rounded-2xl border border-border flex relative">
            {["daily", "weekly", "monthly"].map((tab) => {
              const isActive = segmentedTab === tab
              return (
                <button
                  key={tab}
                  onClick={() => setSegmentedTab(tab)}
                  className="flex-1 relative py-2 text-xs font-semibold capitalize text-center rounded-xl transition-colors z-10"
                >
                  {isActive && (
                    <motion.div
                      layoutId="segmentedBg"
                      className="absolute inset-0 bg-primary rounded-xl shadow-sm"
                      transition={{ type: "spring", stiffness: 500, damping: 35 }}
                    />
                  )}
                  <span className={isActive ? "text-primary-foreground relative z-10 font-bold" : "text-muted-foreground relative z-10"}>
                    {tab}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Toggle Switches */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between p-3 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">Push Notifications</p>
                  <p className="text-[10px] text-muted-foreground">Instant app status alerts</p>
                </div>
              </div>
              <Switch checked={pushToggle} onCheckedChange={setPushToggle} />
            </div>

            <div className="flex items-center justify-between p-3 rounded-xl bg-background border border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-medium text-foreground">Biometric Haptics</p>
                  <p className="text-[10px] text-muted-foreground">TouchID / FaceID vibration</p>
                </div>
              </div>
              <Switch checked={hapticToggle} onCheckedChange={setHapticToggle} />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
