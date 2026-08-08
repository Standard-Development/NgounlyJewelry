"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import { BellRing, CheckCircle, Info, AlertCircle, Sparkles, RefreshCw } from "lucide-react"

export function FeedbackSection() {
  const [toastMsg, setToastMsg] = useState<{ title: string; type: "success" | "info" | "error" } | null>(null)
  const [loadingSkeleton, setLoadingSkeleton] = useState(false)

  const triggerToast = (title: string, type: "success" | "info" | "error") => {
    setToastMsg({ title, type })
    setTimeout(() => setToastMsg(null), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Toast Notification Banner */}
      {toastMsg && (
        <motion.div
          initial={{ opacity: 0, y: -15, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -15 }}
          className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs font-semibold shadow-xl ${
            toastMsg.type === "success"
              ? "bg-primary text-primary-foreground border-primary/40"
              : toastMsg.type === "error"
              ? "bg-destructive text-destructive-foreground border-destructive/40"
              : "bg-secondary text-secondary-foreground border-border"
          }`}
        >
          <div className="flex items-center gap-2.5">
            {toastMsg.type === "success" && <CheckCircle className="w-4 h-4" />}
            {toastMsg.type === "error" && <AlertCircle className="w-4 h-4" />}
            {toastMsg.type === "info" && <Info className="w-4 h-4" />}
            <span>{toastMsg.title}</span>
          </div>
          <Badge variant="outline" className="text-[10px] bg-background/20 border-background/30 text-current">
            Dismiss
          </Badge>
        </motion.div>
      )}

      {/* 1. Live Toasts & Badges */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <BellRing className="w-4 h-4 text-primary" /> Notifications & Badges
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Interactive mobile feedback toasts & state indicators.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            <Button
              size="sm"
              onClick={() => triggerToast("Mobile payment processed!", "success")}
              className="bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 text-xs font-semibold h-9 rounded-xl"
            >
              Success Toast
            </Button>
            <Button
              size="sm"
              onClick={() => triggerToast("Network connection synced", "info")}
              className="bg-secondary text-secondary-foreground border border-border hover:bg-secondary/80 text-xs font-semibold h-9 rounded-xl"
            >
              Info Toast
            </Button>
            <Button
              size="sm"
              onClick={() => triggerToast("Session timeout detected", "error")}
              className="bg-destructive/10 text-destructive border border-destructive/30 hover:bg-destructive/20 text-xs font-semibold h-9 rounded-xl"
            >
              Error Toast
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
            <Badge className="bg-primary text-primary-foreground text-xs">Primary Active</Badge>
            <Badge variant="outline" className="border-primary/40 text-primary bg-primary/10 text-xs">Verified 2FA</Badge>
            <Badge variant="secondary" className="text-xs">Pending Sync</Badge>
            <Badge variant="destructive" className="text-xs">Offline Mode</Badge>
          </div>
        </CardContent>
      </Card>

      {/* 2. Skeleton Loader & Accordion */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> Skeletons & Accordion FAQ
            </CardTitle>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setLoadingSkeleton(true)
                setTimeout(() => setLoadingSkeleton(false), 1500)
              }}
              className="h-7 text-[11px] border-border bg-secondary text-secondary-foreground"
            >
              <RefreshCw className={`w-3 h-3 mr-1 ${loadingSkeleton ? "animate-spin" : ""}`} /> Toggle Skeleton
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {loadingSkeleton ? (
            <div className="space-y-3 animate-pulse">
              <div className="h-10 bg-muted rounded-xl" />
              <div className="h-10 bg-muted rounded-xl" />
            </div>
          ) : (
            <Accordion className="w-full text-xs">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-xs font-semibold text-foreground hover:no-underline">
                  Is PulseMobile responsive on desktop?
                </AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground">
                  Yes! You can toggle between realistic Device Frame (iPhone/Pixel) view and fluid wide-screen layout using the top-bar header button.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-xs font-semibold text-foreground hover:no-underline">
                  Are components built with Tailwind CSS v4 & preset b4hsK5y40?
                </AccordionTrigger>
                <AccordionContent className="text-xs text-muted-foreground">
                  All components strictly adhere to preset b4hsK5y40 design tokens, OKLCH crimson primary theme, Base UI primitives, and tw-animate-css.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
