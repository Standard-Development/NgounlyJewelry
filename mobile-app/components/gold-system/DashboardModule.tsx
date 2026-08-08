"use client";

import { useState, useEffect } from "react";
import { UserRole } from "@/lib/types";
import { formatUsd, formatKhr, formatKhmerWeight } from "@/lib/gold-calculations";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Coins, Gem, RefreshCw } from "lucide-react";

interface DashboardModuleProps {
  userRole: UserRole;
  sellRateUsd: number;
  setSellRateUsd: (rate: number) => void;
  buyRateUsd: number;
  setBuyRateUsd: (rate: number) => void;
  usdToKhrRate: number;
  setActiveModule: (mod: string) => void;
  deviceMode?: "desktop" | "mobile";
}

interface LiveGoldApiData {
  livePricePerDamlungUsd: number;
  livePricePerChiUsd: number;
  livePricePerGramUsd: number;
  livePricePerTroyOunceUsd: number;
  source: string;
}

export function DashboardModule({
  userRole,
  sellRateUsd,
  setSellRateUsd,
  buyRateUsd,
  setBuyRateUsd,
  usdToKhrRate,
  setActiveModule,
  deviceMode = "desktop",
}: DashboardModuleProps) {
  const todaySalesUsd = 12480.0;
  const todaySalesKhr = todaySalesUsd * usdToKhrRate;
  const customersServed = 14;
  const totalWeightSoldGrams = 78.75; // ~2 Damlung 1 Chi

  // Live API State
  const [liveApiData, setLiveApiData] = useState<LiveGoldApiData | null>(null);
  const [isLoadingApi, setIsLoadingApi] = useState<boolean>(true);
  const [lastUpdatedTime, setLastUpdatedTime] = useState<string>("");

  const fetchLiveGoldPrice = async () => {
    setIsLoadingApi(true);
    try {
      const res = await fetch("/api/gold-price");
      const data = await res.json();
      if (data.success) {
        setLiveApiData({
          livePricePerDamlungUsd: data.livePricePerDamlungUsd,
          livePricePerChiUsd: data.livePricePerChiUsd,
          livePricePerGramUsd: data.livePricePerGramUsd,
          livePricePerTroyOunceUsd: data.livePricePerTroyOunceUsd,
          source: data.source,
        });
        setLastUpdatedTime(new Date().toLocaleTimeString("km-KH"));
      }
    } catch (err) {
      console.error("Failed to fetch live gold API", err);
    } finally {
      setIsLoadingApi(false);
    }
  };

  useEffect(() => {
    fetchLiveGoldPrice();
    const interval = setInterval(fetchLiveGoldPrice, 60000); // Auto refresh every 60s
    return () => clearInterval(interval);
  }, []);

  const metricGridClass =
    deviceMode === "mobile"
      ? "grid grid-cols-2 gap-3"
      : "grid grid-cols-2 md:grid-cols-4 gap-3";

  return (
    <div className="space-y-4 pb-12">
      {/* Top Banner Card - Greeting & Quick Action Buttons */}
      <Card className="bg-card border-border shadow-sm p-3.5">
        <div className="flex items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-foreground">
              សួស្តី!
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              size="sm"
              onClick={() => setActiveModule("pure_gold_pos")}
              className="text-xs font-semibold h-8 gap-1"
            >
              <Coins className="w-3.5 h-3.5" /> លក់មាស
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={() => setActiveModule("jewelry_pos")}
              className="text-xs font-semibold h-8 gap-1 border-border"
            >
              <Gem className="w-3.5 h-3.5" /> គ្រឿងអលង្ការ
            </Button>
          </div>
        </div>
      </Card>

      {/* SECTION 1: 4 Core Summary Metric Cards (2x2 Grid on Mobile) */}
      <div className={metricGridClass}>
        {/* Stat 1: Total Sales USD */}
        <Card className="bg-card border-border shadow-sm p-3 flex flex-col justify-between">
          <div className="h-5 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-muted-foreground truncate">
              លក់សរុប (USD)
            </span>
          </div>
          <div className="mt-2">
            <p className="text-base sm:text-lg font-black text-foreground tracking-tight truncate">
              {formatUsd(todaySalesUsd)}
            </p>
            <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 block mt-0.5 truncate">
              +12.4% ប្រៀបធៀបម្សិលមិញ
            </span>
          </div>
        </Card>

        {/* Stat 2: Total Sales KHR */}
        <Card className="bg-card border-border shadow-sm p-3 flex flex-col justify-between">
          <div className="h-5 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-muted-foreground truncate">
              សរុបរៀល (KHR)
            </span>
          </div>
          <div className="mt-2">
            <p className="text-base sm:text-lg font-black text-foreground tracking-tight truncate">
              {formatKhr(todaySalesKhr)}
            </p>
            <span className="text-[10px] font-semibold text-muted-foreground block mt-0.5 truncate">
              $1 = {formatKhr(usdToKhrRate)}
            </span>
          </div>
        </Card>

        {/* Stat 3: Customers Count */}
        <Card className="bg-card border-border shadow-sm p-3 flex flex-col justify-between">
          <div className="h-5 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-muted-foreground truncate">
              អតិថិជនថ្ងៃនេះ
            </span>
          </div>
          <div className="mt-2">
            <p className="text-base sm:text-lg font-black text-foreground tracking-tight truncate">
              {customersServed} <span className="text-xs font-bold text-muted-foreground">នាក់</span>
            </p>
            <span className="text-[10px] font-semibold text-primary block mt-0.5 truncate">
              មធ្យម $891/ម្នាក់
            </span>
          </div>
        </Card>

        {/* Stat 4: Gold Weight Sold */}
        <Card className="bg-card border-border shadow-sm p-3 flex flex-col justify-between">
          <div className="h-5 flex items-center justify-between">
            <span className="text-[11px] font-semibold text-muted-foreground truncate">
              ទម្ងន់មាសលក់បាន
            </span>
          </div>
          <div className="mt-2">
            <p className="text-base sm:text-lg font-black text-foreground tracking-tight truncate">
              {formatKhmerWeight(totalWeightSoldGrams)}
            </p>
            <span className="text-[10px] font-semibold text-muted-foreground block mt-0.5 truncate">
              ស្មើនឹង {totalWeightSoldGrams}g
            </span>
          </div>
        </Card>
      </div>

      {/* SECTION 2 (MIDDLE): Live Market Gold Rate Widget (Connected to API) */}
      <Card className="bg-card border-border shadow-sm p-3.5 space-y-3">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h3 className="text-xs font-bold text-foreground">
            តម្លៃមាសទីផ្សារអន្តរជាតិ
          </h3>
          <Button
            variant="ghost"
            size="sm"
            onClick={fetchLiveGoldPrice}
            disabled={isLoadingApi}
            className="h-6 text-[10px] gap-1 text-muted-foreground px-2"
          >
            <RefreshCw className={`w-3 h-3 ${isLoadingApi ? "animate-spin" : ""}`} />
            {lastUpdatedTime || "បច្ចុប្បន្នភាព"}
          </Button>
        </div>

        {/* 2x2 Grid per row max for Mobile View */}
        <div className="grid grid-cols-2 gap-2.5">
          {/* Unit 1: 1 Damlung (ដំឡឹង) */}
          <div className="bg-muted/50 border border-border p-3 rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">១ ដំឡឹង</span>
              <Badge variant="outline" className="text-[9px] font-bold border-border">
                មាសសុទ្ធ
              </Badge>
            </div>
            <p className="text-lg font-black text-foreground">
              {liveApiData ? formatUsd(liveApiData.livePricePerDamlungUsd) : "$2,650.00"}
            </p>
            <p className="text-[10px] text-muted-foreground font-medium">
              ≈ {formatKhr((liveApiData?.livePricePerDamlungUsd || 2650) * usdToKhrRate)}
            </p>
          </div>

          {/* Unit 2: 1 Chi (ជី) */}
          <div className="bg-muted/50 border border-border p-3 rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">១ ជី</span>
              <Badge variant="secondary" className="text-[9px] font-medium">
                ១/១០ ដំឡឹង
              </Badge>
            </div>
            <p className="text-lg font-black text-foreground">
              {liveApiData ? formatUsd(liveApiData.livePricePerChiUsd) : "$265.00"}
            </p>
            <p className="text-[10px] text-muted-foreground font-medium">
              ≈ {formatKhr((liveApiData?.livePricePerChiUsd || 265) * usdToKhrRate)}
            </p>
          </div>

          {/* Unit 3: 1 Gram (ក្រាម) */}
          <div className="bg-muted/50 border border-border p-3 rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">១ ក្រាម</span>
              <span className="text-[10px] text-muted-foreground"> 3.75g = 1ជី </span>
            </div>
            <p className="text-lg font-black text-foreground">
              {liveApiData ? formatUsd(liveApiData.livePricePerGramUsd) : "$70.67"}
            </p>
            <p className="text-[10px] text-muted-foreground font-medium">
              ≈ {formatKhr((liveApiData?.livePricePerGramUsd || 70.67) * usdToKhrRate)}
            </p>
          </div>

          {/* Unit 4: 1 Troy Ounce (អោន) */}
          <div className="bg-muted/50 border border-border p-3 rounded-xl space-y-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-foreground">១ អោន</span>
              <span className="text-[10px] text-muted-foreground"> 31.1035g </span>
            </div>
            <p className="text-lg font-black text-foreground">
              {liveApiData ? formatUsd(liveApiData.livePricePerTroyOunceUsd) : "$2,865.40"}
            </p>
            <p className="text-[10px] text-muted-foreground font-medium">
              ≈ {formatKhr((liveApiData?.livePricePerTroyOunceUsd || 2865.4) * usdToKhrRate)}
            </p>
          </div>
        </div>

        {userRole === "admin" && (
          <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
            <span className="text-muted-foreground text-[11px]">កំណត់តម្លៃ POS តាម API:</span>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                if (liveApiData) {
                  setSellRateUsd(liveApiData.livePricePerDamlungUsd);
                  setBuyRateUsd(Math.round(liveApiData.livePricePerDamlungUsd * 0.98));
                }
              }}
              className="h-8 text-xs font-bold border-border"
            >
              អនុវត្តតម្លៃផ្សាយផ្ទាល់
            </Button>
          </div>
        )}
      </Card>

      {/* SECTION 3: Gold Price Rate Control Panel */}
      <Card className="bg-card border-border shadow-sm p-3.5 space-y-3">
        <div className="flex items-center justify-between border-b border-border pb-2">
          <h3 className="text-xs font-bold text-foreground">
            កំណត់តម្លៃមាសទីផ្សារប្រចាំថ្ងៃ
          </h3>
          {userRole === "admin" && (
            <Badge variant="outline" className="text-[10px] font-bold border-border">
              Admin Rate Control
            </Badge>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Rate Card 1: Gold Sell Spot Rate */}
          <div className="bg-muted/50 border border-border p-3 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">តម្លៃលក់ចេញ ($/ដំឡឹង)</span>
              <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-[10px]">
                Selling Spot Rate
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Input
                type="number"
                disabled={userRole !== "admin"}
                value={sellRateUsd}
                onChange={(e) => setSellRateUsd(parseFloat(e.target.value) || 0)}
                className="h-9 text-base font-black text-center bg-background"
              />
            </div>
            <p className="text-[10px] text-muted-foreground">
              ស្មើនឹង {formatKhr(sellRateUsd * usdToKhrRate)}/ដំឡឹង
            </p>
          </div>

          {/* Rate Card 2: Gold Buy Spot Rate */}
          <div className="bg-muted/50 border border-border p-3 rounded-xl space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">តម្លៃទិញចូល ($/ដំឡឹង)</span>
              <Badge className="bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30 text-[10px]">
                Buyback Spot Rate
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Input
                type="number"
                disabled={userRole !== "admin"}
                value={buyRateUsd}
                onChange={(e) => setBuyRateUsd(parseFloat(e.target.value) || 0)}
                className="h-9 text-base font-black text-center bg-background"
              />
            </div>
            <p className="text-[10px] text-muted-foreground">
              ស្មើនឹង {formatKhr(buyRateUsd * usdToKhrRate)}/ដំឡឹង
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
