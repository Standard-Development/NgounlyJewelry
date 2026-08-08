"use client";

import { useState } from "react";
import { UserRole, PureGoldLineItem, SplitPaymentLine, InvoiceRecord } from "@/lib/types";
import {
  khmerUnitsToGrams,
  gramsToKhmerUnits,
  calculatePureGoldPrice,
  formatUsd,
  formatKhr,
  PURITY_FACTORS,
} from "@/lib/gold-calculations";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Coins, Calculator, CheckCircle2, Send, Printer, RotateCcw, AlertTriangle, ShieldCheck } from "lucide-react";

interface PureGoldPOSModuleProps {
  userRole: UserRole;
  defaultSpotRate: number;
  usdToKhrRate: number;
  onCompleteSale: (invoice: InvoiceRecord) => void;
  deviceMode?: "desktop" | "mobile";
}

const FORM_FACTOR_LABELS: Record<string, string> = {
  cast_bar: "មាសគីឡូ",
  wafer_sheet: "មាសបន្ទះ",
  coin: "កាក់មាស",
  scrap: "មាសរលាយ",
};

export function PureGoldPOSModule({
  userRole,
  defaultSpotRate,
  usdToKhrRate,
  onCompleteSale,
  deviceMode = "desktop",
}: PureGoldPOSModuleProps) {
  // Input fields for traditional Khmer units
  const [damlungInput, setDamlungInput] = useState<number>(0);
  const [chiInput, setChiInput] = useState<number>(1);
  const [hunInput, setHunInput] = useState<number>(0);
  const [liInput, setLiInput] = useState<number>(0);
  const [gramsInput, setGramsInput] = useState<number>(3.75); // defaulted to 1 Chi

  // Form factor & Purity
  const [formFactor, setFormFactor] = useState<"cast_bar" | "wafer_sheet" | "coin" | "scrap">("cast_bar");
  const [purityKey, setPurityKey] = useState<string>("24k");

  // Rates & Fees
  const [manualSpotRate, setManualSpotRate] = useState<number>(defaultSpotRate);
  const [laborFeeUsd, setLaborFeeUsd] = useState<number>(5.0);
  const [shrinkageUsdPerChi, setShrinkageUsdPerChi] = useState<number>(0.0);

  // Modal Checkout states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [cashUsdPaid, setCashUsdPaid] = useState<number>(0);
  const [cashKhrPaid, setCashKhrPaid] = useState<number>(0);
  const [khqrAbaPaid, setKhqrAbaPaid] = useState<number>(0);
  const [khqrRefId, setKhqrRefId] = useState<string>("");
  const [discountOverrideUsd, setDiscountOverrideUsd] = useState<number>(0);
  const [overrideReason, setOverrideReason] = useState<string>("");

  // Receipt & Telegram Modal states
  const [completedInvoice, setCompletedInvoice] = useState<InvoiceRecord | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isTelegramOpen, setIsTelegramOpen] = useState(false);

  // Sync Grams -> Traditional Units
  const handleGramsChange = (g: number) => {
    setGramsInput(g);
    const u = gramsToKhmerUnits(g);
    setDamlungInput(u.damlung);
    setChiInput(u.chi);
    setHunInput(u.hun);
    setLiInput(u.li);
  };

  // Sync Traditional Units -> Grams
  const handleKhmerUnitsChange = (d: number, c: number, h: number, l: number) => {
    setDamlungInput(d);
    setChiInput(c);
    setHunInput(h);
    setLiInput(l);
    const totalG = khmerUnitsToGrams(d, c, h, l);
    setGramsInput(totalG);
  };

  // Calculation Result
  const priceResult = calculatePureGoldPrice({
    totalGrams: gramsInput,
    spotRatePerDamlung: manualSpotRate,
    purityKey,
    laborFeeUsd,
    shrinkageUsdPerChi,
  });

  const finalPayableUsd = Math.max(0, priceResult.grandTotalUsd - discountOverrideUsd);
  const finalPayableKhr = finalPayableUsd * usdToKhrRate;

  // Split payment math
  const totalPaidUsdEquivalent = cashUsdPaid + cashKhrPaid / usdToKhrRate + khqrAbaPaid;
  const changeUsd = Math.max(0, totalPaidUsdEquivalent - finalPayableUsd);

  // Submit & Generate Invoice
  const handleProcessCheckout = () => {
    const lineItem: PureGoldLineItem = {
      id: `PG-${Date.now()}`,
      formFactor,
      titleKhmer:
        formFactor === "cast_bar"
          ? "មាសគីឡូ (Kilogram Bar)"
          : formFactor === "wafer_sheet"
          ? "មាសបន្ទះ (Wafer Sheet)"
          : formFactor === "coin"
          ? "កាក់មាស (Gold Coin)"
          : "មាសរលាយ (Scrap Melt)",
      damlung: damlungInput,
      chi: chiInput,
      hun: hunInput,
      li: liInput,
      totalGrams: gramsInput,
      purityKey,
      spotRatePerDamlungUsd: manualSpotRate,
      laborFeeUsd,
      shrinkageUsdPerChi,
      goldBasePriceUsd: priceResult.goldBasePriceUsd,
      shrinkageCostUsd: priceResult.shrinkageCostUsd,
      grandTotalUsd: priceResult.grandTotalUsd,
    };

    const payments: SplitPaymentLine[] = [];
    if (cashUsdPaid > 0) payments.push({ method: "cash_usd", amountUsd: cashUsdPaid });
    if (cashKhrPaid > 0)
      payments.push({
        method: "cash_khr",
        amountUsd: cashKhrPaid / usdToKhrRate,
        amountKhr: cashKhrPaid,
      });
    if (khqrAbaPaid > 0)
      payments.push({
        method: "khqr_aba",
        amountUsd: khqrAbaPaid,
        referenceId: khqrRefId || "ABA-TXN-8819",
      });

    const newInv: InvoiceRecord = {
      id: `INV-${Date.now()}`,
      invoiceNumber: `INV-20260808-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleTimeString("km-KH"),
      cashierName: userRole === "admin" ? "ម្ចាស់ហាង (Admin)" : "សុខា (Cashier)",
      cashierRole: userRole,
      pureGoldItems: [lineItem],
      jewelryItems: [],
      tradeInItems: [],
      calculatedSubtotalUsd: priceResult.grandTotalUsd,
      overriddenTotalUsd: finalPayableUsd,
      discountUsd: discountOverrideUsd,
      overrideReason: discountOverrideUsd > 0 ? overrideReason || "VIP Discount" : undefined,
      payments,
      totalPaidUsd: totalPaidUsdEquivalent,
      changeUsd,
      telegramNotified: true,
      repurchaseTermsPrinted: true,
    };

    setCompletedInvoice(newInv);
    onCompleteSale(newInv);
    setIsCheckoutOpen(false);
    setIsReceiptOpen(true);
  };

  const containerLayoutClass =
    deviceMode === "mobile"
      ? "flex flex-col space-y-4"
      : "grid grid-cols-1 lg:grid-cols-12 gap-4";

  return (
    <div className="space-y-4 pb-12">
      {/* Mobile Header Banner with Inline Editable Spot Rate */}
      <Card className="bg-card border-border shadow-sm p-3 flex items-center justify-between gap-2">
        <div>
          <h2 className="text-sm font-bold text-foreground">POS មាសសុទ្ធ</h2>
        </div>

        <div className="flex items-center gap-1 bg-muted/60 border border-border px-2.5 py-1 rounded-xl">
          <span className="text-xs font-bold text-foreground">$</span>
          <Input
            type="number"
            value={manualSpotRate}
            onChange={(e) => setManualSpotRate(parseFloat(e.target.value) || 0)}
            className="h-6 w-20 text-xs font-black text-center border-0 bg-transparent p-0 focus-visible:ring-0 focus-visible:ring-offset-0 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
          />
          <span className="text-[11px] font-bold text-muted-foreground">/ដំឡឹង</span>
        </div>
      </Card>

      <div className={containerLayoutClass}>
        {/* Top / Left Column: Form Controls */}
        <Card className="lg:col-span-7 bg-card border-border shadow-sm p-3.5 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-border">
            <span className="text-xs font-bold text-foreground">
              បញ្ចូលទម្ងន់ & ទឹកមាស
            </span>
          </div>

          {/* Form Factor & Purity (2x1 Layout) */}
          <div className="grid grid-cols-2 gap-2.5">
            <div className="space-y-1">
              <label className="text-[11px] font-bold text-foreground block">ប្រភេទមាស</label>
              <Select value={formFactor} onValueChange={(val: any) => val && setFormFactor(val)}>
                <SelectTrigger className="h-9 text-xs bg-background w-full">
                  <SelectValue>{FORM_FACTOR_LABELS[formFactor] || "មាសគីឡូ"}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cast_bar">មាសគីឡូ</SelectItem>
                  <SelectItem value="wafer_sheet">មាសបន្ទះ</SelectItem>
                  <SelectItem value="coin">កាក់មាស</SelectItem>
                  <SelectItem value="scrap">មាសរលាយ</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-bold text-foreground block">ទឹកមាស</label>
              <Select value={purityKey} onValueChange={(val) => val && setPurityKey(val)}>
                <SelectTrigger className="h-9 text-xs bg-background w-full">
                  <SelectValue>{PURITY_FACTORS[purityKey]?.label || "99.99% (24K)"}</SelectValue>
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(PURITY_FACTORS).map(([key, item]) => (
                    <SelectItem key={key} value={key}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Traditional Weight Inputs (Damlung, Chi, Hun, Li) */}
          <div className="bg-muted/50 border border-border p-3.5 rounded-xl space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">ខ្នាតមាសខ្មែរ</span>
              <span className="font-bold text-primary text-xs">{gramsInput}g</span>
            </div>

            <div className="grid grid-cols-4 gap-2">
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground block mb-1 text-center">ដំឡឹង</label>
                <Input
                  type="number"
                  min={0}
                  value={damlungInput}
                  onChange={(e) =>
                    handleKhmerUnitsChange(
                      parseInt(e.target.value) || 0,
                      chiInput,
                      hunInput,
                      liInput
                    )
                  }
                  className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground block mb-1 text-center">ជី</label>
                <Input
                  type="number"
                  min={0}
                  max={9}
                  value={chiInput}
                  onChange={(e) =>
                    handleKhmerUnitsChange(
                      damlungInput,
                      parseInt(e.target.value) || 0,
                      hunInput,
                      liInput
                    )
                  }
                  className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground block mb-1 text-center">ហ៊ុន</label>
                <Input
                  type="number"
                  min={0}
                  max={9}
                  value={hunInput}
                  onChange={(e) =>
                    handleKhmerUnitsChange(
                      damlungInput,
                      chiInput,
                      parseInt(e.target.value) || 0,
                      liInput
                    )
                  }
                  className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
              <div>
                <label className="text-[10px] font-semibold text-muted-foreground block mb-1 text-center">លី</label>
                <Input
                  type="number"
                  min={0}
                  max={9}
                  value={liInput}
                  onChange={(e) =>
                    handleKhmerUnitsChange(
                      damlungInput,
                      chiInput,
                      hunInput,
                      parseInt(e.target.value) || 0
                    )
                  }
                  className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-border flex items-center justify-between text-xs">
              <span className="text-muted-foreground font-medium">ឬ បញ្ចូលជាក្រាម (g):</span>
              <Input
                type="number"
                step="0.001"
                value={gramsInput}
                onChange={(e) => handleGramsChange(parseFloat(e.target.value) || 0)}
                className="h-8 text-xs font-bold w-28 text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </div>

          {/* Rate, Labor, Shrinkage */}
          <div className="grid grid-cols-3 gap-2">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-foreground block text-center">តម្លៃមាស ($/ដំឡឹង)</label>
              <Input
                type="number"
                value={manualSpotRate}
                onChange={(e) => setManualSpotRate(parseFloat(e.target.value) || 0)}
                className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-foreground block text-center">ថ្លៃជាង ($)</label>
              <Input
                type="number"
                value={laborFeeUsd}
                onChange={(e) => setLaborFeeUsd(parseFloat(e.target.value) || 0)}
                className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-foreground block text-center">ទឹកខាត ($/ជី)</label>
              <Input
                type="number"
                value={shrinkageUsdPerChi}
                onChange={(e) => setShrinkageUsdPerChi(parseFloat(e.target.value) || 0)}
                className="h-9 text-xs font-bold text-center bg-background [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
              />
            </div>
          </div>
        </Card>

        {/* Calculation Summary Card (Placed UNDER Input Card on Mobile Screen) */}
        <Card className="lg:col-span-5 bg-card border-border shadow-sm p-3.5 flex flex-col justify-between space-y-3">
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-foreground pb-1 border-b border-border">
              សេចក្តីសង្ខេបតម្លៃ (Calculation Summary)
            </h3>

            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>ទម្ងន់គិតជា ជី:</span>
                <span className="font-bold text-foreground">{priceResult.weightInChi} ជី</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>តម្លៃមាសដើម:</span>
                <span className="font-bold text-foreground">{formatUsd(priceResult.goldBasePriceUsd)}</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>ថ្លៃជាង & ទឹកខាត:</span>
                <span className="font-bold text-foreground">
                  {formatUsd(priceResult.laborFeeUsd + priceResult.shrinkageCostUsd)}
                </span>
              </div>
            </div>

            <div className="bg-primary/10 border border-primary/20 p-3 rounded-xl space-y-0.5 mt-2">
              <span className="text-[10px] font-bold text-primary uppercase block">សរុបត្រូវទូទាត់</span>
              <p className="text-2xl font-black text-foreground">{formatUsd(priceResult.grandTotalUsd)}</p>
              <p className="text-xs font-medium text-muted-foreground">
                ស្មើនឹង {formatKhr(priceResult.grandTotalUsd * usdToKhrRate)}
              </p>
            </div>
          </div>

          <Button
            onClick={() => setIsCheckoutOpen(true)}
            disabled={priceResult.grandTotalUsd <= 0}
            className="w-full h-10 text-xs font-bold gap-1.5 mt-2"
          >
            <CheckCircle2 className="w-4 h-4" /> គណនា & ទូទាត់ប្រាក់ (Checkout)
          </Button>
        </Card>
      </div>

      {/* Checkout Modal */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="max-w-xs rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-foreground">
              ទូទាត់ប្រាក់ & ចេញវិក្កយបត្រ
            </DialogTitle>
            <DialogDescription className="text-[11px] text-muted-foreground">
              ទូទាត់ជាប្រាក់ដុល្លារ ប្រាក់រៀល ឬ ABA KHQR
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-1 text-xs">
            <div className="bg-muted p-2.5 rounded-xl space-y-1">
              <div className="flex justify-between font-semibold">
                <span>តម្លៃសរុប:</span>
                <span>{formatUsd(priceResult.grandTotalUsd)}</span>
              </div>
              {discountOverrideUsd > 0 && (
                <div className="flex justify-between font-semibold text-emerald-600 dark:text-emerald-400">
                  <span>បញ្ចុះតម្លៃ:</span>
                  <span>-{formatUsd(discountOverrideUsd)}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-foreground pt-1 border-t border-border">
                <span>សរុបចុងក្រោយ:</span>
                <span>{formatUsd(finalPayableUsd)}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-foreground block">បញ្ចុះតម្លៃ ($)</label>
              <div className="grid grid-cols-2 gap-1.5">
                <Input
                  type="number"
                  placeholder="ចំនួន $"
                  value={discountOverrideUsd || ""}
                  onChange={(e) => setDiscountOverrideUsd(parseFloat(e.target.value) || 0)}
                  className="h-8 text-xs font-bold text-center"
                />
                <Input
                  type="text"
                  placeholder="ហេតុផល (VIP)"
                  value={overrideReason}
                  onChange={(e) => setOverrideReason(e.target.value)}
                  className="h-8 text-xs text-center"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-foreground block">ប្រភពការទូទាត់ (Split Payments)</label>
              <div className="space-y-1">
                <Input
                  type="number"
                  placeholder="ប្រាក់សុទ្ធដុល្លារ ($)"
                  value={cashUsdPaid || ""}
                  onChange={(e) => setCashUsdPaid(parseFloat(e.target.value) || 0)}
                  className="h-8 text-xs font-bold text-center"
                />
                <Input
                  type="number"
                  placeholder="ប្រាក់សុទ្ធរៀល (៛)"
                  value={cashKhrPaid || ""}
                  onChange={(e) => setCashKhrPaid(parseFloat(e.target.value) || 0)}
                  className="h-8 text-xs font-bold text-center"
                />
                <div className="grid grid-cols-2 gap-1.5">
                  <Input
                    type="number"
                    placeholder="ABA KHQR ($)"
                    value={khqrAbaPaid || ""}
                    onChange={(e) => setKhqrAbaPaid(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-bold text-center"
                  />
                  <Input
                    type="text"
                    placeholder="ABA Ref #"
                    value={khqrRefId}
                    onChange={(e) => setKhqrRefId(e.target.value)}
                    className="h-8 text-xs text-center"
                  />
                </div>
              </div>
            </div>

            <div className="bg-primary/10 p-2.5 rounded-xl border border-primary/20 flex items-center justify-between text-xs">
              <span className="font-bold text-foreground">
                {totalPaidUsdEquivalent >= finalPayableUsd ? "ទូទាត់គ្រប់ចំនួន ✅" : "នៅខ្វះប្រាក់ ⚠️"}
              </span>
              {changeUsd > 0 && (
                <span className="font-black text-emerald-600 dark:text-emerald-400">
                  អាប់: {formatUsd(changeUsd)}
                </span>
              )}
            </div>
          </div>

          <DialogFooter className="gap-1.5">
            <Button variant="outline" size="sm" onClick={() => setIsCheckoutOpen(false)} className="text-xs">
              បោះបង់
            </Button>
            <Button
              size="sm"
              onClick={handleProcessCheckout}
              disabled={totalPaidUsdEquivalent < finalPayableUsd && finalPayableUsd > 0}
              className="text-xs font-bold gap-1"
            >
              <Printer className="w-3.5 h-3.5" /> បញ្ចប់ & បោះពុម្ព
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Receipt Modal */}
      {completedInvoice && (
        <Dialog open={isReceiptOpen} onOpenChange={setIsReceiptOpen}>
          <DialogContent className="max-w-xs bg-white text-black font-sans p-4 rounded-2xl">
            <div className="text-center pb-2 border-b border-dashed border-slate-300">
              <h3 className="text-sm font-black text-slate-900">ហាងមាស លីវលី</h3>
              <p className="text-[10px] text-slate-600">
                {completedInvoice.invoiceNumber} • {completedInvoice.createdAt}
              </p>
            </div>

            <div className="space-y-2 text-xs text-slate-800 py-2 border-b border-dashed border-slate-300">
              {completedInvoice.pureGoldItems.map((item) => (
                <div key={item.id} className="space-y-0.5 bg-slate-50 p-2 rounded border border-slate-200">
                  <div className="flex justify-between font-bold text-slate-900">
                    <span>{item.titleKhmer}</span>
                    <span>{formatUsd(item.grandTotalUsd)}</span>
                  </div>
                  <div className="text-[10px] text-slate-600">
                    {item.damlung}ដំឡឹង {item.chi}ជី ({item.totalGrams}g) | {item.purityKey.toUpperCase()}
                  </div>
                </div>
              ))}

              <div className="pt-1 flex justify-between font-bold text-slate-900">
                <span>សរុបបង់ (Total):</span>
                <span>{formatUsd(completedInvoice.overriddenTotalUsd)}</span>
              </div>
            </div>

            <div className="text-[9px] text-center text-slate-600 pt-1">
              <p className="font-bold">លក្ខខណ្ឌដូរ/លក់វិញ</p>
              <p>• ទិញចូលវិញ ៨៥% | ដូរម៉ូត ៩០%</p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setIsReceiptOpen(false);
                setIsTelegramOpen(true);
              }}
              className="w-full text-xs font-bold mt-2 gap-1 border-slate-300 text-slate-800"
            >
              <Send className="w-3.5 h-3.5 text-blue-600" /> មើល Telegram Notifier
            </Button>
          </DialogContent>
        </Dialog>
      )}

      {/* Telegram Modal */}
      <Dialog open={isTelegramOpen} onOpenChange={setIsTelegramOpen}>
        <DialogContent className="max-w-xs bg-slate-900 text-slate-100 border-slate-800">
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 font-mono text-[11px] text-sky-300 space-y-1">
            <p className="font-bold text-white">🧾 វិក្កយបត្រថ្មី #{completedInvoice?.invoiceNumber}</p>
            <p>👤 បុគ្គលិក: {completedInvoice?.cashierName}</p>
            <p>⚖️ ទម្ងន់សរុប: {completedInvoice?.pureGoldItems[0]?.totalGrams}g</p>
            <p className="font-bold text-emerald-400">
              💰 សរុបបង់: ${completedInvoice?.overriddenTotalUsd}
            </p>
            <p>✅ ស្ថានភាព: Completed</p>
          </div>

          <Button onClick={() => setIsTelegramOpen(false)} className="w-full text-xs font-bold mt-2">
            បិទ
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
