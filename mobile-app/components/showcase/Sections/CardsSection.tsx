"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Wifi, Copy, Check, Play, Pause, SkipForward, SkipBack, Heart, Flame, Footprints, Activity, Sparkles } from "lucide-react"

export function CardsSection() {
  const [copiedCard, setCopiedCard] = useState(false)
  const [isPlaying, setIsPlaying] = useState(true)
  const [isLikedTrack, setIsLikedTrack] = useState(true)

  const handleCopyCard = () => {
    setCopiedCard(true)
    setTimeout(() => setCopiedCard(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* 1. Preset Credit/Wallet Card */}
      <div className="relative group">
        <motion.div
          whileHover={{ scale: 1.01 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          className="w-full bg-primary text-primary-foreground p-5 rounded-3xl border border-primary/20 shadow-xl overflow-hidden relative"
        >
          {/* Top row */}
          <div className="flex justify-between items-center relative z-10">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary-foreground/90" />
              <span className="text-sm font-black tracking-widest uppercase">Preset Card</span>
            </div>
            <Wifi className="w-5 h-5 text-primary-foreground/80 rotate-90" />
          </div>

          {/* Balance & Chip */}
          <div className="my-6 relative z-10 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-medium text-primary-foreground/80 uppercase tracking-wider">Available Balance</p>
              <p className="text-2xl font-black tracking-tight">$14,850.50</p>
            </div>
            <div className="w-10 h-8 rounded-lg bg-primary-foreground/20 border border-primary-foreground/30 flex items-center justify-center">
              <div className="w-6 h-5 border border-primary-foreground/40 rounded-sm" />
            </div>
          </div>

          {/* Card Number & Expiry */}
          <div className="relative z-10 flex items-center justify-between pt-2 border-t border-primary-foreground/20 text-xs">
            <div>
              <p className="font-mono text-primary-foreground/90 tracking-wider">•••• •••• •••• 8842</p>
              <p className="text-[10px] text-primary-foreground/80 font-medium">EXPIRES 08/29</p>
            </div>
            <button
              onClick={handleCopyCard}
              className="p-2 rounded-xl bg-primary-foreground/15 hover:bg-primary-foreground/25 transition text-primary-foreground flex items-center gap-1.5 text-[10px] font-medium"
            >
              {copiedCard ? (
                <>
                  <Check className="w-3.5 h-3.5" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" /> Copy
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>

      {/* 2. Preset Media Player Widget */}
      <Card className="bg-card text-card-foreground border-border shadow-sm overflow-hidden">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl bg-primary text-primary-foreground flex items-center justify-center shadow-md">
              <Activity className="w-7 h-7 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between">
                <Badge className="text-[9px] bg-primary/10 text-primary border-primary/20">Now Playing</Badge>
                <button onClick={() => setIsLikedTrack(!isLikedTrack)} className="text-muted-foreground hover:text-destructive">
                  <Heart className={`w-4 h-4 ${isLikedTrack ? "fill-destructive text-destructive" : ""}`} />
                </button>
              </div>
              <p className="text-sm font-bold text-foreground truncate mt-0.5">Preset Crimson Audio</p>
              <p className="text-xs text-muted-foreground truncate">Base Luma Stream</p>
            </div>
          </div>

          {/* Track timeline progress */}
          <div className="space-y-1">
            <Progress value={45} className="h-1.5 bg-muted" />
            <div className="flex justify-between text-[10px] text-muted-foreground font-mono">
              <span>1:42</span>
              <span>3:45</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-6 pt-1">
            <button className="text-muted-foreground hover:text-foreground transition">
              <SkipBack className="w-5 h-5" />
            </button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md"
            >
              {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
            </motion.button>
            <button className="text-muted-foreground hover:text-foreground transition">
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </CardContent>
      </Card>

      {/* 3. Fitness Activity & User Stack */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Fitness Card */}
        <Card className="bg-card text-card-foreground border-border shadow-sm p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-primary">
              <Flame className="w-4 h-4" />
              <span className="text-xs font-bold text-foreground">Daily Target</span>
            </div>
            <span className="text-[10px] text-muted-foreground font-mono">8,420 / 10k</span>
          </div>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Footprints className="w-3.5 h-3.5 text-primary" />
              <Progress value={84} className="h-2 bg-muted" />
            </div>
            <p className="text-[11px] text-muted-foreground">84% of daily movement achieved</p>
          </div>
        </Card>

        {/* Active Avatars Stack */}
        <Card className="bg-card text-card-foreground border-border shadow-sm p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-foreground">Active Collaborators</span>
            <Badge variant="outline" className="text-[9px] border-primary/30 text-primary bg-primary/10">
              +12 Online
            </Badge>
          </div>
          <div className="flex items-center -space-x-2 pt-1">
            <Avatar className="w-8 h-8 border-2 border-background">
              <AvatarImage src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback>SJ</AvatarFallback>
            </Avatar>
            <Avatar className="w-8 h-8 border-2 border-background">
              <AvatarImage src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback>AK</AvatarFallback>
            </Avatar>
            <Avatar className="w-8 h-8 border-2 border-background">
              <AvatarImage src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face" />
              <AvatarFallback>ML</AvatarFallback>
            </Avatar>
            <div className="w-8 h-8 rounded-full bg-primary/20 border-2 border-background text-[10px] font-bold text-primary flex items-center justify-center">
              +9
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}
