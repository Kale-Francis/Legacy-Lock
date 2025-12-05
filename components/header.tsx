"use client"

import { useAuth } from "@/lib/auth-context"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"

export default function Header() {
  const { isLoggedIn } = useAuth()
  const router = useRouter()

  return (
    <header className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
            <span className="text-primary-foreground font-bold">◎</span>
          </div>
          <span className="text-xl font-bold text-foreground">LegacyLock</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <a href="/#features" className="text-foreground/70 hover:text-foreground transition">
            Features
          </a>
          <a href="/#benefits" className="text-foreground/70 hover:text-foreground transition">
            Benefits
          </a>
          <a href="/#pricing" className="text-foreground/70 hover:text-foreground transition">
            Pricing
          </a>
        </nav>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <Link href="/dashboard">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                  Dashboard
                </Button>
              </Link>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="outline" className="border-primary text-primary hover:bg-primary/10 bg-transparent">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup">
                <Button className="bg-primary text-primary-foreground px-6 py-2 rounded-full font-medium hover:opacity-90 transition">
                  Get Started
                </Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
