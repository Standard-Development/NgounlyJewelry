"use client"

import { LayoutDashboard, TrendingUp, Scale, Gem } from "lucide-react"

interface MobileBottomDockProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

export function MobileBottomDock({ activeTab, setActiveTab }: MobileBottomDockProps) {
  const tabs = [
    { id: "backend", label: "Dashboard", icon: LayoutDashboard },
    { id: "rates", label: "Rates Widget", icon: TrendingUp },
    { id: "buyback", label: "Scrap POS", icon: Scale },
    { id: "gold", label: "Jewelry Items", icon: Gem },
  ]

  return (
    <div className="sticky bottom-0 z-40 px-4 pb-4 pt-2 bg-gradient-to-t from-background via-background/90 to-transparent">
      <nav className="bg-card text-card-foreground rounded-3xl p-3 shadow-xl flex items-center justify-around relative border border-border">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className="flex items-center justify-center p-2 transition-colors focus:outline-none"
              aria-label={tab.label}
              title={tab.label}
            >
              <Icon
                className={`w-6 h-6 transition-all ${
                  isActive ? "text-primary stroke-[2.5] scale-110" : "text-muted-foreground stroke-[1.75] hover:text-foreground"
                }`}
              />
            </button>
          )
        })}
      </nav>
    </div>
  )
}
