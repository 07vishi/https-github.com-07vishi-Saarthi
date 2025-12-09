"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import Link from "next/link"
import {
  Settings,
  Heart,
  Map,
  Languages,
  Bell,
  Shield,
  HelpCircle,
  LogOut,
  ChevronRight,
  Moon,
  Sun,
  Globe,
  Check,
  Award,
  Target,
  Flame,
  Camera,
  Edit3,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Switch } from "@/components/ui/switch"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { cn } from "@/lib/utils"

const stats = [
  { label: "Countries", value: "12", icon: Globe, color: "text-primary" },
  { label: "Saved Places", value: "48", icon: Heart, color: "text-accent" },
  { label: "Trips", value: "8", icon: Map, color: "text-secondary" },
]

const achievements = [
  { id: 1, title: "First Journey", description: "Completed first trip", icon: "🎒", unlocked: true },
  { id: 2, title: "Language Learner", description: "Learned 50 phrases", icon: "🗣️", unlocked: true },
  { id: 3, title: "Culture Enthusiast", description: "Visited 10 landmarks", icon: "🏛️", unlocked: true },
  { id: 4, title: "Foodie Explorer", description: "Tried 20 recipes", icon: "🍜", unlocked: false, progress: 65 },
  { id: 5, title: "Globe Trotter", description: "Visit 20 countries", icon: "🌍", unlocked: false, progress: 60 },
]

const savedTrips = [
  {
    id: "1",
    name: "Rajasthan Adventure",
    dates: "Dec 15-22, 2024",
    image: "/jaipur-pink-city-palace-india.jpg",
    status: "upcoming",
  },
  {
    id: "2",
    name: "Japan Discovery",
    dates: "Mar 10-20, 2025",
    image: "/kyoto-temple-cherry-blossom-japan.jpg",
    status: "planning",
  },
  {
    id: "3",
    name: "Morocco Magic",
    dates: "May 2025",
    image: "/marrakech-medina-colorful-morocco.jpg",
    status: "wishlist",
  },
]

const menuItems = [
  { icon: Heart, label: "Saved Places", badge: "48", href: "/saved" },
  { icon: Map, label: "My Trips", badge: "8", href: "/itinerary" },
  { icon: Languages, label: "Language Progress", badge: "45%", href: "/language" },
  { icon: Target, label: "Trip Planner", href: "/trip-planner" },
  { icon: Bell, label: "Notifications", href: "/profile" },
  { icon: Shield, label: "Privacy & Security", href: "/profile" },
  { icon: HelpCircle, label: "Help & Support", href: "/profile" },
]

const languageOptions = ["English", "Hindi", "Spanish", "French", "Japanese"]

