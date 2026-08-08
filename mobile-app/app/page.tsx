"use client";

import { useState } from "react";
import { UserRole, InventoryItem, InvoiceRecord, AuditLogEntry, ShiftClosureRecord } from "@/lib/types";
import {
  INITIAL_MARKET_RATES,
  INITIAL_INVENTORY_ITEMS,
  INITIAL_AUDIT_LOGS,
  INITIAL_SHIFT_RECORD,
} from "@/lib/sample-data";

import { HeaderNav } from "@/components/gold-system/HeaderNav";
import { BottomNavDock } from "@/components/gold-system/BottomNavDock";
import { DashboardModule } from "@/components/gold-system/DashboardModule";
import { PureGoldPOSModule } from "@/components/gold-system/PureGoldPOSModule";
import { JewelryPOSModule } from "@/components/gold-system/JewelryPOSModule";
import { InventoryShowcaseModule } from "@/components/gold-system/InventoryShowcaseModule";
import { TradeInModule } from "@/components/gold-system/TradeInModule";
import { ShiftClosureModule } from "@/components/gold-system/ShiftClosureModule";
import { AuditLogModule } from "@/components/gold-system/AuditLogModule";

import { Monitor, Smartphone } from "lucide-react";

export default function GoldShopMainPage() {
  const [deviceMode, setDeviceMode] = useState<"desktop" | "mobile">("desktop");
  const [activeModule, setActiveModule] = useState<string>("dashboard");
  const [userRole, setUserRole] = useState<UserRole>("admin");

  // Market Rates State
  const [sellRateUsd, setSellRateUsd] = useState<number>(INITIAL_MARKET_RATES.sellRatePerDamlungUsd);
  const [buyRateUsd, setBuyRateUsd] = useState<number>(INITIAL_MARKET_RATES.buyRatePerDamlungUsd);
  const [usdToKhrRate] = useState<number>(INITIAL_MARKET_RATES.usdToKhrRate);

  // Application Data States
  const [inventory, setInventory] = useState<InventoryItem[]>(INITIAL_INVENTORY_ITEMS);
  const [auditLogs, setAuditLogs] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOGS);
  const [shiftRecord, setShiftRecord] = useState<ShiftClosureRecord>(INITIAL_SHIFT_RECORD);

  // Handle completed sale event across the application
  const handleCompleteSale = (invoice: InvoiceRecord) => {
    // 1. If discount was applied, log to security audit trail
    if (invoice.discountUsd > 0) {
      const newAudit: AuditLogEntry = {
        id: `LOG-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString("km-KH"),
        actorName: invoice.cashierName,
        role: invoice.cashierRole,
        actionType: "PRICE_OVERRIDE",
        detailsKhmer: `បញ្ចុះតម្លៃវិក្កយបត្រ ${invoice.invoiceNumber} ចំនួន $${invoice.discountUsd} (ហេតុផល: ${invoice.overrideReason || "VIP Discount"})`,
        impactUsd: invoice.discountUsd,
      };
      setAuditLogs([newAudit, ...auditLogs]);
    }

    // 2. Update shift totals
    setShiftRecord((prev) => ({
      ...prev,
      expectedUsdCash: prev.expectedUsdCash + invoice.totalPaidUsd,
      totalGoldSoldGrams:
        prev.totalGoldSoldGrams +
        (invoice.pureGoldItems[0]?.totalGrams || 0) +
        invoice.jewelryItems.reduce((acc, item) => acc + item.grossWeightGrams, 0),
    }));
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col justify-between selection:bg-primary selection:text-primary-foreground">
      {/* Top Device Simulator Control Bar */}
      <div className="bg-card border-b border-border px-4 py-2 flex items-center justify-between text-xs text-card-foreground">
        <div className="flex items-center gap-2">
          <span className="font-bold text-foreground tracking-tight">
            ហាងមាស លីវលី (NgounlyJewelry POS System)
          </span>
          <span className="hidden sm:inline text-muted-foreground">• Mobile-First POS Architecture</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="bg-muted p-1 rounded-xl border border-border flex items-center gap-1">
            <button
              onClick={() => setDeviceMode("desktop")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                deviceMode === "desktop"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Monitor className="w-3.5 h-3.5" /> Web View
            </button>
            <button
              onClick={() => setDeviceMode("mobile")}
              className={`px-3 py-1 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition ${
                deviceMode === "mobile"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" /> Phone Simulator
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <main className="flex-1 flex items-start justify-center p-0 sm:py-6">
        <div
          className={`w-full transition-all duration-300 flex flex-col justify-between ${
            deviceMode === "mobile"
              ? "max-w-[430px] mx-auto bg-background rounded-[44px] border-[10px] border-card shadow-2xl relative overflow-hidden ring-1 ring-border my-4 min-h-[840px]"
              : "max-w-6xl mx-auto px-4 sm:px-6 min-h-screen"
          }`}
        >
          <div>
            {/* Header Nav */}
            <HeaderNav
              activeModule={activeModule}
              setActiveModule={setActiveModule}
              userRole={userRole}
              setUserRole={setUserRole}
              sellRateUsd={sellRateUsd}
              buyRateUsd={buyRateUsd}
              usdToKhrRate={usdToKhrRate}
            />

            {/* Active Module Content */}
            <div className="p-3">
              {activeModule === "dashboard" && (
                <DashboardModule
                  userRole={userRole}
                  sellRateUsd={sellRateUsd}
                  setSellRateUsd={setSellRateUsd}
                  buyRateUsd={buyRateUsd}
                  setBuyRateUsd={setBuyRateUsd}
                  usdToKhrRate={usdToKhrRate}
                  setActiveModule={setActiveModule}
                  deviceMode={deviceMode}
                />
              )}

              {activeModule === "pure_gold_pos" && (
                <PureGoldPOSModule
                  userRole={userRole}
                  defaultSpotRate={sellRateUsd}
                  usdToKhrRate={usdToKhrRate}
                  onCompleteSale={handleCompleteSale}
                  deviceMode={deviceMode}
                />
              )}

              {activeModule === "jewelry_pos" && (
                <JewelryPOSModule
                  userRole={userRole}
                  inventory={inventory}
                  usdToKhrRate={usdToKhrRate}
                  onCompleteSale={handleCompleteSale}
                  deviceMode={deviceMode}
                />
              )}

              {activeModule === "inventory" && (
                <InventoryShowcaseModule
                  userRole={userRole}
                  inventory={inventory}
                  setInventory={setInventory}
                  deviceMode={deviceMode}
                />
              )}

              {activeModule === "trade_in" && (
                <TradeInModule
                  userRole={userRole}
                  buyRateUsd={buyRateUsd}
                  usdToKhrRate={usdToKhrRate}
                  deviceMode={deviceMode}
                />
              )}

              {activeModule === "shift_close" && (
                <ShiftClosureModule
                  userRole={userRole}
                  shiftRecord={shiftRecord}
                  setShiftRecord={setShiftRecord}
                  usdToKhrRate={usdToKhrRate}
                />
              )}

              {activeModule === "audit_log" && (
                <AuditLogModule userRole={userRole} auditLogs={auditLogs} />
              )}
            </div>
          </div>

          {/* Icon-Only Bottom Dock in Phone Mode */}
          {deviceMode === "mobile" && (
            <BottomNavDock activeModule={activeModule} setActiveModule={setActiveModule} />
          )}
        </div>
      </main>
    </div>
  );
}
