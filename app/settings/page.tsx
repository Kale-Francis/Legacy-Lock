"use client"

import ProtectedLayout from "@/components/protected-layout"
import { useAuth } from "@/lib/auth-context"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Settings, CreditCard, Bell, Lock } from "lucide-react"
import Link from "next/link"

export default function SettingsPage() {
  const { user } = useAuth()

  return (
    <ProtectedLayout>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-12">Settings</h1>

        {/* Profile Settings */}
        <Card className="p-8 bg-card/50 border-border mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Settings className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Profile Settings</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <Input type="email" value={user?.email} disabled className="bg-background/50" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Name</label>
              <Input type="text" value={user?.name} disabled className="bg-background/50" />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Current Plan</label>
              <Input type="text" value={user?.plan.toUpperCase()} disabled className="bg-background/50" />
            </div>

            <div className="flex gap-4">
              <Link href="/payment" className="flex-1">
                <Button className="w-full bg-primary text-primary-foreground hover:opacity-90">Change Plan</Button>
              </Link>
              <Button className="flex-1 bg-primary text-primary-foreground hover:opacity-90">Update Profile</Button>
            </div>
          </div>
        </Card>

        {/* Subscription */}
        <Card className="p-8 bg-card/50 border-border mb-8">
          <div className="flex items-center gap-3 mb-6">
            <CreditCard className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Subscription</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
              <div>
                <p className="font-semibold capitalize">{user?.plan} Plan</p>
                <p className="text-sm text-foreground/70">$9/month</p>
              </div>
              <span className="text-primary font-semibold">Active</span>
            </div>

            <p className="text-sm text-foreground/70">
              Your subscription renews on {new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toLocaleDateString()}
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <Link href="/payment" className="w-full">
                <Button
                  variant="outline"
                  className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
                >
                  Upgrade Plan
                </Button>
              </Link>
              <Button variant="outline" className="border-red-500/50 text-red-500 hover:bg-red-500/10 bg-transparent">
                Cancel Subscription
              </Button>
            </div>
          </div>
        </Card>

        {/* Notifications */}
        <Card className="p-8 bg-card/50 border-border mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Bell className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Notifications</h2>
          </div>

          <div className="space-y-4">
            {[
              { label: "Check-in Reminders", desc: "Get notified before your check-in deadline" },
              { label: "Security Alerts", desc: "Alerts for unusual activity or changes" },
              { label: "Heir Updates", desc: "Notifications when heirs are added or updated" },
            ].map((notif, idx) => (
              <div key={idx} className="flex items-center justify-between p-4 bg-background/50 rounded-lg">
                <div>
                  <p className="font-semibold">{notif.label}</p>
                  <p className="text-sm text-foreground/70">{notif.desc}</p>
                </div>
                <input type="checkbox" defaultChecked className="w-5 h-5 rounded" />
              </div>
            ))}
          </div>
        </Card>

        {/* Security */}
        <Card className="p-8 bg-card/50 border-border mb-8">
          <div className="flex items-center gap-3 mb-6">
            <Lock className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">Security</h2>
          </div>

          <div className="space-y-4">
            <Button className="w-full border border-primary text-primary hover:bg-primary/10">Change Password</Button>
            <Button className="w-full border border-primary text-primary hover:bg-primary/10">
              Enable Two-Factor Authentication
            </Button>
            <Button className="w-full border border-red-500/50 text-red-500 hover:bg-red-500/10">Delete Account</Button>
          </div>
        </Card>
      </div>
    </ProtectedLayout>
  )
}
