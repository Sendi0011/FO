"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles, Wallet } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function OnboardingPage() {
  const [step, setStep] = useState(1)
  const [role, setRole] = useState<"creator" | "fan" | null>(null)

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-12">
          <Link href="/" className="inline-flex items-center gap-2 mb-6 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center group-hover:shadow-lg group-hover:shadow-primary/50 transition-smooth">
              <Sparkles className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">FansOnly</span>
          </Link>
          <h1 className="text-4xl font-bold mb-2">Welcome to FansOnly</h1>
          <p className="text-muted-foreground">Step {step} of 3 - Let's get you set up</p>
        </div>

        {/* Step 1: Connect Wallet */}
        {step === 1 && (
          <Card className="p-8 bg-card/50 border-border animate-slide-up">
            <h2 className="text-2xl font-bold mb-6">Connect Your Wallet</h2>
            <p className="text-muted-foreground mb-8">
              Secure authentication with your Web3 wallet. We support all major wallets.
            </p>

            <div className="space-y-3 mb-8">
              {["MetaMask", "WalletConnect", "Coinbase Wallet"].map((wallet) => (
                <button
                  key={wallet}
                  className="w-full p-4 border border-border rounded-lg hover:border-primary/50 hover:bg-muted transition-smooth flex items-center gap-3 group"
                >
                  <Wallet className="w-5 h-5 text-primary group-hover:scale-110 transition-smooth" />
                  <span className="font-medium">{wallet}</span>
                  <ArrowRight className="w-4 h-4 ml-auto text-muted-foreground group-hover:text-primary transition-smooth" />
                </button>
              ))}
            </div>

            <Button onClick={() => setStep(2)} className="w-full bg-primary hover:bg-primary/90">
              Continue
            </Button>
          </Card>
        )}

        {/* Step 2: Choose Role */}
        {step === 2 && (
          <Card className="p-8 bg-card/50 border-border animate-slide-up">
            <h2 className="text-2xl font-bold mb-6">Choose Your Role</h2>
            <p className="text-muted-foreground mb-8">
              Select how you want to use FansOnly. You can switch roles anytime.
            </p>

            <div className="grid md:grid-cols-2 gap-4 mb-8">
              {[
                {
                  id: "creator",
                  title: "Creator",
                  description: "Launch campaigns, mint coins, and manage your community",
                  features: ["Create campaigns", "Mint coins", "Gate content", "Analytics"],
                },
                {
                  id: "fan",
                  title: "Fan",
                  description: "Earn rewards and unlock exclusive experiences",
                  features: ["Earn coins", "Unlock access", "Collect rewards", "Multi-creator"],
                },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setRole(option.id as "creator" | "fan")}
                  className={`p-6 rounded-lg border-2 transition-smooth text-left ${
                    role === option.id ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
                  }`}
                >
                  <h3 className="font-semibold mb-2">{option.title}</h3>
                  <p className="text-sm text-muted-foreground mb-4">{option.description}</p>
                  <ul className="space-y-1">
                    {option.features.map((feature) => (
                      <li key={feature} className="text-xs text-muted-foreground flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1">
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                disabled={!role}
                className="flex-1 bg-primary hover:bg-primary/90 disabled:opacity-50"
              >
                Continue
              </Button>
            </div>
          </Card>
        )}

        {/* Step 3: Profile Setup */}
        {step === 3 && (
          <Card className="p-8 bg-card/50 border-border animate-slide-up">
            <h2 className="text-2xl font-bold mb-6">Complete Your Profile</h2>
            <p className="text-muted-foreground mb-8">Set up your {role} profile to get started.</p>

            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-sm font-medium mb-2">Display Name</label>
                <input
                  type="text"
                  placeholder="Your name or handle"
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition-smooth"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Bio</label>
                <textarea
                  placeholder="Tell us about yourself"
                  rows={3}
                  className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition-smooth resize-none"
                />
              </div>

              {role === "creator" && (
                <div>
                  <label className="block text-sm font-medium mb-2">Category</label>
                  <select className="w-full px-4 py-2 rounded-lg bg-input border border-border focus:border-primary focus:outline-none transition-smooth">
                    <option>Music</option>
                    <option>Sports</option>
                    <option>Content Creation</option>
                    <option>Other</option>
                  </select>
                </div>
              )}
            </div>

            <div className="flex gap-3">
              <Button variant="outline" onClick={() => setStep(2)} className="flex-1">
                Back
              </Button>
              <Button asChild className="flex-1 bg-primary hover:bg-primary/90">
                <Link href={role === "creator" ? "/dashboard/creator" : "/dashboard/fan"}>Complete Setup</Link>
              </Button>
            </div>
          </Card>
        )}

        {/* Progress Indicator */}
        <div className="flex gap-2 mt-8 justify-center">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-2 rounded-full transition-smooth ${s <= step ? "bg-primary w-8" : "bg-border w-2"}`}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
