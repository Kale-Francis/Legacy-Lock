"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"

export default function CTA() {
  const { isLoggedIn } = useAuth()

  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">Don't Let Your Legacy Disappear</h2>
        <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
          $150–$300 billion of crypto will be permanently lost in the next 10 years when owners die. Don't let yours be
          one of them.
        </p>
        <div className="flex gap-4 justify-center flex-wrap">
          {isLoggedIn ? (
            <Link href="/dashboard">
              <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg hover:opacity-90 transition">
                Go to Dashboard
              </button>
            </Link>
          ) : (
            <>
              <Link href="/signup">
                <button className="bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium text-lg hover:opacity-90 transition">
                  Get Started Now
                </button>
              </Link>
              <Link href="/login">
                <button className="border border-primary text-primary px-8 py-4 rounded-full font-medium text-lg hover:bg-primary/10 transition">
                  Try Demo Account
                </button>
              </Link>
            </>
          )}
        </div>
      </div>
    </section>
  )
}
