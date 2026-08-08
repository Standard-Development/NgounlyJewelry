"use client";

import { useState } from "react";
import { UserRole } from "@/lib/types";
import { formatUsd, formatKhr } from "@/lib/gold-calculations";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Printer } from "lucide-react";

interface TradeInModuleProps {
  userRole: UserRole;
  buyRateUsd: number;
  usdToKhrRate: number;
  deviceMode?: "desktop" | "mobile";
}

export function TradeInModule({
  userRole,
  buyRateUsd,
  usdToKhrRate,
  deviceMode = "desktop",
}: TradeInModuleProps) {
  const [descriptionKhmer, setDescriptionKhmer] = useState("ខ្សែកមាសចាស់ 98%");
  const [weightGrams, setWeightGrams] = useState(15.0); // 4 Chi
  const [testingDeductionPercent, setTestingDeductionPercent] = useState(5.0); // ទឹកសៅ 5%
  const [manualBuyRate, setManualBuyRate] = useState(buyRateUsd);

  // Calculation
  const weightInChi = weightGrams / 3.75;
  const rawGoldValueUsd = (weightInChi / 10) * manualBuyRate * 0.98;
  const deductionUsd = rawGoldValueUsd * (testingDeductionPercent / 100);
  const netPayoutUsd = Math.max(0, rawGoldValueUsd - deductionUsd);

  const containerLayoutClass =
    deviceMode === "mobile"
      ? "flex flex-col space-y-4"
      : "grid grid-cols-1 lg:grid-cols-12 gap-4";

  return (
    <div className="space-y-4 pb-12">
      {/* Mobile Top Header with Inline Editable Buy Rate */}
      <Card className="bg-card border-border shadow-sm p-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-foreground">ទិញមាសចាស់ចូល & ដូរម៉ូត</h2>
        </div>

        <div className="flex items-center gap-1 bg-muted/60 border border-border px-2.5 py-1 rounded-xl">
          <span className="text-xs font-bold text-foreground">$</span>
          <Input
            type="number"
            value={manualBuyRate}
            onChange={(e) => setManualBuyRate(parseFloat(e.target.value) || 0)}
            className="h-6 w-20 text-xs font-black text-center border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="text-[11px] font-bold text-muted-foreground">/ដំឡឹង</span>
        </div>
      </Card>

      <div className={containerLayoutClass}>
        {/* Input Card */}
        <Card className="lg:col-span-7 bg-card border-border shadow-sm p-3.5 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="text-xs font-bold text-foreground">
              ព័ត៌មានមាសទិញចូល
            </span>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-foreground block">បរិយាយទំនិញមាសចាស់</label>
            <Input
              value={descriptionKhmer}
              onChange={(e) => setDescriptionKhmer(e.target.value)}
              className="h-8 text-xs font-medium"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-foreground block text-center">ទម្ងន់សរុប (g)</label>
              <Input
                type="number"
                value={weightGrams}
                onChange={(e) => setWeightGrams(parseFloat(e.target.value) || 0)}
                className="h-8 text-xs font-bold text-center"
              />
              <span className="text-[9px] text-muted-foreground block text-center">ស្មើនឹង {weightInChi.toFixed(2)} ជី</span>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-foreground block text-center">កាត់ទឹកសៅ (%)</label>
              <Input
                type="number"
                value={testingDeductionPercent}
                onChange={(e) => setTestingDeductionPercent(parseFloat(e.target.value) || 0)}
                className="h-8 text-xs font-bold text-center"
              />
              <span className="text-[9px] text-muted-foreground block text-center">កាត់ {testingDeductionPercent}%</span>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[11px] font-bold text-foreground block text-center">តម្លៃមាសទិញចូល ($/ដំឡឹង)</label>
            <Input
              type="number"
              value={manualBuyRate}
              onChange={(e) => setManualBuyRate(parseFloat(e.target.value) || 0)}
              className="h-8 text-xs font-bold text-center"
            />
          </div>
        </Card>

        {/* Calculation Result & Payout Summary Card */}
        <Card className="lg:col-span-5 bg-card border-border shadow-sm p-3.5 space-y-3 flex flex-col justify-between">
          <div className="space-y-2 border-b border-border pb-2">
            <span className="text-xs font-bold text-foreground block">
              សង្ខេបទឹកប្រាក់ត្រូវទូទាត់ជូនអតិថិជន
            </span>

            <div className="bg-muted/50 p-2.5 rounded-xl space-y-1 text-xs">
              <div className="flex justify-between">
                <span className="text-muted-foreground">តម្លៃមាសដើមដុល្លារ:</span>
                <span className="font-bold text-foreground">{formatUsd(rawGoldValueUsd)}</span>
              </div>
              <div className="flex justify-between text-amber-600 dark:text-amber-400">
                <span>កាត់ទឹកសៅ ({testingDeductionPercent}%):</span>
                <span className="font-bold">-{formatUsd(deductionUsd)}</span>
              </div>
            </div>
          </div>

          <div className="space-y-2 pt-1">
            <div className="bg-primary/5 border border-primary/20 p-3 rounded-xl text-center">
              <span className="text-[11px] font-bold text-muted-foreground block">
                ប្រាក់ត្រូវប្រគល់ជូនអតិថិជនសរុប (NET PAYOUT)
              </span>
              <p className="text-2xl font-black text-foreground mt-0.5 tracking-tight">
                {formatUsd(netPayoutUsd)}
              </p>
              <p className="text-xs font-bold text-primary mt-0.5">
                ≈ {formatKhr(netPayoutUsd * usdToKhrRate)}
              </p>
            </div>

            <Button className="w-full text-xs font-bold h-9 gap-1 shadow-sm">
              <Printer className="w-3.5 h-3.5" /> ចេញវិក្កយបត្រទិញចូល
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
