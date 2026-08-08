"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog"
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from "@/components/ui/drawer"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Layers, MessageSquare, AlertTriangle, ChevronRight, SlidersHorizontal, Sparkles } from "lucide-react"

export function SheetsSection() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [sheetOpen, setSheetOpen] = useState(false)

  return (
    <div className="space-y-6">
      <Card className="bg-card text-card-foreground border-border shadow-sm">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold text-foreground flex items-center gap-2">
            <Layers className="w-4 h-4 text-primary" /> Bottom Sheets & Modals
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground">
            Native mobile overlays: swipeable bottom sheets, action dialogs & side drawers.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {/* 1. Swipeable Mobile Drawer (Bottom Sheet) */}
          <Drawer open={drawerOpen} onOpenChange={setDrawerOpen}>
            <DrawerTrigger>
              <Button className="w-full h-11 bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-semibold rounded-xl flex items-center justify-between px-4">
                <span className="flex items-center gap-2">
                  <MessageSquare className="w-4 h-4" /> Open Swipeable Bottom Sheet
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </DrawerTrigger>
            <DrawerContent className="bg-popover text-popover-foreground border-border max-w-md mx-auto">
              <DrawerHeader className="text-left">
                <div className="w-12 h-1.5 bg-muted rounded-full mx-auto mb-3" />
                <DrawerTitle className="text-base font-bold text-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" /> Quick Mobile Actions
                </DrawerTitle>
                <DrawerDescription className="text-xs text-muted-foreground">
                  Swipe down or tap close to dismiss this sheet.
                </DrawerDescription>
              </DrawerHeader>

              <div className="p-4 space-y-3">
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-card border border-border hover:border-primary text-xs text-card-foreground"
                >
                  <span className="font-semibold">Copy Direct Share Link</span>
                  <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/20">
                    URL
                  </Badge>
                </button>
                <button
                  onClick={() => setDrawerOpen(false)}
                  className="w-full flex items-center justify-between p-3 rounded-xl bg-card border border-border hover:border-primary text-xs text-card-foreground"
                >
                  <span className="font-semibold">Export Component Design Specs</span>
                  <Badge variant="outline" className="text-[10px] bg-primary/10 text-primary border-primary/20">
                    JSON
                  </Badge>
                </button>
              </div>

              <DrawerFooter>
                <DrawerClose>
                  <Button variant="outline" className="w-full h-10 border-border bg-secondary text-secondary-foreground text-xs">
                    Cancel
                  </Button>
                </DrawerClose>
              </DrawerFooter>
            </DrawerContent>
          </Drawer>

          {/* 2. Side Filter Sheet */}
          <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
            <SheetTrigger>
              <Button variant="outline" className="w-full h-11 border-border bg-secondary text-secondary-foreground hover:bg-secondary/80 text-xs font-semibold rounded-xl flex items-center justify-between px-4">
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-primary" /> Open Filter Drawer (Side)
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </SheetTrigger>
            <SheetContent className="bg-popover text-popover-foreground border-border w-full sm:max-w-xs">
              <SheetHeader>
                <SheetTitle className="text-base font-bold text-foreground">Filter Showcase</SheetTitle>
                <SheetDescription className="text-xs text-muted-foreground">
                  Select tags to refine component category preview.
                </SheetDescription>
              </SheetHeader>
              <div className="py-4 space-y-4">
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-foreground">Component Group</label>
                  <div className="flex flex-wrap gap-2">
                    {["Form Elements", "Action Controls", "Cards", "Modals", "Animations"].map((cat) => (
                      <span key={cat} className="px-3 py-1.5 rounded-xl bg-muted border border-border text-xs text-foreground hover:border-primary cursor-pointer">
                        {cat}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          {/* 3. Confirmation Dialog */}
          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger>
              <Button variant="ghost" className="w-full h-11 border border-destructive/20 bg-destructive/10 hover:bg-destructive/20 text-destructive text-xs font-semibold rounded-xl flex items-center justify-between px-4">
                <span className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" /> Trigger Confirmation Alert
                </span>
                <ChevronRight className="w-4 h-4" />
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-popover text-popover-foreground border-border max-w-xs rounded-2xl">
              <DialogHeader>
                <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" /> Confirm Reset?
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  This action will clear local component state and reset sliders to default.
                </DialogDescription>
              </DialogHeader>
              <DialogFooter className="flex gap-2 sm:justify-between pt-2">
                <Button variant="outline" onClick={() => setDialogOpen(false)} className="flex-1 h-9 text-xs border-border bg-secondary text-secondary-foreground">
                  Cancel
                </Button>
                <Button onClick={() => setDialogOpen(false)} className="flex-1 h-9 text-xs bg-destructive text-destructive-foreground">
                  Reset
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </CardContent>
      </Card>
    </div>
  )
}
