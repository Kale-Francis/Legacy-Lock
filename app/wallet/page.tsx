"use client"

import { useState } from "react"
import ProtectedLayout from "@/components/protected-layout"
import { useAuth } from "@/lib/auth-context"
import { useDemo } from "@/lib/demo-store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Lock, Copy, Check, Heart, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function WalletPage() {
  const { user } = useAuth()
  const { vault, generateShards, sendShardToCharity } = useDemo()
  const [seedPhrase, setSeedPhrase] = useState("")
  const [hasGenerated, setHasGenerated] = useState(false)
  const [copied, setCopied] = useState<number | null>(null)
  const [message, setMessage] = useState("")

  const handleGenerateShards = () => {
    if (!seedPhrase) return

    generateShards(seedPhrase)
    setHasGenerated(true)
    setMessage("✓ 3-Person-Lock pieces generated! See them below.")
    setTimeout(() => setMessage(""), 3000)
  }

  const handleSendToCharity = () => {
    if (vault.shards.length > 0) {
      sendShardToCharity(0)
      setMessage("✓ Piece sent to Charity Vault!")
      setTimeout(() => setMessage(""), 3000)
    }
  }

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text)
    setCopied(index)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <ProtectedLayout>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-2">Secure Your Wallet</h1>
        <p className="text-foreground/70 mb-8">Set up your 3-Person-Lock for cryptocurrency security</p>

        {message && (
          <div className="mb-6 p-4 bg-primary/20 border border-primary/50 rounded-lg text-primary font-semibold">
            {message}
          </div>
        )}

        <Tabs defaultValue="setup" className="w-full">
          <TabsList className="bg-card/50 border-border">
            <TabsTrigger value="setup">Generate 3-Person-Lock</TabsTrigger>
            <TabsTrigger value="manage">Manage Pieces</TabsTrigger>
            <TabsTrigger value="history">Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="setup" className="space-y-6">
            <div className="grid md:grid-cols-3 gap-6">
              {/* Left: Input section */}
              <div className="md:col-span-1">
                <Card className="p-6 bg-card/50 border-border h-full">
                  <h2 className="text-xl font-bold mb-4">Step 1: Input Seed</h2>
                  <p className="text-sm text-foreground/70 mb-4">
                    Paste your 24-word seed phrase to generate your 3-Person-Lock pieces.
                  </p>

                  <div className="mb-4">
                    <label className="block text-xs font-medium mb-2 uppercase">24-Word Seed Phrase</label>
                    <textarea
                      value={seedPhrase}
                      onChange={(e) => setSeedPhrase(e.target.value)}
                      placeholder="word1 word2 word3..."
                      className="w-full h-24 p-3 bg-background border border-border rounded-lg text-foreground placeholder-foreground/50 resize-none font-mono text-xs"
                    />
                  </div>

                  <Button
                    onClick={handleGenerateShards}
                    disabled={!seedPhrase || seedPhrase.trim().split(/\s+/).length < 24}
                    className="w-full bg-primary text-primary-foreground hover:opacity-90 py-5"
                  >
                    Generate Pieces
                  </Button>
                  {seedPhrase && seedPhrase.trim().split(/\s+/).length < 24 && (
                    <p className="text-xs text-red-500 mt-2">
                      {24 - seedPhrase.trim().split(/\s+/).length} more words needed
                    </p>
                  )}
                </Card>
              </div>

              {/* Right: Generated pieces preview */}
              <div className="md:col-span-2">
                {hasGenerated && vault.shards.length > 0 ? (
                  <Card className="p-6 bg-card/50 border-border">
                    <h2 className="text-xl font-bold mb-4">Your 5 Generated Pieces</h2>
                    <p className="text-sm text-foreground/70 mb-6">
                      <strong>Keep:</strong> Pieces 3, 4, 5 (your 3 safe pieces)
                      <br />
                      <strong>Share:</strong> Pieces 1, 2 (send to heirs)
                    </p>

                    <div className="space-y-3 mb-6">
                      {vault.shards.map((shard, idx) => (
                        <div
                          key={idx}
                          className={`p-3 rounded-lg border ${
                            idx < 2 ? "bg-blue-500/10 border-blue-500/30" : "bg-green-500/10 border-green-500/30"
                          }`}
                        >
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-xs font-semibold">
                              {idx < 2 ? `📤 Piece ${idx + 1} (Share)` : `🔒 Piece ${idx + 1} (Keep)`}
                            </span>
                            <button
                              onClick={() => copyToClipboard(shard, idx)}
                              className="p-1 hover:bg-primary/20 rounded transition"
                            >
                              {copied === idx ? (
                                <Check className="w-4 h-4 text-primary" />
                              ) : (
                                <Copy className="w-4 h-4 text-foreground/50 hover:text-foreground" />
                              )}
                            </button>
                          </div>
                          <p className="font-mono text-xs break-all text-foreground/70 bg-black/30 p-2 rounded line-clamp-2">
                            {shard}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4 flex gap-3">
                      <AlertCircle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                      <div className="text-sm">
                        <p className="text-amber-500 font-semibold mb-1">Next Steps:</p>
                        <p className="text-foreground/70">
                          1. Save your 3 pieces securely
                          <br />
                          2.{" "}
                          <Link href="/heirs" className="text-primary hover:underline">
                            Add heirs
                          </Link>{" "}
                          to your vault
                          <br />
                          3. Schedule when to send them your 2 pieces
                        </p>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-6 bg-card/50 border-border text-center">
                    <Lock className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
                    <p className="text-foreground/70">
                      Your 5 generated pieces will appear here after you input your seed phrase.
                    </p>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="manage" className="space-y-6">
            {vault.shards.length > 0 ? (
              <Card className="p-8 bg-card/50 border-border">
                <h2 className="text-2xl font-bold mb-6">Manage Your 3-Person-Lock Pieces</h2>
                <p className="text-foreground/70 mb-8">
                  You have 5 pieces. Pieces 1-2 are ready to share with heirs. Pieces 3-5 should be kept safe.
                </p>

                <div className="space-y-4 mb-8">
                  {vault.shards.map((shard, idx) => (
                    <div key={idx} className="p-4 bg-background border border-border rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <p className="text-sm text-foreground/70 mb-2">
                            {idx < 2 ? "📤 Share This Piece" : "🔒 Keep This Piece Safe"}
                          </p>
                          <p className="font-mono text-xs break-all text-foreground/80 bg-black/50 p-2 rounded">
                            {shard}
                          </p>
                        </div>
                        <button
                          onClick={() => copyToClipboard(shard, idx)}
                          className="ml-4 p-2 hover:bg-primary/10 rounded transition"
                        >
                          {copied === idx ? (
                            <Check className="w-5 h-5 text-primary" />
                          ) : (
                            <Copy className="w-5 h-5 text-foreground/50" />
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <Button onClick={handleSendToCharity} className="bg-primary/20 text-primary hover:bg-primary/30 py-6">
                    <Heart className="w-5 h-5 mr-2" />
                    Send Piece to Charity Vault
                  </Button>
                  <Link href="/recover" className="w-full">
                    <Button className="w-full bg-primary text-primary-foreground hover:opacity-90 py-6">
                      Test Recovery
                    </Button>
                  </Link>
                </div>
              </Card>
            ) : (
              <Card className="p-8 bg-card/50 border-border text-center">
                <Lock className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
                <p className="text-foreground/70">Generate your 3-Person-Lock first in the Generate tab</p>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="history" className="space-y-6">
            <Card className="p-8 bg-card/50 border-border">
              <h2 className="text-2xl font-bold mb-6">Activity Log</h2>
              <div className="text-center py-12">
                <p className="text-foreground/70">No activity yet. Generate your 3-Person-Lock above to get started.</p>
              </div>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </ProtectedLayout>
  )
}
