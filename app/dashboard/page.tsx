"use client"

import { useState } from "react"

import ProtectedLayout from "@/components/protected-layout"
import { useAuth } from "@/lib/auth-context"
import { useDemo } from "@/lib/demo-store"
import { useConfetti } from "@/components/confetti"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import AddAssetModal from "@/components/AddAssetModal"
import Link from "next/link"
import { ArrowRight, Lock, Users, Shield, CheckCircle, Zap, Clock, Heart, Wallet, Plus, TrendingUp, Eye } from "lucide-react"

export default function DashboardPage() {
  const { user } = useAuth()
  const { vault, recordCheckIn, triggerEmergency } = useDemo()
  const { triggerConfetti } = useConfetti()
  const [checkInMessage, setCheckInMessage] = useState("")
  const [showAddAssetModal, setShowAddAssetModal] = useState(false)

  const handleCheckIn = () => {
    recordCheckIn()
    triggerConfetti()
    setCheckInMessage("✓ You're alive! Your assets remain secure.")
    setTimeout(() => setCheckInMessage(""), 3000)
  }

  const handleEmergency = () => {
    triggerEmergency()
    setCheckInMessage("🚨 Emergency triggered! Heirs can now reconstruct your seed phrase.")
    setTimeout(() => setCheckInMessage(""), 4000)
  }

  const daysUntilCheck = vault.lastCheckIn
    ? Math.floor((Date.now() - vault.lastCheckIn.getTime()) / (1000 * 60 * 60 * 24))
    : null

  const stats = [
    {
      label: "Digital Assets",
      value: vault.assets.length.toString(),
      icon: Wallet,
      color: "from-purple-500/20 to-purple-500/0",
    },
    {
      label: "Heirs Configured",
      value: vault.heirs.length.toString(),
      icon: Users,
      color: "from-cyan-500/20 to-cyan-500/0",
    },
    {
      label: "Last Check-in",
      value: daysUntilCheck !== null ? `${daysUntilCheck}d ago` : "Never",
      icon: Clock,
      color: "from-emerald-500/20 to-emerald-500/0",
    },
  ]

  const totalPortfolioValue = vault.assets.reduce((sum, asset) => sum + asset.currentValue, 0)

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value)
  }

  const features = [
    {
      title: "Add Your First Wallet",
      description:
        "Secure your cryptocurrency with 3-Person-Lock technology. Your seed phrase is split into encrypted pieces.",
      icon: Lock,
      href: "/wallet",
      badge: "Getting Started",
    },
    {
      title: "Configure Heirs",
      description:
        "Designate who gets access to your assets. They'll only receive them when you miss check-ins or emergency triggers.",
      icon: Users,
      href: "/heirs",
      badge: "Next Step",
    },
  ]

  const securityFeatures = [
    { title: "3-Person-Lock", desc: "Seed split into 5 pieces - you keep 3, distribute 2", icon: Shield },
    { title: "Emergency Mode", desc: "3-day timer with instant access for emergency contacts", icon: Zap },
    { title: "Monthly Check-ins", desc: "Confirm you're alive to keep assets locked and safe", icon: CheckCircle },
  ]

  return (
    <ProtectedLayout>
      <div className="min-h-screen bg-background">
        {/* Header Section */}
        <div className="border-b border-border/50 bg-gradient-to-br from-background via-background to-primary/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8">
              <p className="text-primary text-sm font-semibold tracking-widest uppercase mb-2">Welcome Back</p>
              <h1 className="text-4xl sm:text-5xl font-bold text-foreground mb-3">{user?.name}</h1>
              <p className="text-foreground/60 text-lg">
                Your LegacyLock is secure • Plan:{" "}
                <span className="text-primary font-semibold capitalize">{user?.plan}</span>
              </p>
            </div>

            {checkInMessage && (
              <div className="mb-6 p-4 bg-primary/20 border border-primary/50 rounded-lg text-primary font-semibold">
                {checkInMessage}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              <Button onClick={handleCheckIn} className="bg-emerald-500 text-white hover:bg-emerald-600 text-base py-6">
                <Heart className="w-5 h-5 mr-2" />
                I'm Alive (Check-in)
              </Button>
              <Button
                onClick={handleEmergency}
                variant="outline"
                className="border-red-500/50 text-red-500 hover:bg-red-500/10 text-base py-6 bg-transparent"
              >
                🚨 Emergency Mode (39 Days)
              </Button>
              <Button
                variant="outline"
                className="border-primary text-primary hover:bg-primary/10 text-base py-6 bg-transparent"
                disabled
              >
                View Recovery (Demo)
              </Button>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stats.map((stat, idx) => {
                const Icon = stat.icon
                return (
                  <div
                    key={idx}
                    className={`relative overflow-hidden rounded-xl border border-border/50 bg-gradient-to-br ${stat.color} backdrop-blur-sm p-6 group hover:border-primary/50 transition-all duration-300`}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-primary/5 to-transparent pointer-events-none" />
                    <div className="relative flex items-center justify-between">
                      <div>
                        <p className="text-foreground/60 text-sm font-medium mb-2">{stat.label}</p>
                        <p className="text-3xl sm:text-4xl font-bold text-primary">{stat.value}</p>
                      </div>
                      <Icon className="w-10 h-10 text-primary/30 group-hover:text-primary/50 transition-colors" />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Getting Started Section */}
          <div className="mb-16">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 bg-primary rounded-full" />
              <h2 className="text-2xl sm:text-3xl font-bold">Getting Started</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, idx) => {
                const Icon = feature.icon
                return (
                  <div
                    key={idx}
                    className="group relative overflow-hidden rounded-xl border border-border/50 bg-card/40 backdrop-blur-sm transition-all duration-300 hover:border-primary/50 hover:bg-card/60 p-8"
                  >
                    <div className="absolute -inset-px bg-gradient-to-r from-primary/0 via-primary/0 to-primary/0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none rounded-xl blur" />

                    <div className="relative">
                      <div className="flex items-start justify-between mb-4">
                        <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center group-hover:from-primary/30 group-hover:to-primary/10 transition-colors">
                          <Icon className="w-7 h-7 text-primary" />
                        </div>
                        <span className="px-3 py-1 bg-primary/15 text-primary text-xs font-semibold rounded-full uppercase tracking-wider">
                          {feature.badge}
                        </span>
                      </div>

                      <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                        {feature.title}
                      </h3>
                      <p className="text-foreground/70 mb-6 leading-relaxed">{feature.description}</p>

                      <Link href={feature.href}>
                        <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 group/btn">
                          Get Started
                          <ArrowRight className="w-4 h-4 ml-2 group-hover/btn:translate-x-1 transition-transform" />
                        </Button>
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Your Protected Assets Section */}
          <div className="mb-16">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <div className="h-8 w-1 bg-primary rounded-full" />
                <h2 className="text-2xl sm:text-3xl font-bold">Your Protected Assets</h2>
              </div>
              <Button
                onClick={() => setShowAddAssetModal(true)}
                className="bg-primary text-primary-foreground hover:opacity-90"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add Digital Asset
              </Button>
            </div>

            {vault.assets.length > 0 ? (
              <>
                <div className="mb-6 p-6 bg-gradient-to-br from-primary/10 via-background to-background border border-primary/30 rounded-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-foreground/70 mb-1">Total Portfolio Value</p>
                      <p className="text-4xl font-bold text-primary">{formatCurrency(totalPortfolioValue)}</p>
                    </div>
                    <TrendingUp className="w-12 h-12 text-primary/30" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vault.assets.slice(0, 6).map((asset) => {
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

                    return (
                      <Card key={asset.id} className="p-4 bg-card/50 border-border hover:border-primary/50 transition-all">
                        <div className="flex items-start justify-between mb-3">
                          <div className="text-3xl">{asset.icon || "●"}</div>
                          <Badge variant={typeBadge.variant}>{typeBadge.label}</Badge>
                        </div>
                        <h3 className="font-bold mb-1 text-lg">{asset.name}</h3>
                        {asset.chain && <p className="text-xs text-foreground/60 mb-2">{asset.chain} Network</p>}
                        <p className="text-xl font-bold text-primary mb-3">{formatCurrency(asset.currentValue)}</p>
                        <Link href="/dashboard/assets">
                          <Button variant="outline" size="sm" className="w-full">
                            <Eye className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                        </Link>
                      </Card>
                    )
                  })}
                </div>

                {vault.assets.length > 6 && (
                  <div className="mt-6 text-center">
                    <Link href="/dashboard/assets">
                      <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                        View All {vault.assets.length} Assets
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </Link>
                  </div>
                )}
              </>
            ) : (
              <Card className="p-12 bg-card/50 border-border text-center">
                <Wallet className="w-16 h-16 text-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">No Assets Protected Yet</h3>
                <p className="text-foreground/70 mb-6 max-w-md mx-auto">
                  Start protecting your digital assets by adding your first wallet, exchange account, or NFT
                  collection.
                </p>
                <Button onClick={() => setShowAddAssetModal(true)} className="bg-primary text-primary-foreground hover:opacity-90">
                  <Plus className="w-5 h-5 mr-2" />
                  Add Digital Asset
                </Button>
              </Card>
            )}
          </div>

          {/* Security Features Section */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-8">
              <div className="h-8 w-1 bg-primary rounded-full" />
              <h2 className="text-2xl sm:text-3xl font-bold">Your Security Features</h2>
            </div>

            <div className="relative overflow-hidden rounded-xl border border-primary/30 bg-gradient-to-br from-primary/10 via-background to-background p-8 sm:p-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none" />

              <div className="grid md:grid-cols-3 gap-8">
                {securityFeatures.map((feature, idx) => {
                  const Icon = feature.icon
                  return (
                    <div key={idx} className="relative">
                      <div className="flex gap-4">
                        <div className="flex-shrink-0">
                          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                            <Icon className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <div>
                          <h4 className="font-semibold text-foreground mb-2">{feature.title}</h4>
                          <p className="text-sm text-foreground/70 leading-relaxed">{feature.desc}</p>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="relative overflow-hidden rounded-xl border border-border/50 bg-gradient-to-br from-background to-primary/5 p-8 sm:p-12 text-center">
            <div className="absolute inset-0 -z-10">
              <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
              <div className="absolute bottom-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
            </div>

            <div className="relative max-w-2xl mx-auto">
              <h3 className="text-2xl sm:text-3xl font-bold mb-4">Ready to Secure Your Legacy?</h3>
              <p className="text-foreground/70 mb-8 text-lg">
                Set up your first wallet and designate your heirs. It takes just 5 minutes and protects your digital
                assets forever.
              </p>
              <Link href="/wallet">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-base font-semibold">
                  Start Setup <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <AddAssetModal open={showAddAssetModal} onOpenChange={setShowAddAssetModal} />
    </ProtectedLayout>
  )
}
