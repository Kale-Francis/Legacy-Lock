"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import { useDemo } from "@/lib/demo-store"
import { useConfetti } from "@/components/confetti"
import { useRouter } from "next/navigation"
import {
  Wallet,
  Exchange,
  Lock,
  Copy,
  Check,
  ExternalLink,
  ArrowRight,
  QrCode,
  AlertCircle,
} from "lucide-react"
import type { DigitalAsset } from "@/lib/demo-store"

interface AddAssetModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export default function AddAssetModal({ open, onOpenChange }: AddAssetModalProps) {
  const { addAsset, vault } = useDemo()
  const { triggerConfetti } = useConfetti()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("hot")
  const [charityAllocation, setCharityAllocation] = useState(0)

  // Hot wallet / Exchange / NFT form state
  const [hotWalletAddress, setHotWalletAddress] = useState("")
  const [hotWalletName, setHotWalletName] = useState("")
  const [detectedChain, setDetectedChain] = useState<string | null>(null)
  const [exchangeName, setExchangeName] = useState("")
  const [exchangeApiKey, setExchangeApiKey] = useState("")
  const [nftAddress, setNftAddress] = useState("")
  const [nftName, setNftName] = useState("")
  const [loading, setLoading] = useState(false)

  const detectChain = (address: string): string | null => {
    if (!address) return null
    const addr = address.toLowerCase()
    if (addr.startsWith("0x") && addr.length === 42) {
      // Ethereum-like address - detect by common patterns or let user choose
      return "ETH"
    }
    if (addr.startsWith("bc1") || addr.startsWith("1") || addr.startsWith("3")) {
      return "BTC"
    }
    if (addr.length >= 32 && addr.length <= 44 && !addr.startsWith("0x")) {
      return "SOL"
    }
    return "ETH" // Default to ETH
  }

  const fetchMockBalance = async (address: string, chain: string): Promise<number> => {
    // Mock API call - in production, use Alchemy/Covalent
    return new Promise((resolve) => {
      setTimeout(() => {
        const baseValue = Math.random() * 50000 + 1000
        resolve(parseFloat(baseValue.toFixed(2)))
      }, 1000)
    })
  }

