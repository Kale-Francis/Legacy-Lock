export default function Pricing() {
  const plans = [
    {
      name: "Personal",
      price: "$9",
      period: "/month or $90/year",
      features: ["5 heirs", "Unlimited wallets", "Basic security", "Monthly check-ins"],
      highlighted: false,
    },
    {
      name: "Family / High-Net",
      price: "$29",
      period: "/month or $290/year",
      features: ["20 heirs", "Conditional logic", "Charity support", "Priority support", "Advanced security"],
      highlighted: true,
    },
    {
      name: "Enterprise / DAO",
      price: "Custom",
      period: "pricing",
      features: ["White-label", "Bulk users", "Custom integrations", "24/7 support", "Advanced analytics"],
      highlighted: false,
    },
  ]

  return (
    <section id="pricing" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Simple, Transparent Pricing</h2>
          <p className="text-lg text-foreground/70 mb-4">
            Plus 0.75% success fee when inheritance happens (min $250, max $7,500)
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div
              key={idx}
              className={`rounded-2xl p-8 border transition ${
                plan.highlighted
                  ? "bg-primary/10 border-primary shadow-xl shadow-primary/20"
                  : "bg-card/50 border-border hover:border-primary/50"
              }`}
            >
              <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-primary">{plan.price}</span>
                <span className="text-foreground/70 ml-2">{plan.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, fidx) => (
                  <li key={fidx} className="flex items-center gap-3 text-foreground/80">
                    <span className="text-primary">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <button
                className={`w-full py-3 rounded-full font-medium transition ${
                  plan.highlighted
                    ? "bg-primary text-primary-foreground hover:opacity-90"
                    : "border border-primary text-primary hover:bg-primary/10"
                }`}
              >
                Get Started
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
