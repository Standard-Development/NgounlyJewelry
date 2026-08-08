"use client"

import { useState } from "react"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"

import { TrendingUp, Scale, ShieldCheck, ArrowUpRight, DollarSign, Package, CheckCircle2, Clock } from "lucide-react"

export function BackendDashboardSection() {
  // Live Gold Rate Values
  const askRate24k = 72.5
  const bidRate24k = 70.8

  // Buyback Calculator State
  const [tradeWeight, setTradeWeight] = useState(24.5)
  const [tradePurity, setTradePurity] = useState("24k")
  const [payoutModalOpen, setPayoutModalOpen] = useState(false)

  // Certificate Verification Lookup
  const [giaQuery, setGiaQuery] = useState("GIA-2489102-X")
  const [giaVerified, setGiaVerified] = useState<boolean | null>(true)

  // Recent Orders State
  const [orders] = useState([
    { id: "ORD-9021", customer: "Sarah Jenkins", item: "Royal Solitaire Ring 24K", price: "$3,850", status: "Pending Pickup", time: "10 mins ago" },
    { id: "ORD-9020", customer: "Michael Chen", item: "24K Solid Gold Bangle (24g)", price: "$4,400", status: "Verified & Packed", time: "35 mins ago" },
    { id: "ORD-9019", customer: "Elena Rostova", item: "Emerald 22K Gold Necklace", price: "$6,200", status: "Completed", time: "2 hours ago" },
  ])

  const calculatedPayout = Math.round(tradeWeight * (tradePurity === "24k" ? bidRate24k : tradePurity === "22k" ? bidRate24k * 0.916 : bidRate24k * 0.75) * 100) / 100

  return (
    <div className="space-y-6">
      {/* 1. Live Rate Control Widget (No icon, no API sync switch, no subtext, no slider, no broadcast button) */}
      <Card className="bg-card text-card-foreground border-border shadow-md">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-bold text-foreground">Live Rate Control Widget</CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          {/* Live Rate Grid (2x2 to prevent any text overflow) */}
          <div className="grid grid-cols-2 gap-2.5">
            {/* 24K Ask Rate */}
            <div className="p-3.5 rounded-xl bg-muted/60 border border-border text-center flex flex-col justify-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">24K ASK RATE (SELL)</p>
              <div className="flex items-baseline justify-center gap-0.5 my-1">
                <span className="text-base font-black text-primary font-mono">${askRate24k.toFixed(2)}</span>
                <span className="text-[10px] text-muted-foreground font-semibold">/g</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +1.8%
              </span>
            </div>

            {/* 24K Bid Rate */}
            <div className="p-3.5 rounded-xl bg-muted/60 border border-border text-center flex flex-col justify-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">24K BID RATE (BUYBACK)</p>
              <div className="flex items-baseline justify-center gap-0.5 my-1">
                <span className="text-base font-black text-foreground font-mono">${bidRate24k.toFixed(2)}</span>
                <span className="text-[10px] text-muted-foreground font-semibold">/g</span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold flex items-center justify-center gap-0.5">
                <ArrowUpRight className="w-3 h-3" /> +1.2%
              </span>
            </div>

            {/* 22K Crown Gold */}
            <div className="p-3.5 rounded-xl bg-muted/60 border border-border text-center flex flex-col justify-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">22K CROWN GOLD</p>
              <div className="flex items-baseline justify-center gap-0.5 my-1">
                <span className="text-base font-black text-foreground font-mono">${(askRate24k * 0.916).toFixed(2)}</span>
                <span className="text-[10px] text-muted-foreground font-semibold">/g</span>
              </div>
              <span className="text-[10px] text-muted-foreground font-medium">91.6% Pure</span>
            </div>

            {/* 18K Fine Gold */}
            <div className="p-3.5 rounded-xl bg-muted/60 border border-border text-center flex flex-col justify-center">
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">18K FINE GOLD</p>
              <div className="flex items-baseline justify-center gap-0.5 my-1">
                <span className="text-base font-black text-foreground font-mono">${(askRate24k * 0.75).toFixed(2)}</span>
                <span className="text-[10px] text-muted-foreground font-semibold">/g</span>
              </div>
              <span className="text-[10px] text-muted-foreground font-medium">75.0% Pure</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2. Key Operational Metrics (100% Pixel-Perfect Equal Alignment) */}
      <div className="grid grid-cols-2 gap-3">
        {/* Physical Vault Stock */}
        <Card className="bg-card text-card-foreground border-border shadow-sm p-3.5 flex flex-col justify-between">
          <div className="h-5 flex items-center">
            <span className="text-[10px] text-muted-foreground font-extrabold uppercase tracking-tight whitespace-nowrap">
              PHYSICAL VAULT STOCK
            </span>
          </div>

          <div className="my-2">
            <p className="text-lg sm:text-xl font-black text-foreground tracking-tight">1,248.50g</p>
          </div>

          <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-2 border-t border-border whitespace-nowrap">
            <span>24K Bullion Safe</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">Optimal</span>
          </div>
        </Card>

        {/* Today's Sales Revenue */}
        <Card className="bg-card text-card-foreground border-border shadow-sm p-3.5 flex flex-col justify-between">
          <div className="h-5 flex items-center">
            <span className="text-[10px] text-muted-foreground font-extrabold uppercase tracking-tight whitespace-nowrap">
              TODAY'S SALES REVENUE
            </span>
          </div>

          <div className="my-2">
            <p className="text-lg sm:text-xl font-black text-primary tracking-tight">$38,450.00</p>
          </div>

          <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-2 border-t border-border whitespace-nowrap">
            <span>142.8g Sold Today</span>
            <span className="text-emerald-600 dark:text-emerald-400 font-bold">+24% Today</span>
          </div>
        </Card>
      </div>

      {/* 3. Counter Scrap Gold Buyback POS */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <Scale className="w-4 h-4 text-primary" /> Counter Scrap Gold Buyback POS
            </CardTitle>
            <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
              Merchant Tool
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-foreground">Scale Gross Weight (g)</label>
              <Input
                type="number"
                value={tradeWeight}
                onChange={(e) => setTradeWeight(Number(e.target.value) || 0)}
                className="h-10 text-xs bg-background border-input font-bold text-foreground"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[11px] font-medium text-foreground">XRF Spectrometer Purity</label>
              <Select value={tradePurity} onValueChange={(val: any) => { if (typeof val === "string") setTradePurity(val) }}>
                <SelectTrigger className="h-10 text-xs bg-background border-input">
                  <SelectValue placeholder="Purity" />
                </SelectTrigger>
                <SelectContent className="bg-popover text-popover-foreground border-border text-xs">
                  <SelectItem value="24k">24K (99.9% Stamp)</SelectItem>
                  <SelectItem value="22k">22K (91.6% Stamp)</SelectItem>
                  <SelectItem value="18k">18K (75.0% Stamp)</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-semibold">Total Buyback Payout Amount</p>
              <p className="text-xl font-black text-primary">${calculatedPayout.toLocaleString()}</p>
            </div>
            <Dialog open={payoutModalOpen} onOpenChange={setPayoutModalOpen}>
              <DialogTrigger className="h-8 px-3 rounded-xl bg-primary text-primary-foreground font-bold text-xs hover:bg-primary/90">
                Issue Receipt
              </DialogTrigger>
              <DialogContent className="bg-popover text-popover-foreground border-border max-w-xs rounded-2xl">
                <DialogHeader>
                  <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary" /> Payout Receipt Created
                  </DialogTitle>
                </DialogHeader>

                <div className="p-3 rounded-xl bg-muted border border-border space-y-1.5 text-xs">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Gross Weight:</span>
                    <span className="font-bold text-foreground">{tradeWeight}g</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Tested Purity:</span>
                    <span className="font-bold text-primary">{tradePurity.toUpperCase()}</span>
                  </div>
                  <div className="flex justify-between border-t border-border pt-1">
                    <span className="font-semibold text-foreground">Cash Paid to Client:</span>
                    <span className="font-black text-primary">${calculatedPayout}</span>
                  </div>
                </div>

                <DialogFooter>
                  <Button onClick={() => setPayoutModalOpen(false)} className="w-full bg-primary text-primary-foreground text-xs">
                    Print Receipt & Close
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </CardContent>
      </Card>

      {/* 4. GIA Certificate Verification Lookup Tool */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" /> GIA Certificate Database Lookup
          </CardTitle>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="flex items-center gap-2">
            <Input
              value={giaQuery}
              onChange={(e) => setGiaQuery(e.target.value)}
              placeholder="Enter GIA Serial (e.g. GIA-2489102-X)..."
              className="h-10 text-xs bg-background border-input text-foreground font-mono"
            />
            <Button
              onClick={() => setGiaVerified(giaQuery.length > 5)}
              className="h-10 px-4 bg-primary text-primary-foreground text-xs font-semibold"
            >
              Verify
            </Button>
          </div>

          {giaVerified !== null && (
            <div className="p-3 rounded-xl bg-muted border border-border text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-foreground">Report Status:</span>
                <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-[10px] font-bold">
                  VERIFIED GIA RECORD
                </Badge>
              </div>
              <p className="text-muted-foreground">Serial: <span className="font-mono text-foreground font-bold">{giaQuery}</span> • 1.50 Ct Solitaire • VVS1 / D-Grade</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* 5. Live Orders & Reservations Table */}
      <Card className="bg-card text-card-foreground border-border shadow-sm overflow-hidden">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <Clock className="w-4 h-4 text-primary" /> Recent Store Reservations
            </CardTitle>
            <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
              Live Feed
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-0">
          <Table className="text-xs">
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead className="w-[100px]">Order ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Item</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {orders.map((o) => (
                <TableRow key={o.id}>
                  <TableCell className="font-mono font-bold text-primary">{o.id}</TableCell>
                  <TableCell className="font-medium text-foreground">{o.customer}</TableCell>
                  <TableCell className="text-muted-foreground truncate max-w-[120px]">{o.item}</TableCell>
                  <TableCell className="text-right font-bold text-foreground">{o.price}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
