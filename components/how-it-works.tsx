export default function HowItWorks() {
  const steps = [
    {
      number: "1",
      title: "Set Up Your Vault",
      description: "Enter your seed phrase once (only in your browser, never on our servers).",
    },
    {
      number: "2",
      title: "Split Your Keys",
      description: "Browser automatically splits it into 5 encrypted pieces using advanced cryptography.",
    },
    {
      number: "3",
      title: "Distribute Control",
      description: "Give away 2 pieces to trusted people or our Charity Vault. We store the other 3.",
    },
    {
      number: "4",
      title: "Stay Alive",
      description: "Confirm you're alive monthly. Your assets stay locked and safe.",
    },
    {
      number: "5",
      title: "Trigger Recovery",
      description: "When the time comes, heirs combine 3 pieces to reconstruct the seed phrase.",
    },
    {
      number: "6",
      title: "Full Control",
      description: "Heirs import the wallet and gain complete spending and transfer control.",
    },
  ]

  return (
    <section className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-foreground mb-4">How It Works</h2>
          <p className="text-lg text-foreground/70">Your path to a secured digital legacy in 6 simple steps</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg mb-4">
                {step.number}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{step.title}</h3>
              <p className="text-foreground/70">{step.description}</p>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-6 -right-4 w-8 h-1 bg-gradient-to-r from-primary to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