export function ProfileScreen() {
  const { theme, setTheme } = useTheme()
  const [selectedLanguage, setSelectedLanguage] = useState("English")
  const [showLanguageMenu, setShowLanguageMenu] = useState(false)

  const isDarkMode = theme === "dark"

  // Calculate level progress
  const currentXP = 1250
  const nextLevelXP = 2000
  const levelProgress = (currentXP / nextLevelXP) * 100

  return (
    <div className="flex flex-col bg-background pb-6">
      {/* Header with gradient */}
      <header className="relative h-[160px] bg-gradient-to-br from-primary via-primary to-teal-dark overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-white/10" />
        <div className="absolute -bottom-20 -left-10 h-60 w-60 rounded-full bg-white/5" />

        <div className="absolute right-4 top-4 flex gap-2">
          <Button variant="ghost" size="icon" className="rounded-full bg-white/20 text-white hover:bg-white/30">
            <Edit3 className="h-5 w-5" />
          </Button>
          <Button variant="ghost" size="icon" className="rounded-full bg-white/20 text-white hover:bg-white/30">
            <Settings className="h-5 w-5" />
          </Button>
        </div>
      </header>

      {/* Profile Card */}
      <div className="px-4 -mt-20">
        <Card className="border-2 border-border shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-start gap-4">
              <div className="relative">
                <Avatar className="h-20 w-20 border-4 border-card shadow-md">
                  <AvatarImage src="/friendly-travel-avatar-portrait.jpg" />
                  <AvatarFallback className="bg-secondary text-secondary-foreground text-xl">AP</AvatarFallback>
                </Avatar>
                <Button size="icon" className="absolute -bottom-1 -right-1 h-7 w-7 rounded-full bg-primary shadow-md">
                  <Camera className="h-3.5 w-3.5 text-white" />
                </Button>
              </div>
              <div className="flex-1">
                <h1 className="font-serif text-xl font-bold text-foreground">Arjun Patel</h1>
                <p className="text-sm text-muted-foreground">Cultural Explorer since 2023</p>
                <div className="mt-2 flex items-center gap-2">
                  <Badge className="rounded-full bg-primary/20 text-primary">
                    <Award className="mr-1 h-3 w-3" />
                    Level 5
                  </Badge>
                  <Badge className="rounded-full bg-orange/20 text-orange">
                    <Flame className="mr-1 h-3 w-3" />7 day streak
                  </Badge>
                </div>
              </div>
            </div>

            {/* XP Progress */}
            <div className="mt-4 p-3 rounded-xl bg-muted">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-foreground">Level 5 Progress</span>
                <span className="text-xs text-muted-foreground">
                  {currentXP} / {nextLevelXP} XP
                </span>
              </div>
              <Progress
                value={levelProgress}
                className="h-2 bg-border [&>div]:bg-gradient-to-r [&>div]:from-primary [&>div]:to-secondary"
              />
              <p className="mt-1 text-xs text-muted-foreground">{nextLevelXP - currentXP} XP to Level 6</p>
            </div>

            {/* Stats */}
            <div className="mt-4 flex justify-around border-t border-border pt-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="flex items-center justify-center mb-1">
                    <stat.icon className={cn("h-4 w-4 mr-1", stat.color)} />
                    <p className="font-serif text-xl font-bold text-foreground">{stat.value}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg font-semibold text-foreground">Achievements</h2>
          <Button variant="ghost" size="sm" className="text-primary h-8">
            View All
          </Button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {achievements.map((achievement) => (
            <Card
              key={achievement.id}
              className={cn(
                "flex-shrink-0 w-[140px] border-2 transition-all",
                achievement.unlocked ? "border-secondary/50 bg-secondary/5" : "border-border opacity-70",
              )}
            >
              <CardContent className="p-3 text-center">
                <div className={cn("text-3xl mb-2", !achievement.unlocked && "grayscale opacity-50")}>
                  {achievement.icon}
                </div>
                <h3 className="text-sm font-medium text-foreground">{achievement.title}</h3>
                <p className="text-[10px] text-muted-foreground mt-0.5">{achievement.description}</p>
                {!achievement.unlocked && achievement.progress && (
                  <div className="mt-2">
                    <Progress value={achievement.progress} className="h-1 bg-border [&>div]:bg-primary" />
                    <p className="text-[10px] text-muted-foreground mt-1">{achievement.progress}%</p>
                  </div>
                )}
                {achievement.unlocked && (
                  <Badge className="mt-2 rounded-full bg-secondary/20 text-foreground text-[10px]">
                    <Check className="mr-0.5 h-2.5 w-2.5" />
                    Unlocked
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Saved Trips */}
      <section className="mt-6 px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-serif text-lg font-semibold text-foreground">My Trips</h2>
          <Link href="/itinerary">
            <Button variant="ghost" size="sm" className="text-primary h-8">
              See all
            </Button>
          </Link>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {savedTrips.map((trip) => (
            <Card
              key={trip.id}
              className="w-[200px] flex-shrink-0 overflow-hidden border-2 border-border hover:border-primary transition-all"
            >
              <div className="relative h-[110px]">
                <img src={trip.image || "/placeholder.svg"} alt={trip.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <Badge
                  className={cn(
                    "absolute top-2 right-2 rounded-full text-[10px]",
                    trip.status === "upcoming" && "bg-primary text-primary-foreground",
                    trip.status === "planning" && "bg-secondary text-secondary-foreground",
                    trip.status === "wishlist" && "bg-orange text-white",
                  )}
                >
                  {trip.status}
                </Badge>
                <div className="absolute bottom-2 left-2 right-2">
                  <h3 className="text-sm font-semibold text-white">{trip.name}</h3>
                  <p className="text-[10px] text-white/80">{trip.dates}</p>
                </div>
              </div>
            </Card>
          ))}
          {/* Add New Trip Card */}
          <Link href="/itinerary">
            <Card className="w-[200px] flex-shrink-0 border-2 border-dashed border-border hover:border-primary transition-all cursor-pointer">
              <CardContent className="flex h-[110px] flex-col items-center justify-center p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 mb-2">
                  <Target className="h-5 w-5 text-primary" />
                </div>
                <span className="text-sm font-medium text-foreground">Plan New Trip</span>
              </CardContent>
            </Card>
          </Link>
        </div>
      </section>

      {/* Preferences */}
      <section className="mt-6 px-4">
        <h2 className="mb-3 font-serif text-lg font-semibold text-foreground">Preferences</h2>
        <Card className="border-2 border-border">
          <CardContent className="p-0">
            {/* Dark Mode */}
            <div className="flex items-center justify-between border-b border-border p-4">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-xl",
                    isDarkMode ? "bg-primary/20" : "bg-secondary/20",
                  )}
                >
                  {isDarkMode ? <Moon className="h-5 w-5 text-primary" /> : <Sun className="h-5 w-5 text-secondary" />}
                </div>
                <div>
                  <span className="font-medium text-foreground">Dark Mode</span>
                  <p className="text-xs text-muted-foreground">{isDarkMode ? "On" : "Off"}</p>
                </div>
              </div>
              <Switch checked={isDarkMode} onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")} />
            </div>

            {/* Language */}
            <div className="relative">
              <button
                className="flex w-full items-center justify-between p-4"
                onClick={() => setShowLanguageMenu(!showLanguageMenu)}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <Globe className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <span className="font-medium text-foreground">App Language</span>
                    <p className="text-xs text-muted-foreground">{selectedLanguage}</p>
                  </div>
                </div>
                <ChevronRight
                  className={cn("h-5 w-5 text-muted-foreground transition-transform", showLanguageMenu && "rotate-90")}
                />
              </button>

              {showLanguageMenu && (
                <div className="border-t border-border bg-muted/30">
                  {languageOptions.map((lang) => (
                    <button
                      key={lang}
                      className="flex w-full items-center justify-between px-4 py-3 text-sm hover:bg-muted/50 transition-colors"
                      onClick={() => {
                        setSelectedLanguage(lang)
                        setShowLanguageMenu(false)
                      }}
                    >
                      <span className={cn("text-foreground", selectedLanguage === lang && "font-medium")}>{lang}</span>
                      {selectedLanguage === lang && <Check className="h-4 w-4 text-primary" />}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Menu Items */}
      <section className="mt-6 px-4">
        <Card className="border-2 border-border">
          <CardContent className="p-0">
            {menuItems.map((item, index) => (
              <Link key={item.label} href={item.href}>
                <button
                  className={cn(
                    "flex w-full items-center justify-between p-4 transition-colors hover:bg-muted/50",
                    index !== menuItems.length - 1 && "border-b border-border",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted">
                      <item.icon className="h-5 w-5 text-foreground" />
                    </div>
                    <span className="font-medium text-foreground">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <Badge variant="secondary" className="rounded-full bg-muted text-foreground">
                        {item.badge}
                      </Badge>
                    )}
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </button>
              </Link>
            ))}
          </CardContent>
        </Card>
      </section>

      {/* Logout */}
      <div className="mt-6 px-4">
        <Button
          variant="outline"
          className="w-full h-12 rounded-xl border-2 border-destructive text-destructive hover:bg-destructive/10 bg-transparent"
        >
          <LogOut className="mr-2 h-4 w-4" />
          Sign Out
        </Button>
      </div>

      {/* Version */}
      <p className="text-center text-xs text-muted-foreground mt-4">Saarthi v1.0.0</p>
    </div>
  )
}
