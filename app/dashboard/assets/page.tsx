"use client"

import { useState, useEffect } from "react"
import ProtectedLayout from "@/components/protected-layout"
import { useDemo } from "@/lib/demo-store"
import { useConfetti } from "@/components/confetti"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import AddAssetModal from "@/components/AddAssetModal"
import AssetDetailModal from "@/components/AssetDetailModal"
import {
  Plus,
  Wallet,
  TrendingUp,
  Eye,
  Trash2,
  RefreshCw,
  Search,
  Grid3x3,
  List,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import type { DigitalAsset } from "@/lib/demo-store"

export default function AssetsPage() {
  const { vault } = useDemo()
  const [showAddModal, setShowAddModal] = useState(false)
  const [selectedAsset, setSelectedAsset] = useState<DigitalAsset | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [searchQuery, setSearchQuery] = useState("")
  const [totalValue, setTotalValue] = useState(0)
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Calculate total portfolio value
  useEffect(() => {
    const total = vault.assets.reduce((sum, asset) => sum + asset.currentValue, 0)
    setTotalValue(total)
  }, [vault.assets])

  // Auto-refresh balances every 60 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      refreshBalances()
    }, 60000) // 60 seconds

    return () => clearInterval(interval)
  }, [])

  // Refresh on window focus
  useEffect(() => {
    const handleFocus = () => {
      refreshBalances()
    }
    window.addEventListener("focus", handleFocus)
    return () => window.removeEventListener("focus", handleFocus)
  }, [])

  const refreshBalances = async () => {
    setIsRefreshing(true)
    // Mock refresh - in production, call actual APIs
    setTimeout(() => {
      setIsRefreshing(false)
    }, 1000)
  }

  const filteredAssets = vault.assets.filter((asset) => {
    const query = searchQuery.toLowerCase()
    return (
      asset.name.toLowerCase().includes(query) ||
      asset.type.toLowerCase().includes(query) ||
      asset.chain?.toLowerCase().includes(query) ||
      asset.address?.toLowerCase().includes(query)
    )
  })

  const getTypeBadge = (type: string) => {
    const badges: Record<string, { label: string; variant: "default" | "secondary" | "outline" }> = {
      hot_wallet: { label: "Hot Wallet", variant: "default" },
      exchange: { label: "Exchange", variant: "secondary" },
      cold_storage: { label: "Cold Storage", variant: "outline" },
      nft_collection: { label: "NFT Collection", variant: "default" },
    }
    return badges[type] || { label: type, variant: "default" }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  return (
    <ProtectedLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-bold mb-2">Your Protected Assets</h1>
            <p className="text-foreground/70">
              {vault.assets.length} asset{vault.assets.length !== 1 ? "s" : ""} protected • Total Value:{" "}
              <span className="text-primary font-bold text-lg">{formatCurrency(totalValue)}</span>
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              onClick={refreshBalances}
              disabled={isRefreshing}
              variant="outline"
              className="border-primary text-primary hover:bg-primary/10"
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? "animate-spin" : ""}`} />
              Refresh
            </Button>
            <Button
              onClick={() => setShowAddModal(true)}
              className="bg-primary text-primary-foreground hover:opacity-90 px-6"
            >
              <Plus className="w-5 h-5 mr-2" />
              Add Digital Asset
            </Button>
          </div>
        </div>

        {/* Search and View Toggle */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-foreground/50" />
            <Input
              placeholder="Search assets by name, type, or address..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setViewMode("grid")}
              variant={viewMode === "grid" ? "default" : "outline"}
              size="icon"
            >
              <Grid3x3 className="w-4 h-4" />
            </Button>
            <Button
              onClick={() => setViewMode("list")}
              variant={viewMode === "list" ? "default" : "outline"}
              size="icon"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Assets Grid/List */}
        {filteredAssets.length > 0 ? (
          <div
            className={
              viewMode === "grid"
                ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                : "space-y-4"
            }
          >
            {filteredAssets.map((asset) => {
              const typeBadge = getTypeBadge(asset.type)
              return (
                <Card
                  key={asset.id}
                  className={`p-6 bg-card/50 border-border hover:border-primary/50 transition-all cursor-pointer group ${
                    viewMode === "list" ? "flex items-center gap-4" : ""
                  }`}
                  onClick={() => setSelectedAsset(asset)}
                >
                  {viewMode === "grid" ? (
                    <>
                      <div className="flex items-start justify-between mb-4">
                        <div className="text-4xl">{asset.icon || "●"}</div>
                        <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>
                      </div>
                      <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                        {asset.name}
                      </h3>
                      {asset.chain && (
                        <p className="text-sm text-foreground/60 mb-2">{asset.chain} Network</p>
                      )}
                      <div className="flex items-baseline gap-2 mb-4">
                        <TrendingUp className="w-4 h-4 text-primary" />
                        <span className="text-2xl font-bold text-primary">
                          {formatCurrency(asset.currentValue)}
                        </span>
                      </div>
                      {asset.charityAllocation > 0 && (
                        <p className="text-xs text-foreground/60 mb-4">
                          💝 {asset.charityAllocation}% allocated to charity
                        </p>
                      )}
                      <div className="flex gap-2 mt-4">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={(e) => {
                            e.stopPropagation()
                            setSelectedAsset(asset)
                          }}
                        >
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </Button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="text-3xl">{asset.icon || "●"}</div>
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="text-lg font-bold group-hover:text-primary transition-colors">
                            {asset.name}
                          </h3>
                          <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>
                          {asset.chain && (
                            <span className="text-sm text-foreground/60">• {asset.chain}</span>
                          )}
                        </div>
                        {asset.address && (
                          <p className="text-xs text-foreground/50 font-mono mb-2 truncate max-w-md">
                            {asset.address}
                          </p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="flex items-baseline gap-2 mb-2">
                          <TrendingUp className="w-4 h-4 text-primary" />
                          <span className="text-xl font-bold text-primary">
                            {formatCurrency(asset.currentValue)}
                          </span>
                        </div>
                        {asset.charityAllocation > 0 && (
                          <p className="text-xs text-foreground/60">💝 {asset.charityAllocation}% charity</p>
                        )}
                      </div>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation()
                          setSelectedAsset(asset)
                        }}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                    </>
                  )}
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="p-12 bg-card/50 border-border text-center">
            <Wallet className="w-16 h-16 text-foreground/30 mx-auto mb-4" />
            <h3 className="text-xl font-bold mb-2">No Assets Protected Yet</h3>
            <p className="text-foreground/70 mb-6 max-w-md mx-auto">
              Start protecting your digital assets by adding your first wallet, exchange account, or NFT
              collection.
            </p>
            <Button onClick={() => setShowAddModal(true)} className="bg-primary text-primary-foreground hover:opacity-90">
              <Plus className="w-5 h-5 mr-2" />
              Add Your First Asset
            </Button>
          </Card>
        )}

        <AddAssetModal open={showAddModal} onOpenChange={setShowAddModal} />
        {selectedAsset && (
          <AssetDetailModal asset={selectedAsset} open={!!selectedAsset} onOpenChange={() => setSelectedAsset(null)} />
        )}
      </div>
    </ProtectedLayout>
  )
}
