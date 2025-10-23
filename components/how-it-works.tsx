"use client"

import { ArrowRight, Wallet, Zap, Gift } from "lucide-react"
import { Card } from "@/components/ui/card"

const steps = [
  {
    number: "01",
    title: "Connect Wallet",
    description: "Authenticate with your Web3 wallet via Privy. Secure and simple.",
    icon: Wallet,
  },
  {
    number: "02",
    title: "Choose Your Role",
    description: "Become a Creator to launch campaigns, or a Fan to earn rewards.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Engage & Earn",
    description: "Complete milestones and earn creator coins. Redeem for exclusive access.",
    icon: Gift,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/30 border-y border-border">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">How It Works</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Get started in three simple steps. From wallet connection to earning rewards.
          </p>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative animate-slide-up" style={{ animationDelay: `${index * 0.15}s` }}>
                {/* Connector Line */}
                {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[calc(50%+2rem)] right-[calc(-50%-2rem)] h-0.5 bg-gradient-to-r from-primary/50 to-transparent" />
                )}

                <Card className="p-8 bg-background border-border hover:border-primary/50 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 relative z-10">
                  {/* Step Number */}
                  <div className="text-5xl font-bold text-primary/20 mb-4">{step.number}</div>

                  {/* Icon */}
                  <div className="w-12 h-12 rounded-lg bg-primary/10 p-2.5 mb-4">
                    <Icon className="w-full h-full text-primary" />
                  </div>

                  {/* Content */}
                  <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </Card>
              </div>
            )
          })}
        </div>

        {/* Additional Info */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          <Card className="p-8 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
            <h3 className="text-xl font-semibold mb-3">For Creators</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-primary" />
                Launch engagement campaigns
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-primary" />
                Mint creator-specific coins
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-primary" />
                Gate exclusive content
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-primary" />
                Track community growth
              </li>
            </ul>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-accent/10 to-secondary/10 border-accent/30 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
            <h3 className="text-xl font-semibold mb-3">For Fans</h3>
            <ul className="space-y-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-accent" />
                Earn through engagement
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-accent" />
                Collect creator coins
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-accent" />
                Unlock exclusive access
              </li>
              <li className="flex items-center gap-2">
                <ArrowRight className="w-4 h-4 text-accent" />
                Build diverse portfolios
              </li>
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}