  const handleHotWalletSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!hotWalletAddress || !hotWalletName) return

    setLoading(true)
    const chain = detectChain(hotWalletAddress) || "ETH"
    setDetectedChain(chain)

    try {
      const balance = await fetchMockBalance(hotWalletAddress, chain)

      const asset: DigitalAsset = {
        id: Math.random().toString(36).substr(2, 9),
        name: hotWalletName,
        type: "hot_wallet",
        chain: chain as any,
        address: hotWalletAddress,
        currentValue: balance,
        currency: "USD",
        charityAllocation,
        createdAt: new Date(),
        icon: getChainIcon(chain),
      }

      addAsset(asset)
      triggerConfetti()
      onOpenChange(false)
      resetForm()
    } catch (error) {
      console.error("Error adding hot wallet:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleExchangeSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!exchangeName || !exchangeApiKey) return

    setLoading(true)

    try {
      // Mock exchange balance
      const balance = Math.random() * 100000 + 5000

      const asset: DigitalAsset = {
        id: Math.random().toString(36).substr(2, 9),
        name: `${exchangeName} Portfolio`,
        type: "exchange",
        exchangeName,
        apiKey: exchangeApiKey, // In production, encrypt this
        currentValue: parseFloat(balance.toFixed(2)),
        currency: "USD",
        charityAllocation,
        createdAt: new Date(),
        icon: getExchangeIcon(exchangeName),
      }

      addAsset(asset)
      triggerConfetti()
      onOpenChange(false)
      resetForm()
    } catch (error) {
      console.error("Error adding exchange:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleNFTSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!nftAddress || !nftName) return

    setLoading(true)
    const chain = detectChain(nftAddress) || "ETH"

    try {
      // Mock NFT collection value
      const balance = Math.random() * 25000 + 1000

      const asset: DigitalAsset = {
        id: Math.random().toString(36).substr(2, 9),
        name: nftName,
        type: "nft_collection",
        chain: chain as any,
        address: nftAddress,
        currentValue: parseFloat(balance.toFixed(2)),
        currency: "USD",
        charityAllocation,
        createdAt: new Date(),
        icon: "🖼️",
      }

      addAsset(asset)
      triggerConfetti()
      onOpenChange(false)
      resetForm()
    } catch (error) {
      console.error("Error adding NFT:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleConnectWallet = () => {
    // Mock WalletConnect - in production, integrate WalletConnect v2
    alert("WalletConnect integration coming soon! For now, paste your public address.")
  }

  const handleConnectExchange = (exchange: string) => {
    setExchangeName(exchange)
    setActiveTab("hot")
    // In production, open OAuth flow for that exchange
    alert(`${exchange} OAuth integration coming soon! For now, paste your read-only API key.`)
  }

  const handleColdStorageRedirect = () => {
    onOpenChange(false)
    router.push("/wallet")
  }

  const resetForm = () => {
    setHotWalletAddress("")
    setHotWalletName("")
    setDetectedChain(null)
    setExchangeName("")
    setExchangeApiKey("")
    setNftAddress("")
    setNftName("")
    setCharityAllocation(0)
    setActiveTab("hot")
  }

  const getChainIcon = (chain: string): string => {
    const icons: Record<string, string> = {
      BTC: "₿",
      ETH: "Ξ",
      SOL: "◎",
      BSC: "BNB",
      POLYGON: "MATIC",
      ARBITRUM: "ARB",
      OPTIMISM: "OP",
      AVAX: "AVAX",
    }
    return icons[chain] || "●"
  }

  const getExchangeIcon = (exchange: string): string => {
    const icons: Record<string, string> = {
      Coinbase: "🔵",
      Binance: "🟡",
      Kraken: "🔴",
      KuCoin: "🟢",
      Bybit: "🟠",
    }
    return icons[exchange] || "🏦"
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-bold">Add Digital Asset</DialogTitle>
          <DialogDescription>Protect your wallets, exchanges, and NFT collections</DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="hot">Hot Wallet / Exchange / NFT</TabsTrigger>
            <TabsTrigger value="cold">Cold Wallet / Seed Phrase</TabsTrigger>
          </TabsList>

          <TabsContent value="hot" className="space-y-6 mt-6">
            {/* Option A: Paste Public Address */}
            <div className="space-y-4">
              <div>
                <Label className="text-base font-semibold mb-3 block">Option A: Paste Public Address</Label>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="wallet-name">Asset Name</Label>
                    <Input
                      id="wallet-name"
                      placeholder="e.g., My Ledger Cold Wallet, Coinbase Portfolio"
                      value={hotWalletName}
                      onChange={(e) => setHotWalletName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="wallet-address">Public Address</Label>
                    <div className="relative mt-1">
                      <Input
                        id="wallet-address"
                        placeholder="0x... or bc1... or address..."
                        value={hotWalletAddress}
                        onChange={(e) => {
                          setHotWalletAddress(e.target.value)
                          if (e.target.value) {
                            setDetectedChain(detectChain(e.target.value))
                          }
                        }}
                        className="font-mono text-sm"
                      />
                      {detectedChain && (
                        <div className="absolute right-3 top-1/2 -translate-y-1/2">
                          <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                            {detectedChain}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-foreground/60 mt-1">
                      Auto-detects chain and fetches balance via Alchemy/Covalent
                    </p>
                  </div>
                  <Button
                    onClick={handleHotWalletSubmit}
                    disabled={!hotWalletAddress || !hotWalletName || loading}
                    className="w-full bg-primary text-primary-foreground hover:opacity-90"
                  >
                    {loading ? "Fetching Balance..." : "Add Hot Wallet"}
                  </Button>
                </div>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-foreground/60">Or</span>
                </div>
              </div>

              {/* Option B: Connect Wallet */}
              <div>
                <Label className="text-base font-semibold mb-3 block">Option B: Connect Wallet</Label>
                <Button
                  onClick={handleConnectWallet}
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/10"
                >
                  <Wallet className="w-4 h-4 mr-2" />
                  Connect Wallet (WalletConnect v2)
                </Button>
                <p className="text-xs text-foreground/60 mt-2">
                  Supports MetaMask, Trust Wallet, Ledger Live, and more
                </p>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-foreground/60">Or</span>
                </div>
              </div>

              {/* Option C: Connect Exchange */}
              <div>
                <Label className="text-base font-semibold mb-3 block">Option C: Connect Exchange</Label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-3">
                  {["Coinbase", "Binance", "Kraken", "KuCoin", "Bybit"].map((exchange) => (
                    <Button
                      key={exchange}
                      onClick={() => handleConnectExchange(exchange)}
                      variant="outline"
                      className="flex items-center gap-2 border-border hover:bg-primary/10 hover:border-primary"
                    >
                      <Exchange className="w-4 h-4" />
                      {exchange}
                    </Button>
                  ))}
                </div>
                {exchangeName && (
                  <div className="mt-3 space-y-3">
                    <div>
                      <Label htmlFor="api-key">Read-Only API Key</Label>
                      <Input
                        id="api-key"
                        type="password"
                        placeholder="Enter read-only API key"
                        value={exchangeApiKey}
                        onChange={(e) => setExchangeApiKey(e.target.value)}
                        className="mt-1 font-mono text-sm"
                      />
                      <p className="text-xs text-foreground/60 mt-1">
                        Only read-only permissions will be stored (encrypted)
                      </p>
                    </div>
                    <Button
                      onClick={handleExchangeSubmit}
                      disabled={!exchangeApiKey || loading}
                      className="w-full bg-primary text-primary-foreground hover:opacity-90"
                    >
                      {loading ? "Connecting..." : `Add ${exchangeName} Portfolio`}
                    </Button>
                  </div>
                )}
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-border" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-foreground/60">Or</span>
                </div>
              </div>

              {/* NFT Collection */}
              <div>
                <Label className="text-base font-semibold mb-3 block">NFT Collection</Label>
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="nft-name">Collection Name</Label>
                    <Input
                      id="nft-name"
                      placeholder="e.g., Bored Ape Yacht Club"
                      value={nftName}
                      onChange={(e) => setNftName(e.target.value)}
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="nft-address">Contract Address</Label>
                    <Input
                      id="nft-address"
                      placeholder="0x..."
                      value={nftAddress}
                      onChange={(e) => setNftAddress(e.target.value)}
                      className="mt-1 font-mono text-sm"
                    />
                  </div>
                  <Button
                    onClick={handleNFTSubmit}
                    disabled={!nftAddress || !nftName || loading}
                    className="w-full bg-primary text-primary-foreground hover:opacity-90"
                  >
                    {loading ? "Adding..." : "Add NFT Collection"}
                  </Button>
                </div>
              </div>
            </div>

            {/* Charity Allocation Slider */}
            <div className="border-t border-border pt-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label className="text-base font-semibold">Charity Allocation</Label>
                  <span className="text-primary font-bold text-lg">{charityAllocation}%</span>
                </div>
                <p className="text-sm text-foreground/70">
                  Allocate {charityAllocation}% of this asset to charity/orphanage on trigger
                </p>
                <Slider
                  value={[charityAllocation]}
                  onValueChange={([value]) => setCharityAllocation(value)}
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
          </TabsContent>

          <TabsContent value="cold" className="space-y-6 mt-6">
            <div className="text-center py-8">
              <Lock className="w-16 h-16 text-primary mx-auto mb-4" />
              <h3 className="text-xl font-bold mb-2">Protect Cold Storage</h3>
              <p className="text-foreground/70 mb-6 max-w-md mx-auto">
                Secure your Ledger, Trezor, or paper wallet seed phrases using the existing 3-Person-Lock
                technology. Your seed phrase will be split into encrypted pieces.
              </p>
              <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 mb-6 max-w-md mx-auto">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                  <div className="text-sm text-left">
                    <p className="text-amber-500 font-semibold mb-1">High-Value Protection</p>
                    <p className="text-foreground/70">
                      This redirects to the 3-Person-Lock wizard where you can securely split your seed phrase.
                    </p>
                  </div>
                </div>
              </div>
              <Button
                onClick={handleColdStorageRedirect}
                className="bg-orange-500 text-white hover:bg-orange-600 px-8 py-6 text-base font-semibold"
              >
                <Lock className="w-5 h-5 mr-2" />
                Protect Cold Storage (Ledger, Trezor, Paper Wallet)
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
