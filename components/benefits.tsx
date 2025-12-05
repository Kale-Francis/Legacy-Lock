export default function Benefits() {
  const benefits = [
    {
      icon: "🤝",
      title: "Peace of mind",
      description: "Ensure your digital assets are passed on to your loved ones effortlessly.",
    },
    {
      icon: "🔒",
      title: "Top-Notch Security",
      description: "Advanced encryption keeps your data safe and private.",
    },
    {
      icon: "✨",
      title: "Seamless Asset Transfer",
      description: "Simplify asset management and transfer to designated heirs.",
    },
  ]

  return (
    <section id="benefits" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primary mb-4">BENEFITS</h2>
          <p className="text-2xl text-foreground/80">Our Amazing Benefits</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {benefits.map((benefit, idx) => (
            <div key={idx} className="border border-border rounded-2xl p-8 bg-card/50 hover:bg-card transition">
              <div className="text-5xl mb-4">{benefit.icon}</div>
              <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
              <p className="text-foreground/70">{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
