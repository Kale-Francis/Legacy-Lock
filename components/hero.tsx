"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

export default function Hero() {
  const { isLoggedIn } = useAuth()

  return (
    <section className="min-h-screen bg-background relative overflow-hidden pt-20 flex items-center justify-center">
      {/* Wavy background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <svg className="absolute bottom-0 left-0 w-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
          <path
            fill="rgba(168, 85, 247, 0.1)"
            fillOpacity="1"
            d="M0,96L48,112C96,128,192,160,288,160C384,160,480,128,576,122.7C672,117,768,139,864,144C960,149,1056,139,1152,128C1248,117,1344,107,1392,101.3L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
          ></path>
        </svg>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6">
          <div className="text-sm text-primary font-medium">Secure Your Legacy</div>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground leading-tight text-balance">
            LegacyLock: A secure platform that manages and transfers your digital assets to loved ones after you're
            gone.
          </h1>
          <p className="text-lg text-foreground/70 leading-relaxed">
            Designed <span className="text-primary">for individuals</span> with digital assets who seek peace of mind by
            ensuring their assets are seamlessly <span className="text-primary">passed on to the right people</span>.
          </p>
          <div className="flex gap-4 pt-4">
            {isLoggedIn ? (
              <Link href="/dashboard">
                <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition">
                  Go to Dashboard
                </button>
              </Link>
            ) : (
              <>
                <Link href="/signup">
                  <button className="bg-primary text-primary-foreground px-8 py-3 rounded-full font-medium hover:opacity-90 transition">
                    Create Account
                  </button>
                </Link>
                <Link href="/login">
                  <button className="border border-primary text-primary px-8 py-3 rounded-full font-medium hover:bg-primary/10 transition">
                    Try Demo
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="hidden md:flex items-center justify-center">
          <div className="w-64 h-64 bg-gradient-to-br from-primary/20 to-primary/5 rounded-3xl flex items-center justify-center relative">
            <svg className="w-48 h-48" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="100" cy="100" r="90" stroke="currentColor" strokeWidth="1" className="text-primary/50" />
              <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1" className="text-primary/30" />
              <rect x="85" y="75" width="30" height="40" rx="4" fill="currentColor" className="text-primary" />
              <circle cx="100" cy="90" r="4" fill="currentColor" className="text-primary-foreground" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  )
}
