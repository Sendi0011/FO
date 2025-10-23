"use client"

import { Users, Zap, Shield, TrendingUp, Lock, Coins } from "lucide-react"
import { Card } from "@/components/ui/card"

const features = [
  {
    icon: Coins,
    title: "Creator Coins",
    description:
      "Launch your own token economy. Mint, distribute, and manage creator-specific coins with full control.",
    color: "from-primary to-accent",
  },
  {
    icon: Zap,
    title: "Automated Rewards",
    description:
      "Smart contracts automatically distribute rewards when fans hit milestones. Transparent and trustless.",
    color: "from-accent to-secondary",
  },
  {
    icon: Users,
    title: "Direct Connection",
    description:
      "Build authentic relationships with your superfans. No algorithms, no gatekeepers, just real engagement.",
    color: "from-secondary to-primary",
  },
  {
    icon: Lock,
    title: "Exclusive Access",
    description: "Gate premium content, early releases, and VIP experiences behind coin thresholds.",
    color: "from-primary to-secondary",
  },
  {
    icon: TrendingUp,
    title: "Engagement Analytics",
    description: "Track fan behavior, campaign performance, and community growth with real-time insights.",
    color: "from-accent to-primary",
  },
  {
    icon: Shield,
    title: "Blockchain Security",
    description: "Built on Base with Zora protocol integration. Secure, transparent, and verifiable on-chain.",
    color: "from-secondary to-accent",
  },
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Powerful Features for Creators</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to build a thriving community and reward your most engaged fans.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className="group p-6 bg-card/50 border-border hover:border-primary/50 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 cursor-pointer overflow-hidden relative"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Gradient Background */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-5 transition-smooth -z-10`}
                />

                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} p-2.5 mb-4 group-hover:shadow-lg group-hover:shadow-primary/20 transition-smooth`}
                >
                  <Icon className="w-full h-full text-primary-foreground" />
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-smooth">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-smooth">
                  {feature.description}
                </p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
