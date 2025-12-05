"use client"

import type React from "react"

import { useState } from "react"
import ProtectedLayout from "@/components/protected-layout"
import { useAuth } from "@/lib/auth-context"
import { useDemo } from "@/lib/demo-store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Users, Trash2, Calendar } from "lucide-react"

interface HeirForm {
  name: string
  email: string
  relationship: string
  sharePercentage: number
}

export default function HeirsPage() {
  const { user } = useAuth()
  const { vault, addHeir, removeHeir, sendShardToHeir } = useDemo()
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState<HeirForm>({
    name: "",
    email: "",
    relationship: "",
    sharePercentage: 100,
  })
  const [message, setMessage] = useState("")
  const [scheduledHeirId, setScheduledHeirId] = useState<string | null>(null)
  const [scheduleDate, setScheduleDate] = useState("")

  const maxHeirs = user?.plan === "personal" ? 5 : user?.plan === "family" ? 20 : 999

  const handleAddHeir = (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.name || !formData.email) return

    const newHeir = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData,
      shardsReceived: [],
    }
    addHeir(newHeir)
    setFormData({ name: "", email: "", relationship: "", sharePercentage: 100 })
    setShowForm(false)
    setMessage(`✓ ${formData.name} added as heir!`)
    setTimeout(() => setMessage(""), 3000)
  }

  const handleScheduleSend = (heirId: string) => {
    if (vault.shards.length === 0) {
      setMessage("⚠ Generate your 3-Person-Lock first to send pieces")
      return
    }
    setScheduledHeirId(heirId)
  }

  const handleConfirmSchedule = (heirId: string) => {
    if (vault.shards.length > 0) {
      sendShardToHeir(heirId, 0)
      setMessage(`✓ Piece scheduled to send to heir${scheduleDate ? ` on ${scheduleDate}` : ""}!`)
      setScheduledHeirId(null)
      setScheduleDate("")
      setTimeout(() => setMessage(""), 3000)
    }
  }

  return (
    <ProtectedLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-2">Configure Heirs</h1>
            <p className="text-foreground/70">
              {vault.heirs.length} of {maxHeirs} heirs configured
            </p>
          </div>
          {vault.heirs.length < maxHeirs && (
            <Button
              onClick={() => setShowForm(!showForm)}
              className="bg-primary text-primary-foreground hover:opacity-90"
            >
              Add Heir
            </Button>
          )}
        </div>

        {message && (
          <div className="mb-6 p-4 bg-primary/20 border border-primary/50 rounded-lg text-primary font-semibold">
            {message}
          </div>
        )}

        {showForm && (
          <Card className="p-8 bg-card/50 border-border mb-8">
            <h2 className="text-2xl font-bold mb-6">Add New Heir</h2>
            <form onSubmit={handleAddHeir} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Name</label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="heir@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Relationship</label>
                <select
                  value={formData.relationship}
                  onChange={(e) => setFormData({ ...formData, relationship: e.target.value })}
                  className="w-full px-3 py-2 rounded-md border border-border bg-background text-foreground"
                >
                  <option value="">Select relationship</option>
                  <option value="spouse">Spouse</option>
                  <option value="child">Child</option>
                  <option value="sibling">Sibling</option>
                  <option value="parent">Parent</option>
                  <option value="friend">Friend</option>
                  <option value="charity">Charity/Organization</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Share Percentage</label>
                <Input
                  type="number"
                  min="0"
                  max="100"
                  value={formData.sharePercentage}
                  onChange={(e) => setFormData({ ...formData, sharePercentage: Number.parseInt(e.target.value) })}
                />
              </div>

              <div className="flex gap-4">
                <Button type="submit" className="bg-primary text-primary-foreground hover:opacity-90 flex-1">
                  Add Heir
                </Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)} className="flex-1">
                  Cancel
                </Button>
              </div>
            </form>
          </Card>
        )}

        {vault.heirs.length > 0 ? (
          <div className="space-y-4">
            {vault.heirs.map((heir) => (
              <Card key={heir.id} className="p-6 bg-card/50 border-border">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-foreground">{heir.name}</h3>
                    <p className="text-foreground/70 text-sm mb-2">{heir.email}</p>
                    <div className="flex gap-4 text-sm">
                      <span className="text-foreground/60">
                        Relationship: <span className="text-primary capitalize">{heir.relationship}</span>
                      </span>
                      <span className="text-foreground/60">
                        Share: <span className="text-primary">{heir.sharePercentage}%</span>
                      </span>
                      <span className="text-foreground/60">
                        Pieces Received: <span className="text-primary">{heir.shardsReceived.length}/1</span>
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => handleScheduleSend(heir.id)}
                      disabled={vault.shards.length === 0}
                      variant="outline"
                      className="p-2 bg-transparent hover:bg-primary/10 border-primary text-primary"
                    >
                      <Calendar className="w-4 h-4" />
                    </Button>
                    <Button
                      onClick={() => removeHeir(heir.id)}
                      variant="outline"
                      className="p-2 border-red-500/50 text-red-500 hover:bg-red-500/10"
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            ))}

            {scheduledHeirId && (
              <Card className="p-6 bg-card border-primary/50 border-2 mt-4">
                <h3 className="text-lg font-bold mb-4">Schedule Piece Send</h3>
                <p className="text-foreground/70 mb-4">When should this heir receive their piece?</p>
                <div className="mb-4">
                  <label className="block text-sm font-medium mb-2">Date (Optional)</label>
                  <Input type="date" value={scheduleDate} onChange={(e) => setScheduleDate(e.target.value)} />
                </div>
                <div className="flex gap-3">
                  <Button
                    onClick={() => handleConfirmSchedule(scheduledHeirId)}
                    className="flex-1 bg-primary text-primary-foreground hover:opacity-90"
                  >
                    Confirm & Schedule
                  </Button>
                  <Button
                    onClick={() => {
                      setScheduledHeirId(null)
                      setScheduleDate("")
                    }}
                    variant="outline"
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </Card>
            )}
          </div>
        ) : (
          <Card className="p-12 bg-card/50 border-border text-center">
            <Users className="w-12 h-12 text-foreground/30 mx-auto mb-4" />
            <p className="text-foreground/70 mb-4">No heirs configured yet. Start by adding your first heir.</p>
            {!showForm && (
              <Button onClick={() => setShowForm(true)} className="bg-primary text-primary-foreground hover:opacity-90">
                Add First Heir
              </Button>
            )}
          </Card>
        )}
      </div>
    </ProtectedLayout>
  )
}
