"use client"

import Link from "next/link"
import { Wallet, ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/50 transition-smooth">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">FansOnly</span>
          </Link>
          <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Connect your wallet to continue</p>
        </div>

        {/* Login Card */}
        <Card className="p-8 bg-card/50 border-border animate-slide-up">
          <div className="space-y-3 mb-8">
            {["MetaMask", "WalletConnect", "Coinbase Wallet"].map((wallet) => (
              <button
                key={wallet}
                className="w-full p-4 border border-border rounded-lg hover:border-primary/50 hover:bg-muted transition-smooth flex items-center gap-3 group"
              >
                <Wallet className="w-5 h-5 text-primary group-hover:scale-110 transition-smooth" />
                <span className="font-medium flex-1 text-left">{wallet}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-smooth" />
              </button>
            ))}
          </div>

          <div className="relative mb-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-card text-muted-foreground">or</span>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Email</label>
              <input
                type="email"
                placeholder="you@example.com"
                className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition-smooth"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition-smooth"
              />
            </div>

            <Button className="w-full bg-primary hover:bg-primary/90">Sign In</Button>
          </div>

          <p className="text-center text-sm text-muted-foreground mt-6">
            Don't have an account?{" "}
            <Link href="/onboarding" className="text-primary hover:text-primary/80 transition-smooth font-medium">
              Get started
            </Link>
          </p>
        </Card>
      </div>
    </div>
  )
}
