"use client"

import { useTheme } from "next-themes"
import { Sun, Moon, Search, SlidersHorizontal } from "lucide-react"
import { Button } from "@/components/ui/button"

interface MobileHeaderProps {
  activeCategory: string
  setActiveCategory: (cat: string) => void
  deviceMode: "mobile" | "desktop"
  setDeviceMode: (mode: "mobile" | "desktop") => void
}

export function MobileHeader({ activeCategory, setActiveCategory, deviceMode, setDeviceMode }: MobileHeaderProps) {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <header className="sticky top-0 z-40 bg-card/95 border-b border-border px-4 py-3 text-card-foreground backdrop-blur-md">
      {/* Top Bar: Shop Name (Bigger Font) & Night Dark Mode Toggle Only */}
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-black text-foreground tracking-tight">
          NgounlyJewelry
        </h1>

        <Button
          size="sm"
          variant="ghost"
          className="h-9 w-9 p-0 text-foreground hover:bg-muted rounded-xl"
          onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          title="Toggle Night / Dark Mode"
        >
          {resolvedTheme === "dark" ? (
            <Sun className="w-5 h-5 text-primary" />
          ) : (
            <Moon className="w-5 h-5 text-primary" />
          )}
        </Button>
      </div>

      {/* Search Input */}
      <div className="flex items-center gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary" />
          <input
            type="text"
            placeholder="Search NgounlyJewelry rates, orders..."
            className="w-full bg-background border border-input rounded-xl pl-9 pr-4 py-2 text-xs text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
          />
        </div>
        <Button size="icon" variant="outline" className="h-9 w-9 rounded-xl border-border bg-secondary text-secondary-foreground">
          <SlidersHorizontal className="w-4 h-4" />
        </Button>
      </div>
    </header>
  )
}
