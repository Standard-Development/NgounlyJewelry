"use client";

import { useState } from "react";
import { UserRole, InventoryItem, TradeInLineItem, SplitPaymentLine, InvoiceRecord } from "@/lib/types";
import { formatUsd, formatKhr } from "@/lib/gold-calculations";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import {
  Gem,
  Search,
  QrCode,
  ShoppingBag,
  Plus,
  Trash2,
  CheckCircle2,
  Printer,
  Send,
  Sparkles,
  ArrowRightLeft,
  MapPin,
} from "lucide-react";

interface JewelryPOSModuleProps {
  userRole: UserRole;
  inventory: InventoryItem[];
  usdToKhrRate: number;
  onCompleteSale: (invoice: InvoiceRecord) => void;
  deviceMode?: "desktop" | "mobile";
}

export function JewelryPOSModule({
  userRole,
  inventory,
  usdToKhrRate,
  onCompleteSale,
  deviceMode = "desktop",
}: JewelryPOSModuleProps) {
  // Search & Filters
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedMetal, setSelectedMetal] = useState<string>("all");
  const [isScannerOpen, setIsScannerOpen] = useState(false);

  // Cart State
  const [cartItems, setCartItems] = useState<InventoryItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Same-Session Trade-In (ដូរម៉ូត)
  const [tradeInItems, setTradeInItems] = useState<TradeInLineItem[]>([]);
  const [isTradeInModalOpen, setIsTradeInModalOpen] = useState(false);
  const [tradeInDesc, setTradeInDesc] = useState("ចិញ្ចៀនមាសចាស់ (Old Gold Ring)");
  const [tradeInGrams, setTradeInGrams] = useState(3.75); // 1 Chi
  const [tradeInBuybackValueUsd, setTradeInBuybackValueUsd] = useState(245.0);

  // Checkout states
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [cashUsdPaid, setCashUsdPaid] = useState<number>(0);
  const [cashKhrPaid, setCashKhrPaid] = useState<number>(0);
  const [khqrAbaPaid, setKhqrAbaPaid] = useState<number>(0);
  const [khqrRefId, setKhqrRefId] = useState<string>("");
  const [discountOverrideUsd, setDiscountOverrideUsd] = useState<number>(0);
  const [overrideReason, setOverrideReason] = useState<string>("");

  // Receipt & Telegram
  const [completedInvoice, setCompletedInvoice] = useState<InvoiceRecord | null>(null);
  const [isReceiptOpen, setIsReceiptOpen] = useState(false);
  const [isTelegramOpen, setIsTelegramOpen] = useState(false);

  // Filter items
  const filteredInventory = inventory.filter((item) => {
    const matchesSearch =
      item.nameKhmer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.barcode.includes(searchQuery) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.trayId.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === "all" || item.category === selectedCategory;
    const matchesMetal = selectedMetal === "all" || item.metalType === selectedMetal;

    return matchesSearch && matchesCategory && matchesMetal;
  });

  // Cart Actions
  const addToCart = (item: InventoryItem) => {
    if (!cartItems.find((i) => i.id === item.id)) {
      setCartItems([...cartItems, item]);
    }
  };

  const removeFromCart = (itemId: string) => {
    setCartItems(cartItems.filter((i) => i.id !== itemId));
  };

  // Same-Session Trade-In Addition
  const handleAddTradeIn = () => {
    const newTradeIn: TradeInLineItem = {
      id: `TI-${Date.now()}`,
      descriptionKhmer: tradeInDesc,
      grossWeightGrams: tradeInGrams,
      purityKey: "24k",
      testingDeductionPercent: 5,
      spotBuyRatePerDamlungUsd: 2600,
      payoutValueUsd: tradeInBuybackValueUsd,
    };
    setTradeInItems([...tradeInItems, newTradeIn]);
    setIsTradeInModalOpen(false);
  };

  // Financial Totals
  const rawSubtotalUsd = cartItems.reduce((acc, item) => acc + item.fixedPriceUsd, 0);
  const totalTradeInCreditUsd = tradeInItems.reduce((acc, item) => acc + item.payoutValueUsd, 0);
  const calculatedNetPayableUsd = Math.max(0, rawSubtotalUsd - totalTradeInCreditUsd);

  const finalPayableUsd = Math.max(0, calculatedNetPayableUsd - discountOverrideUsd);
  const totalPaidUsdEquivalent = cashUsdPaid + cashKhrPaid / usdToKhrRate + khqrAbaPaid;
  const changeUsd = Math.max(0, totalPaidUsdEquivalent - finalPayableUsd);

  // Complete Sale
  const handleProcessCheckout = () => {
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
        referenceId: khqrRefId || "ABA-JEWELRY-9912",
      });

    const newInv: InvoiceRecord = {
      id: `INV-${Date.now()}`,
      invoiceNumber: `INV-20260808-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleTimeString("km-KH"),
      cashierName: userRole === "admin" ? "ម្ចាស់ហាង (Admin)" : "សុខា (Cashier)",
      cashierRole: userRole,
      pureGoldItems: [],
      jewelryItems: cartItems,
      tradeInItems,
      calculatedSubtotalUsd: calculatedNetPayableUsd,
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
    setIsCartOpen(false);
    setIsReceiptOpen(true);
  };

  const gridLayoutClass =
    deviceMode === "mobile"
      ? "grid grid-cols-2 gap-3"
      : "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3";

  return (
    <div className="space-y-4 pb-16">
      {/* Mobile Search & Camera Barcode Scan Bar */}
      <div className="bg-card border border-border rounded-xl p-3 shadow-sm space-y-2.5">
        <div className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-muted-foreground absolute left-2.5 top-2.5" />
            <Input
              placeholder="ស្វែងរកតាមឈ្មោះ បារកូដ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 h-8 text-xs bg-background"
            />
          </div>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsScannerOpen(true)}
            className="h-8 text-xs font-semibold px-2.5 border-border gap-1"
          >
            <QrCode className="w-3.5 h-3.5 text-primary" /> ស្កែន
          </Button>

          <Button
            size="sm"
            onClick={() => setIsCartOpen(true)}
            className="h-8 text-xs font-bold px-2.5 gap-1"
          >
            <ShoppingBag className="w-3.5 h-3.5" /> ({cartItems.length})
          </Button>
        </div>

        {/* Filter Dropdowns */}
        <div className="flex items-center gap-2 text-xs pt-1 border-t border-border">
          <Select value={selectedCategory} onValueChange={(val) => val && setSelectedCategory(val)}>
            <SelectTrigger className="h-7 text-xs flex-1"><SelectValue placeholder="ប្រភេទ" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">គ្រប់ប្រភេទ</SelectItem>
              <SelectItem value="rings">ចិញ្ចៀន</SelectItem>
              <SelectItem value="necklaces">ខ្សែក</SelectItem>
              <SelectItem value="bracelets">ខ្សែដៃ</SelectItem>
              <SelectItem value="earrings">ក្រវិល</SelectItem>
              <SelectItem value="bangles">កងដៃ</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedMetal} onValueChange={(val) => val && setSelectedMetal(val)}>
            <SelectTrigger className="h-7 text-xs flex-1"><SelectValue placeholder="លោហៈ" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">គ្រប់លោហៈ</SelectItem>
              <SelectItem value="yellow_gold">មាសលឿង</SelectItem>
              <SelectItem value="white_gold">មាសស</SelectItem>
              <SelectItem value="rose_gold">មាសកុលាប</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Product Catalog 2x2 Mobile Grid */}
      <div className={gridLayoutClass}>
        {filteredInventory.map((item) => {
          const inCart = cartItems.some((i) => i.id === item.id);
          return (
            <Card
              key={item.id}
              className={`bg-card border-border shadow-sm overflow-hidden flex flex-col justify-between transition ${
                inCart ? "ring-2 ring-primary" : ""
              }`}
            >
              {/* Product Image */}
              <div className="relative h-32 bg-muted overflow-hidden">
                {item.imageUrl ? (
                  <img
                    src={item.imageUrl}
                    alt={item.nameKhmer}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <Gem className="w-8 h-8" />
                  </div>
                )}
                <Badge className="absolute top-1.5 left-1.5 bg-background/90 text-foreground border-border text-[9px] font-bold px-1.5 py-0">
                  {item.purityKarat.toUpperCase()}
                </Badge>
                <Badge variant="outline" className="absolute bottom-1.5 right-1.5 bg-background/90 text-[9px] font-semibold px-1.5 py-0 border-border">
                  <MapPin className="w-2.5 h-2.5 text-primary mr-0.5" /> {item.trayId}
                </Badge>
              </div>

              {/* Item Details */}
              <CardContent className="p-2.5 space-y-1 flex-1">
                <h3 className="text-xs font-bold text-foreground line-clamp-1">{item.nameKhmer}</h3>

                <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-0.5">
                  <span>ទម្ងន់: {item.grossWeightGrams}g</span>
                  {item.gemstone && (
                    <span className="text-primary font-semibold truncate flex items-center gap-0.5">
                      <Sparkles className="w-2.5 h-2.5" /> {item.gemstone.stoneType}
                    </span>
                  )}
                </div>

                <p className="text-sm font-black text-foreground pt-0.5">
                  {formatUsd(item.fixedPriceUsd)}
                </p>
              </CardContent>

              <CardFooter className="p-2.5 pt-0">
                <Button
                  onClick={() => addToCart(item)}
                  disabled={inCart}
                  size="sm"
                  className={`w-full h-7 text-[11px] font-bold gap-1 ${
                    inCart ? "bg-emerald-600 text-white" : ""
                  }`}
                >
                  {inCart ? (
                    <>
                      <CheckCircle2 className="w-3 h-3" /> រួចរាល់
                    </>
                  ) : (
                    <>
                      <Plus className="w-3 h-3" /> បន្ថែម
                    </>
                  )}
                </Button>
              </CardFooter>
            </Card>
          );
        })}
      </div>

      {/* Cart Drawer */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="w-full sm:max-w-md flex flex-col justify-between p-4">
          <SheetHeader>
            <SheetTitle className="text-sm font-bold text-foreground flex items-center justify-between">
              <span>កន្ត្រកទំនិញ ({cartItems.length})</span>
            </SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground">
              បញ្ជីគ្រឿងអលង្ការ និង ការដូរម៉ូតមាសចាស់
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto space-y-2 py-2">
            {cartItems.length === 0 ? (
              <div className="text-center py-10 text-muted-foreground text-xs">
                មិនទាន់មានទំនិញក្នុងកន្ត្រកនៅឡើយទេ
              </div>
            ) : (
              cartItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-card border border-border p-2.5 rounded-xl flex items-center justify-between gap-2 shadow-sm text-xs"
                >
                  <div>
                    <h4 className="font-bold text-foreground line-clamp-1">{item.nameKhmer}</h4>
                    <span className="text-[10px] text-muted-foreground">
                      {item.purityKarat.toUpperCase()} • {item.grossWeightGrams}g • {item.trayId}
                    </span>
                    <p className="font-black text-foreground">{formatUsd(item.fixedPriceUsd)}</p>
                  </div>

                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeFromCart(item.id)}
                    className="h-7 w-7 text-rose-500"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </Button>
                </div>
              ))
            )}

            {tradeInItems.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-border">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                  <ArrowRightLeft className="w-3 h-3" /> មាសដូរម៉ូត (Trade-In Credit):
                </span>
                {tradeInItems.map((ti) => (
                  <div
                    key={ti.id}
                    className="bg-amber-500/10 border border-amber-500/20 p-2 rounded-xl flex items-center justify-between text-xs"
                  >
                    <span className="font-semibold text-foreground">{ti.descriptionKhmer} ({ti.grossWeightGrams}g)</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">
                      -{formatUsd(ti.payoutValueUsd)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <SheetFooter className="flex-col gap-2 pt-2 border-t border-border">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsTradeInModalOpen(true)}
              className="w-full text-xs font-semibold h-8 gap-1 border-amber-500/30 text-amber-600 dark:text-amber-400"
            >
              <ArrowRightLeft className="w-3.5 h-3.5" /> + បន្ថែមមាសចាស់ដូរម៉ូត (Trade-In)
            </Button>

            <div className="bg-muted p-2.5 rounded-xl space-y-1 w-full text-xs">
              <div className="flex justify-between">
                <span>សរុបគ្រឿងអលង្ការ:</span>
                <span className="font-bold">{formatUsd(rawSubtotalUsd)}</span>
              </div>
              {totalTradeInCreditUsd > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-semibold">
                  <span>កាត់ដូរម៉ូត:</span>
                  <span>-{formatUsd(totalTradeInCreditUsd)}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-foreground pt-1 border-t border-border">
                <span>ត្រូវបង់សរុប:</span>
                <span>{formatUsd(calculatedNetPayableUsd)}</span>
              </div>
            </div>

            <Button
              onClick={() => {
                setIsCartOpen(false);
                setIsCheckoutOpen(true);
              }}
              disabled={cartItems.length === 0}
              className="w-full h-10 text-xs font-bold gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" /> បន្តទៅការទូទាត់ប្រាក់ (Checkout)
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>

      {/* Trade-In Modal */}
      <Dialog open={isTradeInModalOpen} onOpenChange={setIsTradeInModalOpen}>
        <DialogContent className="max-w-xs rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-foreground">
              បន្ថែមមាសចាស់ដូរម៉ូត (Trade-In)
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2 py-1 text-xs">
            <div>
              <label className="font-bold text-foreground block mb-0.5">បរិយាយទំនិញមាសចាស់</label>
              <Input value={tradeInDesc} onChange={(e) => setTradeInDesc(e.target.value)} className="h-8 text-xs" />
            </div>
            <div>
              <label className="font-bold text-foreground block mb-0.5">ទម្ងន់សរុប (g)</label>
              <Input type="number" value={tradeInGrams} onChange={(e) => setTradeInGrams(parseFloat(e.target.value) || 0)} className="h-8 text-xs font-bold" />
            </div>
            <div>
              <label className="font-bold text-foreground block mb-0.5">តម្លៃទិញចូលកាត់កង ($)</label>
              <Input type="number" value={tradeInBuybackValueUsd} onChange={(e) => setTradeInBuybackValueUsd(parseFloat(e.target.value) || 0)} className="h-8 text-xs font-bold text-emerald-600" />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" size="sm" onClick={() => setIsTradeInModalOpen(false)} className="text-xs">បោះបង់</Button>
            <Button size="sm" onClick={handleAddTradeIn} className="text-xs font-bold">បញ្ចូលកាត់កង</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Checkout Modal */}
      <Dialog open={isCheckoutOpen} onOpenChange={setIsCheckoutOpen}>
        <DialogContent className="max-w-xs rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-foreground">
              ទូទាត់ប្រាក់គ្រឿងអលង្ការ
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-3 py-1 text-xs">
            <div className="bg-muted p-2.5 rounded-xl space-y-1">
              <div className="flex justify-between font-semibold">
                <span>សរុបដើម:</span>
                <span>{formatUsd(calculatedNetPayableUsd)}</span>
              </div>
              {discountOverrideUsd > 0 && (
                <div className="flex justify-between font-semibold text-emerald-600 dark:text-emerald-400">
                  <span>បញ្ចុះតម្លៃ:</span>
                  <span>-{formatUsd(discountOverrideUsd)}</span>
                </div>
              )}
              <div className="flex justify-between font-black text-foreground pt-1 border-t border-border">
                <span>សរុបត្រូវបង់:</span>
                <span>{formatUsd(finalPayableUsd)}</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="font-bold text-foreground block">ប្រភពការទូទាត់</label>
              <Input type="number" placeholder="ប្រាក់សុទ្ធដុល្លារ ($)" value={cashUsdPaid || ""} onChange={(e) => setCashUsdPaid(parseFloat(e.target.value) || 0)} className="h-8 text-xs font-bold" />
              <div className="grid grid-cols-2 gap-1.5">
                <Input type="number" placeholder="ABA KHQR ($)" value={khqrAbaPaid || ""} onChange={(e) => setKhqrAbaPaid(parseFloat(e.target.value) || 0)} className="h-8 text-xs font-bold" />
                <Input type="text" placeholder="Ref #" value={khqrRefId} onChange={(e) => setKhqrRefId(e.target.value)} className="h-8 text-xs" />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-1.5">
            <Button variant="outline" size="sm" onClick={() => setIsCheckoutOpen(false)} className="text-xs">បោះបង់</Button>
            <Button size="sm" onClick={handleProcessCheckout} disabled={totalPaidUsdEquivalent < finalPayableUsd && finalPayableUsd > 0} className="text-xs font-bold gap-1">
              <Printer className="w-3.5 h-3.5" /> បោះពុម្ព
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
              <p className="text-[10px] text-slate-600">{completedInvoice.invoiceNumber}</p>
            </div>

            <div className="space-y-1.5 text-xs text-slate-800 py-2 border-b border-dashed border-slate-300">
              {completedInvoice.jewelryItems.map((item) => (
                <div key={item.id} className="flex justify-between font-bold text-slate-900">
                  <span>{item.nameKhmer}</span>
                  <span>{formatUsd(item.fixedPriceUsd)}</span>
                </div>
              ))}
              {completedInvoice.tradeInItems.map((ti) => (
                <div key={ti.id} className="flex justify-between text-[11px] font-semibold text-emerald-700">
                  <span>កាត់មាសដូរម៉ូត</span>
                  <span>-{formatUsd(ti.payoutValueUsd)}</span>
                </div>
              ))}
              <div className="pt-1 flex justify-between font-bold text-slate-900 border-t border-slate-200">
                <span>សរុបបង់:</span>
                <span>{formatUsd(completedInvoice.overriddenTotalUsd)}</span>
              </div>
            </div>

            <Button variant="outline" size="sm" onClick={() => { setIsReceiptOpen(false); setIsTelegramOpen(true); }} className="w-full text-xs font-bold mt-2 gap-1 border-slate-300 text-slate-800">
              <Send className="w-3.5 h-3.5 text-blue-600" /> Telegram Notifier
            </Button>
          </DialogContent>
        </Dialog>
      )}

      {/* Scanner Simulator Modal */}
      <Dialog open={isScannerOpen} onOpenChange={setIsScannerOpen}>
        <DialogContent className="max-w-xs text-center">
          <div className="bg-slate-950 p-4 rounded-xl flex flex-col items-center space-y-2">
            <QrCode className="w-12 h-12 text-primary animate-pulse" />
            <p className="text-[11px] text-slate-400">តំរង់កាមេរ៉ាទៅលើបារកូដ...</p>
          </div>
          <Button size="sm" onClick={() => { setSearchQuery("885091800101"); setIsScannerOpen(false); }} className="w-full text-xs font-bold">
            ស្កែនបានជោគជ័យ (#J-1001)
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
}
