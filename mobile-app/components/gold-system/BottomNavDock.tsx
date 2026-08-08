"use client";

import { LayoutDashboard, Coins, Gem, Package, ArrowRightLeft, FileCheck, ShieldAlert } from "lucide-react";

interface BottomNavDockProps {
  activeModule: string;
  setActiveModule: (mod: string) => void;
}

export function BottomNavDock({ activeModule, setActiveModule }: BottomNavDockProps) {
  const tabs = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "pure_gold_pos", label: "Pure Gold POS", icon: Coins },
    { id: "jewelry_pos", label: "Jewelry POS", icon: Gem },
    { id: "inventory", label: "Inventory", icon: Package },
    { id: "trade_in", label: "Trade-In", icon: ArrowRightLeft },
    { id: "shift_close", label: "Shift Close", icon: FileCheck },
    { id: "audit_log", label: "Audit Log", icon: ShieldAlert },
  ];

  return (
    <div className="sticky bottom-0 z-40 px-3 pb-3 pt-2 bg-gradient-to-t from-background via-background/90 to-transparent">
      <nav className="bg-card text-card-foreground rounded-2xl p-2 shadow-lg flex items-center justify-around border border-border">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeModule === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveModule(tab.id)}
              className="flex items-center justify-center p-1.5 transition-colors focus:outline-none"
              aria-label={tab.label}
              title={tab.label}
            >
              <Icon
                className={`w-5 h-5 transition-all ${
                  isActive ? "text-primary stroke-[2.5] scale-110" : "text-muted-foreground stroke-[1.75] hover:text-foreground"
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
