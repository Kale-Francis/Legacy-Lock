"use client"

import { useState } from "react"
import ProtectedLayout from "@/components/protected-layout"
import { useDemo } from "@/lib/demo-store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Copy, Check, Lock, Zap } from "lucide-react"

export default function RecoverPage() {
  const { vault } = useDemo()
  const [recoveredSeed, setRecoveredSeed] = useState("")
  const [copied, setCopied] = useState(false)

  const canRecover = vault.emergencyTriggered || vault.shards.length >= 3

  const handleRecover = () => {
    if (vault.shards.length >= 3) {
      // Demo: Show reconstructed seed phrase
      const recovered = vault.shards.slice(0, 3).join(" ")
      setRecoveredSeed(recovered)
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(recoveredSeed)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <ProtectedLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Seed Phrase Recovery</h1>
          <p className="text-foreground/70">
            {vault.emergencyTriggered
              ? "Emergency mode is active. You can now recover the seed phrase."
              : "Recovery requires 3 shards from your heirs or charity vault."}
          </p>
        </div>

        {!canRecover ? (
          <Card className="p-8 bg-card/50 border-border">
            <div className="text-center py-12">
              <Zap className="w-16 h-16 text-foreground/30 mx-auto mb-4" />
              <h2 className="text-2xl font-bold mb-3">Recovery Not Yet Available</h2>
              <p className="text-foreground/70 mb-6">
                Recovery is only available when emergency mode is triggered or when all 3 shards are collected.
              </p>
              <p className="text-sm text-foreground/60">Current shards: {vault.shards.length}/3 needed</p>
            </div>
          </Card>
        ) : (
          <div className="space-y-6">
            <Card className="p-8 bg-gradient-to-br from-primary/10 to-background border-primary/30">
              <div className="flex items-center gap-3 mb-6">
                <Lock className="w-6 h-6 text-primary" />
                <h2 className="text-2xl font-bold">Recover Your Seed Phrase</h2>
              </div>

              {!recoveredSeed ? (
                <Button
                  onClick={handleRecover}
                  className="w-full bg-primary text-primary-foreground hover:opacity-90 py-6 text-base"
                >
                  Combine {vault.shards.length} Shards
                </Button>
              ) : (
                <div>
                  <p className="text-foreground/70 mb-4">Your recovered 24-word seed phrase:</p>
                  <div className="bg-background/50 border border-border rounded-lg p-6 mb-6 font-mono text-sm break-all">
                    {recoveredSeed}
                  </div>
                  <Button
                    onClick={copyToClipboard}
                    className="w-full bg-primary text-primary-foreground hover:opacity-90 py-6"
                  >
                    {copied ? (
                      <>
                        <Check className="w-5 h-5 mr-2" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-5 h-5 mr-2" />
                        Copy to Clipboard
                      </>
                    )}
                  </Button>

                  <div className="mt-6 p-4 bg-primary/10 border border-primary/30 rounded-lg">
                    <p className="text-sm text-foreground/80">
                      You can now import this seed phrase into your wallet to regain full control of your crypto assets.
                    </p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}
      </div>
    </ProtectedLayout>
  )
}
