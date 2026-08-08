"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Input } from "@/components/ui/input"

import { Gem, TrendingUp, Sparkles, ShieldCheck, Scale, Award, ShoppingBag, ChevronRight, Check, Copy, Flame, Lock } from "lucide-react"

export function GoldJewelrySection() {
  // Gold Melt Calculator State
  const [weightGrams, setWeightGrams] = useState<number[]>([15])
  const [purity, setPurity] = useState("24k")

  // Engraving Drawer State
  const [ringSize, setRingSize] = useState("7")
  const [engravingText, setEngravingText] = useState("Forever Yours ❤️")
  const [isEngraveDrawerOpen, setIsEngraveDrawerOpen] = useState(false)
  const [giaDialogOpen, setGiaDialogOpen] = useState(false)
  const [copiedSerial, setCopiedSerial] = useState(false)

  // Price calculations based on live market rate
  const ratePerGram = purity === "24k" ? 72.5 : purity === "22k" ? 66.4 : 54.3
  const calculatedValue = Math.round(weightGrams[0] * ratePerGram * 100) / 100

  const handleCopySerial = () => {
    setCopiedSerial(true)
    setTimeout(() => setCopiedSerial(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* 1. Live Gold Rate Ticker & Market Rates */}
      <Card className="bg-card text-card-foreground border-border shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-28 h-28 bg-primary/10 rounded-full blur-2xl pointer-events-none" />
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-primary/15 text-primary flex items-center justify-center">
                <TrendingUp className="w-4 h-4" />
              </div>
              <div>
                <CardTitle className="text-base font-bold text-foreground">Live Gold Ticker</CardTitle>
                <CardDescription className="text-[11px] text-muted-foreground">Market Spot Price • Updated 1m ago</CardDescription>
              </div>
            </div>
            <Badge className="bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30 text-[10px] font-bold flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +1.8% Today
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="grid grid-cols-3 gap-2 text-center">
            <div className="p-2.5 rounded-xl bg-muted/60 border border-border">
              <p className="text-[10px] text-muted-foreground uppercase font-semibold">24K Pure Gold</p>
              <p className="text-sm font-black text-foreground mt-0.5">$72.50<span className="text-[9px] font-normal text-muted-foreground">/g</span></p>
            </div>
            <div className="p-2.5 rounded-xl bg-muted/60 border border-border">
              <p className="text-[10px] text-muted-foreground uppercase font-semibold">22K Crown Gold</p>
              <p className="text-sm font-black text-foreground mt-0.5">$66.40<span className="text-[9px] font-normal text-muted-foreground">/g</span></p>
            </div>
            <div className="p-2.5 rounded-xl bg-muted/60 border border-border">
              <p className="text-[10px] text-muted-foreground uppercase font-semibold">18K Fine Gold</p>
              <p className="text-sm font-black text-foreground mt-0.5">$54.30<span className="text-[9px] font-normal text-muted-foreground">/g</span></p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 2. Interactive Gold Melt & Trade-In Estimator */}
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
              <Scale className="w-4 h-4 text-primary" /> Gold Value Estimator
            </CardTitle>
            <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
              Live Rate
            </Badge>
          </div>
          <CardDescription className="text-xs text-muted-foreground">
            Calculate instant buyback & trade-in value for your gold.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Weight Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-foreground">Gold Weight (Grams)</span>
              <span className="text-primary font-bold">{weightGrams[0]} grams</span>
            </div>
            <Slider
              value={weightGrams}
              onValueChange={(val: any) => {
                if (Array.isArray(val)) setWeightGrams(val)
                else if (typeof val === "number") setWeightGrams([val])
              }}
              min={1}
              max={100}
              step={1}
              className="py-1"
            />
          </div>

          {/* Purity Selection & Result */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <div className="space-y-1">
              <label className="text-[11px] font-medium text-muted-foreground">Select Gold Purity</label>
              <Select value={purity} onValueChange={(val: any) => { if (typeof val === "string") setPurity(val) }}>
                <SelectTrigger className="h-10 text-xs bg-background border-input">
                  <SelectValue placeholder="Purity" />
                </SelectTrigger>
                <SelectContent className="bg-popover text-popover-foreground border-border text-xs">
                  <SelectItem value="24k">24K (99.9% Pure)</SelectItem>
                  <SelectItem value="22k">22K (91.6% Pure)</SelectItem>
                  <SelectItem value="18k">18K (75.0% Pure)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="p-3 rounded-xl bg-primary/10 border border-primary/30 text-center flex flex-col justify-center">
              <p className="text-[10px] text-muted-foreground uppercase font-semibold">Estimated Value</p>
              <p className="text-lg font-black text-primary">${calculatedValue.toLocaleString()}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 3. Featured Fine Jewelry Product Showcase */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-sm font-bold text-foreground flex items-center gap-1.5">
            <Gem className="w-4 h-4 text-primary" /> Royal Fine Jewelry Collection
          </h3>
          <span className="text-xs text-primary font-semibold hover:underline cursor-pointer">View All (42)</span>
        </div>

        {/* Product Card 1: Solitaire Ring */}
        <Card className="bg-card text-card-foreground border-border shadow-md overflow-hidden pt-0">
          <div className="relative h-52 w-full bg-muted overflow-hidden">
            <img
              src="/images/ring.png"
              alt="24K Solitaire Diamond Ring"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold shadow-md">
              24K Solid Gold
            </Badge>
            <Badge variant="outline" className="absolute top-3 right-3 bg-background/80 backdrop-blur-md text-foreground border-border text-[10px]">
              GIA Certified
            </Badge>
          </div>

          <CardContent className="p-4 space-y-3">
            <div>
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-foreground">Royal Solitaire Diamond Ring</h4>
                <span className="text-base font-black text-primary">$3,850</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">1.5 Carat VVS1 Diamond • 5.2g Pure 24K Gold Band</p>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              {/* Trigger Engraving Bottom Sheet */}
              <Drawer open={isEngraveDrawerOpen} onOpenChange={setIsEngraveDrawerOpen}>
                <DrawerTrigger className="w-full h-9 text-xs border border-border bg-secondary text-secondary-foreground rounded-xl font-semibold hover:bg-secondary/80 flex items-center justify-center">
                  Custom Engrave
                </DrawerTrigger>
                <DrawerContent className="bg-popover text-popover-foreground border-border max-w-md mx-auto">
                  <DrawerHeader className="text-left">
                    <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-3" />
                    <DrawerTitle className="text-base font-bold text-foreground flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-primary" /> Ring Sizer & Custom Engraving
                    </DrawerTitle>
                    <DrawerDescription className="text-xs text-muted-foreground">
                      Personalize your ring band before ordering.
                    </DrawerDescription>
                  </DrawerHeader>

                  <div className="p-4 space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Select Ring Size (US)</label>
                      <Select value={ringSize} onValueChange={(val: any) => { if (typeof val === "string") setRingSize(val) }}>
                        <SelectTrigger className="h-10 text-xs bg-background border-input">
                          <SelectValue placeholder="Size" />
                        </SelectTrigger>
                        <SelectContent className="bg-popover border-border text-xs">
                          {["Size 5", "Size 6", "Size 7", "Size 8", "Size 9", "Size 10"].map((s) => (
                            <SelectItem key={s} value={s.replace("Size ", "")}>
                              {s}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-foreground">Custom Laser Engraving</label>
                      <Input
                        value={engravingText}
                        onChange={(e) => setEngravingText(e.target.value)}
                        placeholder="Inside band message..."
                        className="h-10 text-xs bg-background border-input"
                      />
                    </div>

                    {/* Live Engraving Preview Box */}
                    <div className="p-3 rounded-xl bg-muted border border-border text-center space-y-1">
                      <p className="text-[10px] text-muted-foreground uppercase font-semibold">Band Engraving Preview</p>
                      <p className="text-sm font-serif italic text-primary tracking-widest font-semibold">"{engravingText}"</p>
                    </div>
                  </div>

                  <DrawerFooter>
                    <Button onClick={() => setIsEngraveDrawerOpen(false)} className="w-full bg-primary text-primary-foreground">
                      Save & Confirm Specification
                    </Button>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>

              {/* Trigger GIA Certificate Modal */}
              <Dialog open={giaDialogOpen} onOpenChange={setGiaDialogOpen}>
                <DialogTrigger className="w-full h-9 text-xs border border-border bg-secondary text-secondary-foreground rounded-xl font-semibold hover:bg-secondary/80 flex items-center justify-center">
                  GIA Certificate
                </DialogTrigger>
                <DialogContent className="bg-popover text-popover-foreground border-border max-w-xs rounded-2xl">
                  <DialogHeader>
                    <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-primary" /> Official GIA Certificate
                    </DialogTitle>
                    <DialogDescription className="text-xs text-muted-foreground">
                      Verified Gemological Institute of America Report
                    </DialogDescription>
                  </DialogHeader>

                  <div className="p-3 rounded-xl bg-muted border border-border space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Report No:</span>
                      <span className="font-mono font-bold text-foreground">GIA-2489102-X</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Carat Weight:</span>
                      <span className="font-semibold text-foreground">1.50 Ct</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Clarity / Color:</span>
                      <span className="font-semibold text-foreground">VVS1 / D-Grade</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted-foreground">Gold Purity:</span>
                      <span className="font-semibold text-primary">24K 99.9% Stamp</span>
                    </div>
                  </div>

                  <DialogFooter className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={handleCopySerial}
                      className="w-full h-9 text-xs border-border bg-secondary text-secondary-foreground"
                    >
                      {copiedSerial ? <Check className="w-3.5 h-3.5 mr-1" /> : <Copy className="w-3.5 h-3.5 mr-1" />}
                      {copiedSerial ? "Serial Copied" : "Copy GIA Serial"}
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            <Button className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold rounded-xl flex items-center justify-center gap-2">
              <ShoppingBag className="w-4 h-4" /> Reserve & Book Appointment
            </Button>
          </CardContent>
        </Card>

        {/* Product Card 2: Emerald Gold Necklace */}
        <Card className="bg-card text-card-foreground border-border shadow-md overflow-hidden pt-0">
          <div className="relative h-48 w-full bg-muted overflow-hidden">
            <img
              src="/images/necklace.png"
              alt="22K Emerald Gold Necklace"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold">
              22K Crown Gold
            </Badge>
          </div>
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-foreground">Imperial Emerald & Gold Necklace</h4>
              <span className="text-base font-black text-primary">$6,200</span>
            </div>
            <p className="text-xs text-muted-foreground">18.4g Solid 22K Gold • Hand-cut Colombian Emeralds</p>
            <Button variant="outline" className="w-full h-10 border-border bg-secondary text-secondary-foreground text-xs font-semibold mt-2">
              View Product Details <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </CardContent>
        </Card>

        {/* Product Card 3: Solid Gold Bangle */}
        <Card className="bg-card text-card-foreground border-border shadow-md overflow-hidden pt-0">
          <div className="relative h-48 w-full bg-muted overflow-hidden">
            <img
              src="/images/bangle.png"
              alt="24K Solid Gold Bangle"
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold">
              24K Pure Gold
            </Badge>
          </div>
          <CardContent className="p-4 space-y-2">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-foreground">Handcrafted Royal Gold Bangle</h4>
              <span className="text-base font-black text-primary">$4,400</span>
            </div>
            <p className="text-xs text-muted-foreground">24.0g Pure 99.9% Gold • Custom Fit Option</p>
            <Button variant="outline" className="w-full h-10 border-border bg-secondary text-secondary-foreground text-xs font-semibold mt-2">
              View Product Details <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 4. VIP Gold Vault & Loyalty Card */}
      <Card className="bg-primary text-primary-foreground border-primary/20 shadow-xl overflow-hidden relative p-5 rounded-3xl">
        <div className="flex justify-between items-center relative z-10">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5" />
            <span className="text-xs font-black uppercase tracking-wider">NgounlyJewelry Gold Vault</span>
          </div>
          <Badge variant="outline" className="bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30 text-[10px]">
            Gold Tier Member
          </Badge>
        </div>

        <div className="my-5 relative z-10">
          <p className="text-[11px] text-primary-foreground/80 uppercase font-medium">Physical Gold Vault Reserves</p>
          <p className="text-2xl font-black text-primary-foreground">48.50 Grams<span className="text-xs font-normal text-primary-foreground/80"> (~$3,516.25)</span></p>
        </div>

        <div className="flex gap-2 relative z-10">
          <Button size="sm" className="flex-1 bg-primary-foreground text-primary hover:bg-primary-foreground/90 text-xs font-bold h-9">
            Deposit Physical Gold
          </Button>
          <Button size="sm" variant="outline" className="flex-1 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-xs h-9">
            Request Vault Delivery
          </Button>
        </div>
      </Card>
    </div>
  )
}
