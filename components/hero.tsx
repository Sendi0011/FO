"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { ArrowRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div className="absolute top-1/2 left-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/30 mb-6 transition-smooth ${isLoaded ? "animate-fade-in" : "opacity-0"}`}
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">Decentralized Creator Economy</span>
        </div>

        {/* Main Heading */}
        <h1
          className={`text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight transition-smooth ${isLoaded ? "animate-slide-up" : "opacity-0 translate-y-4"}`}
        >
          <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
            Reward Your Fans.
          </span>
          <br />
          <span className="text-foreground">Build Your Community.</span>
        </h1>

        {/* Subheading */}
        <p
          className={`text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 transition-smooth ${isLoaded ? "animate-fade-in" : "opacity-0"}`}
          style={{ animationDelay: "0.2s" }}
        >
          Empower creators and athletes to directly reward their most engaged fans through blockchain-based creator
          coins. No intermediaries. Just authentic connection.
        </p>

        {/* CTA Buttons */}
        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-12 transition-smooth ${isLoaded ? "animate-fade-in" : "opacity-0"}`}
          style={{ animationDelay: "0.4s" }}
        >
          <Button size="lg" className="bg-primary hover:bg-primary/90 group" asChild>
            <Link href="/onboarding">
              Get Started
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-smooth" />
            </Link>
          </Button>
          <Button size="lg" variant="outline" className="border-border hover:bg-muted bg-transparent" asChild>
            <Link href="#how-it-works">Learn More</Link>
          </Button>
        </div>

        {/* Stats */}
        <div
          className={`grid grid-cols-3 gap-4 sm:gap-8 max-w-2xl mx-auto transition-smooth ${isLoaded ? "animate-fade-in" : "opacity-0"}`}
          style={{ animationDelay: "0.6s" }}
        >
          <div className="group transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
            <div className="text-2xl sm:text-3xl font-bold text-primary">100%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">On-Chain Verified</div>
          </div>
          <div className="group transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
            <div className="text-2xl sm:text-3xl font-bold text-accent">0%</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Intermediaries</div>
          </div>
          <div className="group transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
            <div className="text-2xl sm:text-3xl font-bold text-primary">∞</div>
            <div className="text-xs sm:text-sm text-muted-foreground">Possibilities</div>
          </div>
        </div>
      </div>
    </section>
  )
}
