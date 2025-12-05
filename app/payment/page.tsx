"use client"

import { useState } from "react"
import ProtectedLayout from "@/components/protected-layout"
import { useAuth } from "@/lib/auth-context"
import { useDemo } from "@/lib/demo-store"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, Lock, CheckCircle } from "lucide-react"
import Link from "next/link"

interface PaymentMethod {
  id: string
  last4: string
  brand: string
  expiry: string
}

export default function PaymentPage() {
  const { user } = useAuth()
  const { vault } = useDemo()
  const [selectedPlan, setSelectedPlan] = useState(user?.plan)
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([
    {
      id: "1",
      last4: "4242",
      brand: "Visa",
      expiry: "12/25",
    },
  ])
  const [processing, setProcessing] = useState(false)

  const plans = [
    {
      name: "Personal",
      price: "$9",
      period: "/month",
      features: ["5 heirs", "Unlimited wallets", "Basic support"],
      id: "personal",
    },
    {
      name: "Family / High-Net",
      price: "$29",
      period: "/month",
      features: ["20 heirs", "Unlimited wallets", "Conditional logic", "Priority support"],
      id: "family",
      highlighted: true,
    },
    {
      name: "Enterprise",
      price: "Custom",
      period: "pricing",
      features: ["Unlimited heirs", "White-label", "Custom integrations"],
      id: "enterprise",
    },
  ]

  const handlePayment = async () => {
    setProcessing(true)
    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setProcessing(false)
    alert(`✓ Successfully upgraded to ${selectedPlan} plan!`)
  }

  return (
    <ProtectedLayout>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="text-4xl font-bold mb-12">Billing & Payment</h1>

        {/* Select Plan */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Select Your Plan</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((plan) => (
              <Card
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id as any)}
                className={`p-6 cursor-pointer transition ${
                  selectedPlan === plan.id
                    ? "bg-primary/10 border-primary"
                    : "bg-card/50 border-border hover:border-primary/50"
                }`}
              >
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-3xl font-bold text-primary">{plan.price}</span>
                  <span className="text-foreground/70 ml-2">{plan.period}</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${
                    selectedPlan === plan.id
                      ? "bg-primary text-primary-foreground hover:opacity-90"
                      : "border border-primary text-primary hover:bg-primary/10"
                  }`}
                >
                  {selectedPlan === plan.id ? "Selected" : "Select"}
                </Button>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Payment Method */}
          <Card className="p-8 bg-card/50 border-border">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <CreditCard className="w-6 h-6 text-primary" />
              Payment Method
            </h2>

            {paymentMethods.length > 0 ? (
              <div className="space-y-4 mb-6">
                {paymentMethods.map((method) => (
                  <div key={method.id} className="p-4 bg-background/50 rounded-lg border border-border">
                    <p className="font-semibold">
                      {method.brand} ending in {method.last4}
                    </p>
                    <p className="text-sm text-foreground/70">Expires {method.expiry}</p>
                  </div>
                ))}
              </div>
            ) : null}

            <Button
              variant="outline"
              className="w-full border-primary text-primary hover:bg-primary/10 mb-4 bg-transparent"
            >
              Add Payment Method
            </Button>
          </Card>

          {/* Order Summary */}
          <Card className="p-8 bg-card/50 border-border">
            <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

            <div className="space-y-3 mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-foreground/70">Subscription</span>
                <span className="font-semibold">
                  ${selectedPlan === "personal" ? "9" : selectedPlan === "family" ? "29" : "Custom"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Billing Period</span>
                <span className="font-semibold">1 Month</span>
              </div>
              <div className="flex justify-between">
                <span className="text-foreground/70">Success Fee</span>
                <span className="font-semibold text-primary">0.75% (when triggered)</span>
              </div>
            </div>

            <div className="flex justify-between mb-6 text-lg">
              <span className="font-bold">Total</span>
              <span className="font-bold text-primary">
                ${selectedPlan === "personal" ? "9" : selectedPlan === "family" ? "29" : "Custom"}/mo
              </span>
            </div>

            <Button
              onClick={handlePayment}
              disabled={processing}
              className="w-full bg-primary text-primary-foreground hover:opacity-90 mb-4"
            >
              {processing ? "Processing..." : "Complete Payment"}
            </Button>

            <Link href="/recover" className="block">
              <Button
                variant="outline"
                className="w-full border-primary text-primary hover:bg-primary/10 bg-transparent"
              >
                View Demo Recovery
              </Button>
            </Link>

            <div className="mt-4 flex items-center gap-2 text-xs text-foreground/70">
              <Lock className="w-4 h-4" />
              Secure payment powered by Stripe
            </div>
          </Card>
        </div>
      </div>
    </ProtectedLayout>
  )
}
