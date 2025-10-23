"use client"

import { useState } from "react"
import Link from "next/link"
import { Plus, TrendingUp, Users, Coins, Settings, LogOut, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export default function CreatorDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const stats = [
    { label: "Total Fans", value: "2,543", change: "+12%", icon: Users },
    { label: "Coins Minted", value: "50K", change: "+8%", icon: Coins },
    { label: "Engagement Rate", value: "68%", change: "+5%", icon: TrendingUp },
  ]

  const campaigns = [
    { id: 1, name: "Summer Concert Tour", status: "Active", fans: 1200, coins: "25K" },
    { id: 2, name: "Exclusive Merch Drop", status: "Active", fans: 890, coins: "15K" },
    { id: 3, name: "Meet & Greet VIP", status: "Completed", fans: 450, coins: "10K" },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-40 w-64 bg-sidebar border-r border-sidebar-border transform transition-smooth ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="p-6 border-b border-sidebar-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sidebar-primary to-sidebar-accent rounded-lg flex items-center justify-center">
              <Coins className="w-5 h-5 text-sidebar-primary-foreground" />
            </div>
            <span className="font-bold">FansOnly</span>
          </Link>
        </div>

        <nav className="p-4 space-y-2">
          <Link
            href="/dashboard/creator"
            className="flex items-center gap-3 px-4 py-2 rounded-lg bg-sidebar-primary/10 text-sidebar-primary font-medium"
          >
            <TrendingUp className="w-5 h-5" />
            Dashboard
          </Link>
          <Link
            href="/dashboard/creator/campaigns"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-smooth"
          >
            <Plus className="w-5 h-5" />
            Campaigns
          </Link>
          <Link
            href="/dashboard/creator/coins"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-smooth"
          >
            <Coins className="w-5 h-5" />
            My Coins
          </Link>
          <Link
            href="/dashboard/creator/settings"
            className="flex items-center gap-3 px-4 py-2 rounded-lg text-sidebar-foreground hover:bg-sidebar-accent/10 transition-smooth"
          >
            <Settings className="w-5 h-5" />
            Settings
          </Link>
        </nav>

        <div className="absolute bottom-4 left-4 right-4">
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent">
            <LogOut className="w-4 h-4" />
            Sign Out
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="md:ml-64">
        {/* Top Bar */}
        <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-md border-b border-border px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <h1 className="text-2xl font-bold">Creator Dashboard</h1>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="md:hidden p-2 hover:bg-muted rounded-lg transition-smooth"
          >
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 lg:p-8">
          {/* Stats Grid */}
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card
                  key={index}
                  className="p-6 bg-card/50 border-border transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                      <p className="text-3xl font-bold">{stat.value}</p>
                    </div>
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                  <p className="text-xs text-primary font-medium">{stat.change} this month</p>
                </Card>
              )
            })}
          </div>

          {/* Campaigns Section */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Active Campaigns</h2>
              <Button className="bg-primary hover:bg-primary/90 gap-2" asChild>
                <Link href="/dashboard/creator/campaigns/new">
                  <Plus className="w-4 h-4" />
                  New Campaign
                </Link>
              </Button>
            </div>

            <div className="space-y-3">
              {campaigns.map((campaign) => (
                <Card
                  key={campaign.id}
                  className="p-6 bg-card/50 border-border hover:border-primary/50 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20 cursor-pointer"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold mb-2">{campaign.name}</h3>
                      <div className="flex gap-6 text-sm text-muted-foreground">
                        <span>{campaign.fans.toLocaleString()} fans</span>
                        <span>{campaign.coins} coins distributed</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          campaign.status === "Active" ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {campaign.status}
                      </span>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 border-primary/30 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
              <h3 className="text-lg font-semibold mb-2">Launch New Campaign</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Create an engagement campaign and start rewarding your fans with coins.
              </p>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/creator/campaigns/new">Get Started</Link>
              </Button>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-accent/10 to-secondary/10 border-accent/30 transition-smooth hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/20">
              <h3 className="text-lg font-semibold mb-2">Manage Coins</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Adjust supply, distribution parameters, and view coin analytics.
              </p>
              <Button variant="outline" size="sm" asChild>
                <Link href="/dashboard/creator/coins">Manage</Link>
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
