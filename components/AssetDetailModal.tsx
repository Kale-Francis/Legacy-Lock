"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { useDemo } from "@/lib/demo-store"
import { Copy, Check, Trash2, ExternalLink, QrCode, Users, Heart } from "lucide-react"
import type { DigitalAsset } from "@/lib/demo-store"

interface AssetDetailModalProps {
  asset: DigitalAsset
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function AssetDetailModal({ asset, open, onOpenChange }: AssetDetailModalProps) {
  const { vault, updateAsset, removeAsset } = useDemo()
  const [copied, setCopied] = useState(false)
  const [charityAllocation, setCharityAllocation] = useState(asset.charityAllocation)

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleCharityUpdate = (value: number[]) => {
    const newValue = value[0]
    setCharityAllocation(newValue)
    updateAsset(asset.id, { charityAllocation: newValue })
  }

  const handleRemove = () => {
    removeAsset(asset.id)
    onOpenChange(false)
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const getTypeBadge = (type: string) => {
    const badges: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
      hot_wallet: { label: "Hot Wallet", variant: "default" },
      exchange: { label: "Exchange", variant: "secondary" },
      cold_storage: { label: "Cold Storage", variant: "outline" },
      nft_collection: { label: "NFT Collection", variant: "default" },
    }
    return badges[type] || { label: type, variant: "default" }
  }

  const typeBadge = getTypeBadge(asset.type)

  // Simple QR code placeholder - replace with actual QR code library (qrcode.react)
  const generateQRCode = (text: string) => {
    // This is a placeholder - in production, use qrcode.react or similar
    // For now, generate a simple SVG-based QR-like pattern
    const size = 200
    const blocks = 20
    const blockSize = size / blocks
    
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}"><rect width="${size}" height="${size}" fill="white"/>`
    
    // Generate a simple pattern based on the address
    for (let i = 0; i < blocks; i++) {
      for (let j = 0; j < blocks; j++) {
        const hash = (i * blocks + j) % text.length
        const charCode = text.charCodeAt(hash)
        if (charCode % 2 === 0) {
          svg += `<rect x="${i * blockSize}" y="${j * blockSize}" width="${blockSize}" height="${blockSize}" fill="black"/>`
        }
      }
    }
    
    svg += `</svg>`
    return `data:image/svg+xml;base64,${btoa(svg)}`
  }

  const displayAddress = asset.address || asset.exchangeName || "N/A"

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-start gap-4">
            <div className="text-5xl">{asset.icon || "●"}</div>
            <div className="flex-1">
              <DialogTitle className="text-2xl font-bold mb-2">{asset.name}</DialogTitle>
              <DialogDescription className="flex items-center gap-2">
                <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>
                {asset.chain && <span className="text-sm">• {asset.chain} Network</span>}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 mt-6">
          {/* Current Value */}
          <div className="p-4 bg-primary/10 border border-primary/30 rounded-lg">
            <Label className="text-sm text-foreground/70 mb-1">Current Value</Label>
            <div className="text-3xl font-bold text-primary">{formatCurrency(asset.currentValue)}</div>
          </div>

          {/* Address/Exchange Info */}
          <div>
            <Label className="text-base font-semibold mb-2 block">
              {asset.type === "exchange" ? "Exchange Name" : "Address"}
            </Label>
            <div className="flex items-center gap-2 p-3 bg-background border border-border rounded-lg">
              <code className="flex-1 text-sm font-mono break-all">{displayAddress}</code>
              <Button
                variant="outline"
                size="icon"
                onClick={() => copyToClipboard(displayAddress)}
                className="flex-shrink-0"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              </Button>
              {asset.address && (
                <Button variant="outline" size="icon" className="flex-shrink-0" asChild>
                  <a
                    href={`https://etherscan.io/address/${asset.address}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>

          {/* QR Code */}
          {asset.address && (
            <div>
              <Label className="text-base font-semibold mb-2 block">QR Code</Label>
              <div className="flex justify-center p-4 bg-background border border-border rounded-lg">
                <img
                  src={generateQRCode(asset.address)}
                  alt="QR Code"
                  className="w-48 h-48 border border-border rounded"
                />
              </div>
            </div>
          )}

          {/* Heirs */}
          <div>
            <Label className="text-base font-semibold mb-3 block flex items-center gap-2">
              <Users className="w-4 h-4" />
              Heirs Who Will Receive This Asset
            </Label>
            {vault.heirs.length > 0 ? (
              <div className="space-y-2">
                {vault.heirs.map((heir) => (
                  <div
                    key={heir.id}
                    className="p-3 bg-card/50 border border-border rounded-lg flex items-center justify-between"
                  >
                    <div>
                      <p className="font-semibold">{heir.name}</p>
                      <p className="text-sm text-foreground/60">{heir.email}</p>
                    </div>
                    <Badge variant="outline">{heir.sharePercentage}%</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <div className="p-4 bg-muted/50 border border-border rounded-lg text-center text-foreground/60">
                No heirs configured yet.{" "}
                <a href="/heirs" className="text-primary hover:underline">
                  Add heirs
                </a>{" "}
                to your vault.
              </div>
            )}
          </div>

          {/* Charity Allocation */}
          <div className="border-t border-border pt-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label className="text-base font-semibold flex items-center gap-2">
                  <Heart className="w-4 h-4" />
                  Charity Allocation
                </Label>
                <span className="text-primary font-bold text-lg">{charityAllocation}%</span>
              </div>
              <p className="text-sm text-foreground/70">
                Allocate {charityAllocation}% of this asset to charity/orphanage on trigger
              </p>
              <Slider
                value={[charityAllocation]}
                onValueChange={handleCharityUpdate}
                max={100}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-foreground/60">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>

          {/* Remove Asset */}
          <div className="border-t border-border pt-6">
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" className="w-full border-red-500/50 text-red-500 hover:bg-red-500/10">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove Protection
                </Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Remove Asset Protection?</AlertDialogTitle>
                  <AlertDialogDescription>
                    Are you sure you want to remove protection for {asset.name}? This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleRemove} className="bg-red-500 hover:bg-red-600">
                    Remove
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
