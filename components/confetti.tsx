"use client"

export function useConfetti() {
  const triggerConfetti = () => {
    if (typeof window === "undefined") return

    const confettiPieces = 50
    const duration = 3000

    for (let i = 0; i < confettiPieces; i++) {
      const confetti = document.createElement("div")
      confetti.style.cssText = `
        position: fixed;
        left: ${Math.random() * 100}%;
        top: -10px;
        width: 10px;
        height: 10px;
        background-color: hsl(${Math.random() * 60 + 270}, 100%, 50%);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: fall ${2 + Math.random() * 2}s linear forwards;
      `

      document.body.appendChild(confetti)

      setTimeout(() => confetti.remove(), duration)
    }

    // Add animation
    if (!document.getElementById("confetti-style")) {
      const style = document.createElement("style")
      style.id = "confetti-style"
      style.textContent = `
        @keyframes fall {
          to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }
      `
      document.head.appendChild(style)
    }
  }

  return { triggerConfetti }
}
