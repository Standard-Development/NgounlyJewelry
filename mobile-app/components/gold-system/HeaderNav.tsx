"use client";

import { useTheme } from "next-themes";
import { UserRole } from "@/lib/types";
import { formatUsd, formatKhr } from "@/lib/gold-calculations";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  LayoutDashboard,
  Coins,
  Gem,
  Package,
  ArrowRightLeft,
  FileCheck,
  ShieldAlert,
  Sun,
  Moon,
  UserCheck,
} from "lucide-react";

interface HeaderNavProps {
  activeModule: string;
  setActiveModule: (mod: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  sellRateUsd: number;
  buyRateUsd: number;
  usdToKhrRate: number;
}

export function HeaderNav({
  activeModule,
  setActiveModule,
  userRole,
  setUserRole,
  sellRateUsd,
  buyRateUsd,
  usdToKhrRate,
}: HeaderNavProps) {
  const { resolvedTheme, setTheme } = useTheme();

  const navTabs = [
    { id: "dashboard", label: "ផ្ទាំងគ្រប់គ្រង", icon: LayoutDashboard },
    { id: "pure_gold_pos", label: "POS មាសសុទ្ធ", icon: Coins },
    { id: "jewelry_pos", label: "POS គ្រឿងអលង្ការ", icon: Gem },
    { id: "inventory", label: "ស្តុក & ថាស", icon: Package },
    { id: "trade_in", label: "ដូរម៉ូត/ទិញចូល", icon: ArrowRightLeft },
    { id: "shift_close", label: "បិទបញ្ជីវេន", icon: FileCheck },
    { id: "audit_log", label: "សន្តិសុខ", icon: ShieldAlert },
  ];

  return (
    <header className="sticky top-0 z-40 bg-card/95 border-b border-border px-3 py-2 text-card-foreground backdrop-blur-md">
      {/* Top Bar: Clean Shop Title Left & Controls Right */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <h1 className="text-lg font-black text-foreground tracking-tight">
            ហាងមាសពេជ្រ ងួនលី
          </h1>
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setUserRole(userRole === "admin" ? "cashier" : "admin")}
            className="h-8 text-xs font-semibold px-2 border border-border"
          >
            <UserCheck className="w-3.5 h-3.5 mr-1 text-primary" />
            {userRole === "admin" ? "ម្ចាស់ហាង" : "បុគ្គលិក"}
          </Button>

          <Button
            size="sm"
            variant="ghost"
            className="h-8 w-8 p-0 text-foreground hover:bg-muted rounded-xl"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
            title="Toggle Theme"
          >
            {resolvedTheme === "dark" ? (
              <Sun className="w-4 h-4 text-primary" />
            ) : (
              <Moon className="w-4 h-4 text-primary" />
            )}
          </Button>
        </div>
      </div>

      {/* Clean Horizontal Sub-Navigation Tab Bar */}
      <nav className="no-scrollbar overflow-x-auto flex items-center gap-1 pt-1 border-t border-border">
        {navTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeModule === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveModule(tab.id)}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap flex items-center gap-1.5 transition-colors ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
