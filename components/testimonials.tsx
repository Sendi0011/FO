"use client"

import { Card } from "@/components/ui/card"
import { Star } from "lucide-react"

const testimonials = [
  {
    name: "Alex Rivera",
    role: "Musician",
    content:
      "FansOnly transformed how I connect with my superfans. I went from guessing engagement to having real, verifiable data on who my most loyal supporters are.",
    rating: 5,
  },
  {
    name: "Jordan Chen",
    role: "Athlete",
    content:
      "The automated reward system is incredible. My fans love earning coins for attending events and engaging on social. It's a win-win.",
    rating: 5,
  },
  {
    name: "Sam Taylor",
    role: "Content Creator",
    content:
      "Finally, a platform that puts creators first. No hidden algorithms, no unfair cuts. Just me, my community, and blockchain transparency.",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Loved by Creators</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            See what creators and fans are saying about FansOnly.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="p-6 bg-card/50 border-border hover:border-primary/50 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Rating */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed">"{testimonial.content}"</p>

              {/* Author */}
              <div>
                <div className="font-semibold text-foreground">{testimonial.name}</div>
                <div className="text-sm text-muted-foreground">{testimonial.role}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
