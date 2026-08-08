"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { PhoneCall, ShieldCheck, Sparkles, X } from "lucide-react"

export function DynamicIsland() {
  const [mode, setMode] = useState<"compact" | "call" | "music" | "pay">("compact")

  return (
    <div className="relative z-50 flex justify-center py-2">
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className="bg-foreground text-background rounded-full shadow-2xl px-4 py-2 flex items-center justify-between cursor-pointer select-none overflow-hidden"
        style={{
          width: mode === "compact" ? "180px" : mode === "call" ? "320px" : mode === "music" ? "300px" : "280px",
          height: mode === "compact" ? "36px" : "64px",
          borderRadius: mode === "compact" ? "20px" : "32px",
        }}
        onClick={() => {
          if (mode === "compact") setMode("music")
          else if (mode === "music") setMode("call")
          else if (mode === "call") setMode("pay")
          else setMode("compact")
        }}
      >
        <AnimatePresence mode="wait">
          {mode === "compact" && (
            <motion.div
              key="compact"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex items-center justify-between w-full text-xs font-medium"
            >
              <div className="flex items-center gap-1.5 text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                <span className="text-[11px] tracking-wide text-background font-semibold">Dynamic Island</span>
              </div>
              <div className="w-3.5 h-3.5 rounded-full border-2 border-primary flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              </div>
            </motion.div>
          )}

          {mode === "music" && (
            <motion.div
              key="music"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex items-center justify-between w-full px-1 text-background"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-primary text-primary-foreground flex items-center justify-center shadow-md">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold leading-tight">Crimson Horizon</p>
                  <p className="text-[10px] opacity-80">Preset Stream</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-end gap-0.5 h-4">
                  <span className="w-0.5 bg-primary h-full animate-bounce" />
                  <span className="w-0.5 bg-primary h-2/3 animate-bounce delay-100" />
                  <span className="w-0.5 bg-primary h-4/5 animate-bounce delay-200" />
                </div>
              </div>
            </motion.div>
          )}

          {mode === "call" && (
            <motion.div
              key="call"
              initial={{ opacity: 0, y: -5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 5 }}
              className="flex items-center justify-between w-full px-2 text-background"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center animate-pulse">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-bold">Incoming Call</p>
                  <p className="text-[10px] opacity-80">Sarah Jenkins</p>
                </div>
              </div>
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  setMode("compact")
                }}
                className="w-8 h-8 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center text-xs font-bold"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}

          {mode === "pay" && (
            <motion.div
              key="pay"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex items-center justify-between w-full px-2 text-background"
            >
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-primary" />
                <div>
                  <p className="text-xs font-bold">Apple Pay Approved</p>
                  <p className="text-[10px] opacity-80">$42.00 • Preset Store</p>
                </div>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/20 text-primary border border-primary/30">
                Done
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  )
}
