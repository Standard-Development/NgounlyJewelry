"use client";

import { useState } from "react";
import { InventoryItem, UserRole } from "@/lib/types";
import { formatUsd } from "@/lib/gold-calculations";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/table";
import { Package, Plus, MapPin, Truck, Gem, Image as ImageIcon, Camera } from "lucide-react";

interface InventoryShowcaseModuleProps {
  userRole: UserRole;
  inventory: InventoryItem[];
  setInventory: (items: InventoryItem[]) => void;
  deviceMode?: "desktop" | "mobile";
}

export function InventoryShowcaseModule({
  userRole,
  inventory,
  setInventory,
  deviceMode = "desktop",
}: InventoryShowcaseModuleProps) {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isBatchIntakeOpen, setIsBatchIntakeOpen] = useState(false);

  // New Item Form state
  const [nameKhmer, setNameKhmer] = useState("ចិញ្ចៀនមាស 18K ម៉ូតថ្មី");
  const [category, setCategory] = useState<any>("rings");
  const [metalType, setMetalType] = useState<any>("yellow_gold");
  const [purityKarat, setPurityKarat] = useState("18k");
  const [grossWeight, setGrossWeight] = useState(3.75); // 1 Chi
  const [netWeight, setNetWeight] = useState(3.5);
  const [laborFee, setLaborFee] = useState(25);
  const [baseCost, setBaseCost] = useState(280);
  const [fixedPrice, setFixedPrice] = useState(360);
  const [showcaseId, setShowcaseId] = useState("Showcase A (ទូ A)");
  const [trayId, setTrayId] = useState("Tray 1 (ថាស ១)");
  const [imageUrl, setImageUrl] = useState("https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80");

  // Handle local file upload (camera photo or gallery upload)
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === "string") {
          setImageUrl(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCreateItem = () => {
    const newItem: InventoryItem = {
      id: `J-${Math.floor(1000 + Math.random() * 9000)}`,
      barcode: `885091${Math.floor(100000 + Math.random() * 900000)}`,
      nameKhmer,
      nameEnglish: "Custom Gold Jewelry Item",
      category,
      demographic: "women",
      metalType,
      purityKarat,
      grossWeightGrams: grossWeight,
      netGoldWeightGrams: netWeight,
      laborFeeUsd: laborFee,
      baseCostUsd: baseCost,
      fixedPriceUsd: fixedPrice,
      showcaseId,
      trayId,
      stockStatus: "available",
      imageUrl: imageUrl || "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80",
    };

    setInventory([newItem, ...inventory]);
    setIsAddModalOpen(false);
  };

  // Helper to format clear showcase & tray location label (Pure Khmer)
  const formatLocationLabel = (showcase: string, tray: string) => {
    const sName = showcase.includes("Showcase A") || showcase.includes("ទូ A") ? "ទូ A" : "ទូ B";
    const tKhmer = tray.includes("ថាស ១") ? "ថាស ១" : tray.includes("ថាស ២") ? "ថាស ២" : tray.includes("ថាស ៣") ? "ថាស ៣" : "ថាស ៤";
    return `${sName} • ${tKhmer}`;
  };

  const isMobile = deviceMode === "mobile";

  return (
    <div className="space-y-4 pb-12">
      {/* Clean Header Banner - Pure Khmer, No Subtext */}
      <Card className="bg-card border-border shadow-sm p-3 space-y-2.5">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-foreground">ស្តុក & ថាសតាំងបង្ហាញ</h2>
        </div>

        {/* Mobile Optimized 1x2 Action Buttons (Grid 2 columns on mobile line) */}
        <div className="grid grid-cols-2 gap-2 w-full pt-2 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsBatchIntakeOpen(true)}
            className="text-xs font-semibold h-8 gap-1.5 w-full border-border"
          >
            <Truck className="w-3.5 h-3.5 text-primary" /> ទិញចូល
          </Button>

          <Button
            size="sm"
            onClick={() => setIsAddModalOpen(true)}
            className="text-xs font-bold h-8 gap-1.5 w-full"
          >
            <Plus className="w-3.5 h-3.5" /> បន្ថែមទំនិញ
          </Button>
        </div>
      </Card>

      {/* Responsive Inventory Listing */}
      <div className="space-y-3">
        <div className="flex items-center justify-between px-1">
          <h3 className="text-xs font-bold text-foreground">
            បញ្ជីគ្រឿងអលង្ការក្នុងស្តុក ({inventory.length} ទំនិញ)
          </h3>
        </div>

        {/* 1. Mobile Cards View with Photos (No useless outer card container) */}
        {isMobile ? (
          <div className="grid grid-cols-1 gap-3">
            {inventory.map((item) => (
              <Card key={item.id} className="bg-card border-border shadow-sm overflow-hidden">
                <CardHeader className="p-3 pb-2 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono font-bold text-xs bg-muted px-2 py-0.5 rounded-md text-foreground">
                        {item.id}
                      </span>
                      <Badge variant="outline" className="text-[10px] font-bold uppercase px-2 py-0 border-border">
                        {item.purityKarat}
                      </Badge>
                    </div>

                    {/* Explicit Display Table (Showcase) & Tray Location Badge */}
                    <Badge variant="secondary" className="text-[10px] font-bold gap-1 text-primary bg-primary/10 border-primary/20">
                      <MapPin className="w-3 h-3 text-primary" />
                      {formatLocationLabel(item.showcaseId, item.trayId)}
                    </Badge>
                  </div>

                  {/* Main Content with Photo Thumbnail */}
                  <div className="flex items-center gap-3 pt-1">
                    <div className="relative w-16 h-16 rounded-lg overflow-hidden bg-muted shrink-0 border border-border">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.nameKhmer}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <ImageIcon className="w-6 h-6" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 space-y-1">
                      <h4 className="text-xs font-bold text-foreground leading-snug line-clamp-2">
                        {item.nameKhmer}
                      </h4>
                      <div className="text-[11px] text-muted-foreground">
                        ទម្ងន់: <span className="font-bold text-foreground">{item.grossWeightGrams}g</span> • ថ្លៃជាង: <span className="font-bold text-foreground">${item.laborFeeUsd}</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="px-3 py-2 bg-muted/30 text-xs flex justify-between items-center border-t border-border/60">
                  <span className="text-[11px] text-muted-foreground font-semibold">តម្លៃលក់:</span>
                  <span className="font-black text-sm text-foreground">
                    {formatUsd(item.fixedPriceUsd)}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          /* 2. Desktop View with Photo Column */
          <Card className="bg-card border-border shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="border-b border-border">
                  <TableHead className="w-[60px] text-xs font-bold">រូបថត</TableHead>
                  <TableHead className="w-[90px] text-xs font-bold">កូដ/បារកូដ</TableHead>
                  <TableHead className="min-w-[200px] text-xs font-bold">ឈ្មោះគ្រឿងអលង្ការ</TableHead>
                  <TableHead className="text-xs font-bold">ទឹកមាស</TableHead>
                  <TableHead className="text-xs font-bold">ទម្ងន់ (g)</TableHead>
                  <TableHead className="min-w-[180px] text-xs font-bold">ទីតាំងទូ & ថាសតាំងបង្ហាញ</TableHead>
                  <TableHead className="text-xs font-bold">ថ្លៃជាង</TableHead>
                  <TableHead className="text-right text-xs font-bold">តម្លៃលក់ ($)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {inventory.map((item) => (
                  <TableRow key={item.id} className="hover:bg-muted/50">
                    <TableCell className="p-2">
                      <div className="w-10 h-10 rounded-md overflow-hidden bg-muted border border-border shrink-0">
                        {item.imageUrl ? (
                          <img src={item.imageUrl} alt={item.nameKhmer} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon className="w-5 h-5 m-auto text-muted-foreground" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-mono font-bold text-xs">{item.id}</TableCell>
                    <TableCell className="font-semibold text-xs leading-relaxed">{item.nameKhmer}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="text-[10px] uppercase">
                        {item.purityKarat}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-bold text-xs">{item.grossWeightGrams} g</TableCell>
                    <TableCell className="text-xs font-bold text-primary">
                      <Badge variant="secondary" className="text-[10px] gap-1">
                        <MapPin className="w-3 h-3" />
                        {formatLocationLabel(item.showcaseId, item.trayId)}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-xs font-semibold">${item.laborFeeUsd}</TableCell>
                    <TableCell className="text-right font-black text-xs text-foreground">
                      {formatUsd(item.fixedPriceUsd)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </div>

      {/* Modal: Register New Jewelry Item with Photo Upload */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="max-w-xs rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-foreground flex items-center gap-1.5">
              <Plus className="w-4 h-4 text-primary" /> ចុះបញ្ជីគ្រឿងអលង្ការថ្មី
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-2.5 py-1 text-xs">
            {/* Photo Preview & File Upload */}
            <div className="space-y-1">
              <label className="font-bold text-foreground block">រូបថតគ្រឿងអលង្ការ</label>
              <div className="flex items-center gap-2.5 bg-muted/50 border border-border p-2 rounded-xl">
                <div className="w-14 h-14 rounded-lg overflow-hidden bg-card border border-border shrink-0 flex items-center justify-center">
                  {imageUrl ? (
                    <img src={imageUrl} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <ImageIcon className="w-6 h-6 text-muted-foreground" />
                  )}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="relative">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="absolute inset-0 opacity-0 cursor-pointer w-full h-full z-10"
                    />
                    <Button variant="outline" size="sm" className="w-full text-xs h-7 gap-1 font-semibold border-border">
                      <Camera className="w-3.5 h-3.5 text-primary" /> ថត / ជ្រើសរើសរូបថត
                    </Button>
                  </div>
                  <Input
                    type="text"
                    placeholder="ឬ បញ្ចូល URL រូបថត..."
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="h-6 text-[10px]"
                  />
                </div>
              </div>
            </div>

            <div>
              <label className="font-bold text-foreground block mb-0.5">ឈ្មោះគ្រឿងអលង្ការ (ខ្មែរ)</label>
              <Input value={nameKhmer} onChange={(e) => setNameKhmer(e.target.value)} className="h-8 text-xs font-semibold" />
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <div>
                <label className="font-bold text-foreground block mb-0.5">ប្រភេទ</label>
                <Select value={category} onValueChange={(val) => val && setCategory(val as any)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="rings">ចិញ្ចៀន (Rings)</SelectItem>
                    <SelectItem value="necklaces">ខ្សែក (Necklaces)</SelectItem>
                    <SelectItem value="bracelets">កងដៃ/ខ្សែដៃ (Bracelets)</SelectItem>
                    <SelectItem value="earrings">ក្រវិល (Earrings)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label className="font-bold text-foreground block mb-0.5">ទឹកមាស</label>
                <Select value={purityKarat} onValueChange={(val) => val && setPurityKarat(val)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="24k">24K (មាសសុទ្ធ 99.99%)</SelectItem>
                    <SelectItem value="22k">22K (មាស 91.6%)</SelectItem>
                    <SelectItem value="18k">18K (មាស 75.0%)</SelectItem>
                    <SelectItem value="14k">14K (មាស 58.5%)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <div>
                <label className="font-bold text-foreground block mb-0.5 text-center">ទម្ងន់សរុប (g)</label>
                <Input type="number" value={grossWeight} onChange={(e) => setGrossWeight(parseFloat(e.target.value) || 0)} className="h-8 text-xs font-bold text-center" />
              </div>
              <div>
                <label className="font-bold text-foreground block mb-0.5 text-center">ថ្លៃជាង ($)</label>
                <Input type="number" value={laborFee} onChange={(e) => setLaborFee(parseFloat(e.target.value) || 0)} className="h-8 text-xs font-bold text-center" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-1.5">
              <div>
                <label className="font-bold text-foreground block mb-0.5">ទូ</label>
                <Select value={showcaseId} onValueChange={(val) => val && setShowcaseId(val)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Showcase A (ទូ A)">Showcase A (ទូ A)</SelectItem>
                    <SelectItem value="Showcase B (ទូ B)">Showcase B (ទូ B)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="font-bold text-foreground block mb-0.5">ថាស</label>
                <Select value={trayId} onValueChange={(val) => val && setTrayId(val)}>
                  <SelectTrigger className="h-8 text-xs"><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Tray 1 (ថាស ១)">Tray 1 (ថាស ១)</SelectItem>
                    <SelectItem value="Tray 2 (ថាស ២)">Tray 2 (ថាស ២)</SelectItem>
                    <SelectItem value="Tray 3 (ថាស ៣)">Tray 3 (ថាស ៣)</SelectItem>
                    <SelectItem value="Tray 4 (ថាស ៤)">Tray 4 (ថាស ៤)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-1.5">
            <Button variant="outline" size="sm" onClick={() => setIsAddModalOpen(false)} className="text-xs">
              បោះបង់
            </Button>
            <Button size="sm" onClick={handleCreateItem} className="text-xs font-bold">
              រក្សាទុកទំនិញ
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
