export default function Features() {
  const features = [
    {
      title: "3-Person-Lock",
      description:
        "Your 24-word seed phrase is split into 5 encrypted pieces using Shamir's Secret Sharing. You keep 3, and choose 2 trusted people or charities to hold the rest.",
    },
    {
      title: "Emergency Mode",
      description:
        "Set a 3-day timer with emergency contacts. Miss check-ins and they get instant access to reconstruct your wallet.",
    },
    {
      title: "Charity Integration",
      description:
        "Allocate any percentage of your crypto to African charities, orphanages, churches, and more. They receive funds automatically.",
    },
    {
      title: "No Server Storage",
      description:
        "Even if LegacyLock disappears, your money is still recoverable. We never store complete seed phrases.",
    },
    {
      title: "Proof of Life",
      description:
        "Monthly check-ins keep your assets locked. Miss too many and your heirs can start the inheritance process.",
    },
    {
      title: "Multi-Asset Support",
      description: "Protect Bitcoin, Ethereum, USDT, NFTs, and exchange accounts all in one place.",
    },
  ]

  return (
    <section id="features" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">Powerful Features</h2>
          <p className="text-lg text-foreground/70">Everything you need to protect your digital legacy</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="p-6 border border-border rounded-xl bg-card/30 hover:bg-card/50 transition">
              <h3 className="text-xl font-bold text-primary mb-3">{feature.title}</h3>
              <p className="text-foreground/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
