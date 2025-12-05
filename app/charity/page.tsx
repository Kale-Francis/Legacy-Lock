"use client"

import ProtectedLayout from "@/components/protected-layout"
import { useDemo } from "@/lib/demo-store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Heart, Users, Globe, CheckCircle } from "lucide-react"

const charities = [
  { id: 1, name: "Red Cross Africa", logo: "🏥", allocation: 0 },
  { id: 2, name: "Local Orphanage Fund", logo: "👶", allocation: 0 },
  { id: 3, name: "Community Center", logo: "🏛️", allocation: 0 },
  { id: 4, name: "Education Foundation", logo: "🎓", allocation: 0 },
]

export default function CharityPage() {
  const { vault } = useDemo()

  return (
    <ProtectedLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold mb-2">Charity Vault</h1>
          <p className="text-foreground/70">Share your legacy with organizations making a difference</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          <Card className="p-6 bg-gradient-to-br from-primary/10 to-background border-primary/30">
            <div className="flex items-center gap-3 mb-3">
              <Heart className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold">Your Impact</h2>
            </div>
            <p className="text-3xl font-bold text-primary mb-2">
              {vault.charityShardIndex !== null ? "1" : "0"} Shards Allocated
            </p>
            <p className="text-foreground/70 text-sm">
              {vault.charityShardIndex !== null
                ? "Your shard is securely stored in our Charity Vault"
                : "No charity shards allocated yet"}
            </p>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-primary/10 to-background border-primary/30">
            <div className="flex items-center gap-3 mb-3">
              <Users className="w-6 h-6 text-primary" />
              <h2 className="text-xl font-bold">Total Heirs</h2>
            </div>
            <p className="text-3xl font-bold text-primary mb-2">{vault.heirs.length}</p>
            <p className="text-foreground/70 text-sm">Beneficiaries in your inheritance plan</p>
          </Card>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <div className="h-8 w-1 bg-primary rounded-full" />
            Supported Organizations
          </h2>

          <div className="grid md:grid-cols-2 gap-6">
            {charities.map((charity) => (
              <Card key={charity.id} className="p-6 bg-card/50 border-border hover:border-primary/50 transition-all">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="text-4xl mb-2">{charity.logo}</div>
                    <h3 className="text-lg font-bold">{charity.name}</h3>
                  </div>
                  <CheckCircle className="w-6 h-6 text-primary/50" />
                </div>
                <p className="text-foreground/70 text-sm mb-4">Verified organization helping our community</p>
                <Button className="w-full bg-primary/20 text-primary hover:bg-primary/30">
                  <Heart className="w-4 h-4 mr-2" />
                  View Details
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <Card className="p-8 bg-gradient-to-br from-primary/10 to-background border-primary/30">
          <div className="flex items-center gap-3 mb-4">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">How It Works</h2>
          </div>
          <ol className="space-y-3 text-foreground/80">
            <li className="flex gap-3">
              <span className="font-bold text-primary">1.</span>
              <span>Select one or more charities from our verified list</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">2.</span>
              <span>Your designated shard is securely stored in our Charity Vault</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">3.</span>
              <span>If inheritance is triggered, the charity can claim and verify</span>
            </li>
            <li className="flex gap-3">
              <span className="font-bold text-primary">4.</span>
              <span>Assets flow directly to the organization to continue their mission</span>
            </li>
          </ol>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
