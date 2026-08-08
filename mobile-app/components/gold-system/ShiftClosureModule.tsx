"use client";

import { useState } from "react";
import { UserRole, ShiftClosureRecord } from "@/lib/types";
import { formatUsd, formatKhr } from "@/lib/gold-calculations";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ShiftClosureModuleProps {
  userRole: UserRole;
  shiftRecord: ShiftClosureRecord;
  setShiftRecord: (record: ShiftClosureRecord) => void;
  usdToKhrRate: number;
  deviceMode?: "desktop" | "mobile";
}

export function ShiftClosureModule({
  userRole,
  shiftRecord,
  setShiftRecord,
  usdToKhrRate,
  deviceMode = "desktop",
}: ShiftClosureModuleProps) {
  const [actualUsd, setActualUsd] = useState(shiftRecord.actualUsdCash || 12480.0);
  const [actualKhr, setActualKhr] = useState(shiftRecord.actualKhrCash || 51168000);

  const usdDiff = actualUsd - shiftRecord.expectedUsdCash;
  const khrDiff = actualKhr - shiftRecord.expectedKhrCash;
  const isMatched = usdDiff === 0 && khrDiff === 0;

  const handleSignOff = () => {
    setShiftRecord({
      ...shiftRecord,
      actualUsdCash: actualUsd,
      actualKhrCash: actualKhr,
      closedAt: new Date().toLocaleTimeString("km-KH"),
      status: isMatched ? "reconciled" : "discrepancy",
    });
  };

  return (
    <div className="space-y-4 pb-12">
      {/* Top Banner Card */}
      <Card className="bg-card border-border shadow-sm p-3.5 flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-foreground">បិទបញ្ជីវេន</h2>
        </div>

        <Badge
          variant={shiftRecord.closedAt === "Pending" ? "outline" : "secondary"}
          className="text-[10px] font-bold"
        >
          {shiftRecord.closedAt === "Pending" ? "កំពុងបើក" : "បានបិទរួចរាល់"}
        </Badge>
      </Card>

      {/* Grid: 2 Drawer Audit Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {/* Card 1: USD Cash Drawer Audit */}
        <Card className="bg-card border-border shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="text-xs font-bold text-foreground">
              ប្រាក់សុទ្ធដុល្លារ
            </span>
            <Badge variant="outline" className="text-[10px] font-bold">USD</Badge>
          </div>

          <div className="space-y-3 text-xs">
            <div className="h-9 flex items-center justify-between gap-1">
              <span className="text-muted-foreground truncate">ប្រាក់សរុបតាមប្រព័ន្ធ:</span>
              <span className="font-bold text-foreground text-right shrink-0">
                {formatUsd(shiftRecord.expectedUsdCash)}
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-foreground block">
                រាប់សាច់ប្រាក់ជាក់ស្តែង
              </label>
              <div className="flex items-center gap-1.5 bg-background border border-input px-3 py-1 rounded-xl focus-within:ring-1 focus-within:ring-ring shadow-sm">
                <span className="text-sm font-bold text-muted-foreground">$</span>
                <Input
                  type="number"
                  value={actualUsd}
                  onChange={(e) => setActualUsd(parseFloat(e.target.value) || 0)}
                  className="h-7 text-sm font-bold text-center border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-border">
              <span className="text-muted-foreground">ខុសគ្នាសរុប:</span>
              <span
                className={`font-black ${
                  usdDiff === 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : usdDiff > 0
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-destructive"
                }`}
              >
                {usdDiff === 0 ? "ត្រូវគ្នា 100%" : `${formatUsd(usdDiff)}`}
              </span>
            </div>
          </div>
        </Card>

        {/* Card 2: KHR Cash Drawer Audit */}
        <Card className="bg-card border-border shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="text-xs font-bold text-foreground">
              ប្រាក់សុទ្ធរៀល
            </span>
            <Badge variant="outline" className="text-[10px] font-bold">KHR</Badge>
          </div>

          <div className="space-y-3 text-xs">
            <div className="h-9 flex items-center justify-between gap-1">
              <span className="text-muted-foreground truncate">ប្រាក់សរុបតាមប្រព័ន្ធ:</span>
              <span className="font-bold text-foreground text-right shrink-0">
                {formatKhr(shiftRecord.expectedKhrCash)}
              </span>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-foreground block">
                រាប់សាច់ប្រាក់ជាក់ស្តែង
              </label>
              <div className="flex items-center gap-1.5 bg-background border border-input px-3 py-1 rounded-xl focus-within:ring-1 focus-within:ring-ring shadow-sm">
                <Input
                  type="number"
                  value={actualKhr}
                  onChange={(e) => setActualKhr(parseFloat(e.target.value) || 0)}
                  className="h-7 text-sm font-bold text-center border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <span className="text-sm font-bold text-muted-foreground">៛</span>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2 border-t border-border">
              <span className="text-muted-foreground">ខុសគ្នាសរុប:</span>
              <span
                className={`font-black ${
                  khrDiff === 0
                    ? "text-emerald-600 dark:text-emerald-400"
                    : khrDiff > 0
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-destructive"
                }`}
              >
                {khrDiff === 0 ? "ត្រូវគ្នា 100%" : `${formatKhr(khrDiff)}`}
              </span>
            </div>
          </div>
        </Card>
      </div>

      {/* Sign-Off Action Card */}
      <Card className="bg-card border-border shadow-sm p-3.5 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-bold text-foreground">បញ្ជាក់ការបិទវេន និងស្នាមមេដៃ</h3>
            <p className="text-[10px] text-muted-foreground mt-0.5">
              បុគ្គលិកទទួលខុសត្រូវ: {shiftRecord.cashierName} ({shiftRecord.openedAt})
            </p>
          </div>

          <Button
            size="sm"
            onClick={handleSignOff}
            className="text-xs font-bold h-8 gap-1"
          >
            បិទបញ្ជី & បោះពុម្ព
          </Button>
        </div>
      </Card>
    </div>
  );
}
