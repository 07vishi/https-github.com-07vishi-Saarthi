"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Search,
  MapPin,
  Compass,
  UtensilsCrossed,
  Languages,
  Bell,
  ChevronRight,
  Star,
  Calendar,
  TrendingUp,
  Heart,
  X,
  Sparkles,
  ArrowRight,
  Play,
  Globe,
  Users,
  Map,
  Eye,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"
import { SaarthiLogo } from "./saarthi-logo"

const quickCategories = [
  { icon: Compass, label: "Explore", href: "/explore", color: "bg-primary" },
  { icon: Map, label: "Tours", href: "/virtual-tours", color: "bg-orange" },
  { icon: UtensilsCrossed, label: "Recipes", href: "/recipes", color: "bg-secondary" },
  { icon: Languages, label: "Language", href: "/language", color: "bg-earth-brown" },
]

const featuredDestinations = [
  {
    id: "1",
    name: "Jaipur, India",
    description: "Pink City of Palaces",
    image: "/jaipur-pink-city-palace-india.jpg",
    rating: 4.8,
    reviews: "2.3k",
    bestTime: "Oct - Mar",
    highlights: ["Hawa Mahal", "Amber Fort", "Local Markets"],
    price: "From $45/day",
  },
  {
    id: "5",
    name: "Kyoto, Japan",
    description: "Ancient Temples & Gardens",
    image: "/kyoto-temple-cherry-blossom-japan.jpg",
    rating: 4.9,
    reviews: "3.1k",
    bestTime: "Mar - May",
    highlights: ["Fushimi Inari", "Geisha District", "Zen Gardens"],
    price: "From $80/day",
  },
  {
    id: "3",
    name: "Marrakech, Morocco",
    description: "Vibrant Souks & Riads",
    image: "/marrakech-medina-colorful-morocco.jpg",
    rating: 4.7,
    reviews: "1.8k",
    bestTime: "Mar - May",
    highlights: ["Medina", "Majorelle Garden", "Spice Markets"],
    price: "From $35/day",
  },
]

const virtualTours = [
  {
    id: "1",
    name: "Taj Mahal",
    location: "India",
    image: "/taj-mahal-sunrise-india.jpg",
    views: "2.3M",
    duration: "15 min",
  },
  {
    id: "3",
    name: "Machu Picchu",
    location: "Peru",
    image: "/machu-picchu-peru-mountains.jpg",
    views: "1.8M",
    duration: "20 min",
  },
  {
    id: "2",
    name: "Eiffel Tower",
    location: "France",
    image: "/placeholder.svg?height=200&width=300",
    views: "3.1M",
    duration: "12 min",
  },
]

const globalFestivals = [
  { id: "1", name: "Diwali", date: "Nov 1, 2025", location: "India", daysLeft: 327, color: "bg-orange" },
  { id: "2", name: "Cherry Blossom", date: "Apr 1, 2025", location: "Japan", daysLeft: 113, color: "bg-pink-500" },
  { id: "3", name: "Carnival", date: "Mar 1, 2025", location: "Brazil", daysLeft: 82, color: "bg-secondary" },
]

const trendingStories = [
  {
    id: "1",
    title: "Hidden Temples of Bali",
    author: "Sarah M.",
    image: "/placeholder.svg?height=150&width=200",
    likes: 234,
  },
  {
    id: "2",
    title: "Street Food Tour in Bangkok",
    author: "John K.",
    image: "/placeholder.svg?height=150&width=200",
    likes: 189,
  },
]

const featuredRecipes = [
  { id: "1", name: "Butter Chicken", cuisine: "Indian", image: "/butter-chicken-indian-curry.jpg", time: "45 min" },
  { id: "2", name: "Pad Thai", cuisine: "Thai", image: "/pad-thai-noodles-shrimp.jpg", time: "30 min" },
]

const allSearchableItems = [
  { id: "1", title: "Taj Mahal", type: "landmark", href: "/explore/1", image: "/taj-mahal-sunrise-india.jpg" },
  {
    id: "2",
    title: "Holi Festival",
    type: "festival",
    href: "/explore/2",
    image: "/holi-festival-colors-celebration.jpg",
  },
  { id: "3", title: "Butter Chicken", type: "recipe", href: "/recipes/1", image: "/butter-chicken-indian-curry.jpg" },
  {
    id: "4",
    title: "Kyoto Temples",
    type: "landmark",
    href: "/explore/5",
    image: "/kyoto-temple-cherry-blossom-japan.jpg",
  },
  { id: "5", title: "Hindi Language", type: "language", href: "/language", image: null },
  { id: "6", title: "Jaipur", type: "destination", href: "/explore/1", image: "/jaipur-pink-city-palace-india.jpg" },
]

export function HomeScreen() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = useState("")
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [greeting, setGreeting] = useState("Hello")
  const [currentDestIndex, setCurrentDestIndex] = useState(0)
  const [savedItems, setSavedItems] = useState<string[]>(["2"])
  const [showNotifications, setShowNotifications] = useState(false)
  const [notifications] = useState([
    { id: 1, text: "Your Jaipur trip starts in 7 days!", time: "2h ago", read: false },
    { id: 2, text: "New virtual tour: Petra, Jordan", time: "5h ago", read: true },
    { id: 3, text: "Diwali Festival is coming up!", time: "1d ago", read: true },
  ])

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting("Good Morning")
    else if (hour < 17) setGreeting("Good Afternoon")
    else setGreeting("Good Evening")
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentDestIndex((prev) => (prev + 1) % featuredDestinations.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const searchResults = searchQuery.trim()
    ? allSearchableItems.filter(
        (item) =>
          item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.type.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : []

  const handleSearchSelect = (href: string) => {
    setSearchQuery("")
    setShowSearchResults(false)
    router.push(href)
  }

  const toggleSaved = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setSavedItems((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const unreadCount = notifications.filter((n) => !n.read).length

  return (
    <div className="flex flex-col gap-6 pb-6">
      {/* Hero Section with Immersive Imagery */}
      <div className="relative h-[280px] -mx-0 overflow-hidden">
        <img
          src={featuredDestinations[currentDestIndex].image || "/placeholder.svg"}
          alt={featuredDestinations[currentDestIndex].name}
          className="h-full w-full object-cover transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />

        {/* Header Overlay */}
        <div className="absolute top-0 left-0 right-0 px-4 pt-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-white/80">{greeting}</p>
              <h1 className="font-serif text-xl font-bold text-white">Explorer</h1>
            </div>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Button
                  variant="ghost"
                  size="icon"
                  className="rounded-full bg-black/20 text-white hover:bg-black/40"
                  onClick={() => setShowNotifications(!showNotifications)}
                >
                  <Bell className="h-5 w-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-accent text-[10px] font-bold text-white flex items-center justify-center">
                      {unreadCount}
                    </span>
                  )}
                </Button>
                {showNotifications && (
                  <Card className="absolute right-0 top-12 w-72 z-50 shadow-xl border-2">
                    <CardContent className="p-0">
                      <div className="p-3 border-b border-border">
                        <h3 className="font-semibold text-foreground">Notifications</h3>
                      </div>
                      {notifications.map((notif) => (
                        <div
                          key={notif.id}
                          className={cn(
                            "p-3 border-b border-border last:border-0 hover:bg-muted/50 cursor-pointer",
                            !notif.read && "bg-primary/5",
                          )}
                        >
                          <p className="text-sm text-foreground">{notif.text}</p>
                          <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}
              </div>
              <SaarthiLogo size="sm" />
            </div>
          </div>
        </div>

        {/* Hero Content */}
        <div className="absolute bottom-4 left-4 right-4">
          <Badge className="rounded-full bg-white/20 text-xs backdrop-blur-sm mb-2 text-foreground">
            <Sparkles className="mr-1 h-3 w-3" />
            Featured Destination
          </Badge>
          <h2 className="font-serif text-2xl font-bold mb-1 text-primary">
            {featuredDestinations[currentDestIndex].name}
          </h2>
          <p className="text-sm mb-3 text-primary">{featuredDestinations[currentDestIndex].description}</p>
          <Link href={`/explore/${featuredDestinations[currentDestIndex].id}`}>
            <Button className="rounded-full bg-primary shadow-lg">
              Explore Now <ChevronRight className="ml-1 h-4 w-4" />
            </Button>
          </Link>
        </div>

        {/* Pagination */}
        <div className="absolute bottom-4 right-4 flex gap-1.5">
          {featuredDestinations.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentDestIndex(index)}
              className={cn(
                "h-1.5 rounded-full transition-all",
                index === currentDestIndex ? "w-6 bg-white" : "w-1.5 bg-white/50",
              )}
            />
          ))}
        </div>
      </div>

      <div className="px-4 flex flex-col gap-6">
        {/* Search Bar */}
        <div className="relative -mt-8">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10" />
          <Input
            placeholder="Search destinations, cultures, recipes..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setShowSearchResults(true)
            }}
            onFocus={() => setShowSearchResults(true)}
            className="h-12 rounded-2xl border-2 border-border bg-card pl-11 pr-10 text-foreground placeholder:text-muted-foreground focus:border-primary shadow-lg"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="icon"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full"
              onClick={() => {
                setSearchQuery("")
                setShowSearchResults(false)
              }}
            >
              <X className="h-4 w-4" />
            </Button>
          )}

          {showSearchResults && searchQuery.trim() && (
            <Card className="absolute left-0 right-0 top-14 z-50 max-h-[350px] overflow-y-auto border-2 shadow-xl">
              <CardContent className="p-2">
                {searchResults.length > 0 ? (
                  searchResults.map((result) => (
                    <button
                      key={result.id}
                      className="flex w-full items-center gap-3 rounded-xl p-3 text-left transition-colors hover:bg-muted/50"
                      onClick={() => handleSearchSelect(result.href)}
                    >
                      {result.image ? (
                        <div className="h-12 w-12 rounded-xl overflow-hidden">
                          <img
                            src={result.image || "/placeholder.svg"}
                            alt={result.title}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-light">
                          <Search className="h-5 w-5 text-primary" />
                        </div>
                      )}
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{result.title}</p>
                        <p className="text-xs capitalize text-muted-foreground">{result.type}</p>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </button>
                  ))
                ) : (
                  <div className="p-4 text-center text-sm text-muted-foreground">
                    No results found for "{searchQuery}"
                  </div>
                )}
              </CardContent>
            </Card>
          )}
        </div>

        {showSearchResults && searchQuery.trim() && (
          <div className="fixed inset-0 z-40 bg-black/20" onClick={() => setShowSearchResults(false)} />
        )}

        {/* Quick Categories */}
        <section>
          <div className="grid grid-cols-4 gap-3">
            {quickCategories.map((category) => (
              <Link key={category.label} href={category.href}>
                <div className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-2xl shadow-sm transition-all hover:scale-105 hover:shadow-md active:scale-95",
                      category.color,
                    )}
                  >
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <span className="text-xs font-medium text-foreground">{category.label}</span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Virtual Tours Section */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              <h2 className="font-serif text-lg font-semibold text-foreground">Virtual Tours</h2>
            </div>
            <Link href="/virtual-tours" className="flex items-center gap-1 text-sm font-medium text-primary">
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {virtualTours.map((tour) => (
              <Link key={tour.id} href={`/virtual-tours/${tour.id}`} className="flex-shrink-0">
                <Card className="w-[160px] overflow-hidden border-2 border-border hover:border-primary transition-all">
                  <div className="relative h-[100px]">
                    <img
                      src={tour.image || "/placeholder.svg"}
                      alt={tour.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute top-2 left-2">
                      <Badge className="rounded-full bg-primary/90 text-[10px] text-white">360° VR</Badge>
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                        <Play className="h-5 w-5 text-white fill-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <h3 className="font-semibold text-white text-sm truncate">{tour.name}</h3>
                      <p className="text-[10px] text-white/80">{tour.location}</p>
                    </div>
                  </div>
                  <CardContent className="p-2">
                    <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-0.5">
                        <Eye className="h-3 w-3" />
                        {tour.views}
                      </span>
                      <span>{tour.duration}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Popular Destinations */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-serif text-lg font-semibold text-foreground">Popular Destinations</h2>
            <Link href="/explore" className="flex items-center gap-1 text-sm font-medium text-primary">
              See all <ChevronRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {featuredDestinations.map((destination, index) => (
              <Link key={destination.id} href={`/explore/${destination.id}`} className="flex-shrink-0">
                <Card className="w-[200px] overflow-hidden border-2 border-border hover:border-primary transition-all">
                  <div className="relative h-[120px]">
                    <img
                      src={destination.image || "/placeholder.svg"}
                      alt={destination.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Button
                      variant="ghost"
                      size="icon"
                      className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/40"
                      onClick={(e) => toggleSaved(`dest-${destination.id}`, e)}
                    >
                      <Heart
                        className={cn(
                          "h-4 w-4",
                          savedItems.includes(`dest-${destination.id}`) ? "fill-accent text-accent" : "text-white",
                        )}
                      />
                    </Button>
                    <Badge className="absolute top-2 left-2 rounded-full bg-white/90 text-foreground text-[10px]">
                      <Star className="mr-0.5 h-3 w-3 fill-secondary text-secondary" />
                      {destination.rating}
                    </Badge>
                  </div>
                  <CardContent className="p-3">
                    <h3 className="font-semibold text-foreground text-sm">{destination.name}</h3>
                    <p className="text-xs text-muted-foreground mb-2">{destination.description}</p>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground">{destination.reviews} reviews</span>
                      <span className="font-semibold text-primary">{destination.price}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Global Festivals Calendar */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-secondary" />
              <h2 className="font-serif text-lg font-semibold text-foreground">Global Festivals</h2>
            </div>
            <Link href="/explore?category=festivals" className="text-sm font-medium text-primary">
              View all
            </Link>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {globalFestivals.map((festival) => (
              <Card
                key={festival.id}
                className="flex-shrink-0 w-[140px] border-2 border-border hover:border-secondary transition-all"
              >
                <CardContent className="p-3">
                  <Badge className={cn("rounded-full text-white text-[10px] mb-2", festival.color)}>
                    {festival.daysLeft} days
                  </Badge>
                  <h3 className="font-medium text-foreground text-sm">{festival.name}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{festival.date}</p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3" />
                    {festival.location}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Trending Stories */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-orange" />
              <h2 className="font-serif text-lg font-semibold text-foreground">Trending Stories</h2>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {trendingStories.map((story) => (
              <Card
                key={story.id}
                className="flex-shrink-0 w-[200px] border-2 border-border hover:border-orange transition-all"
              >
                <div className="relative h-[100px]">
                  <img
                    src={story.image || "/placeholder.svg"}
                    alt={story.title}
                    className="h-full w-full object-cover rounded-t-lg"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <CardContent className="p-3">
                  <h3 className="font-medium text-foreground text-sm mb-1">{story.title}</h3>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Users className="h-3 w-3" />
                      {story.author}
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="h-3 w-3" />
                      {story.likes}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Featured Recipes */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <UtensilsCrossed className="h-5 w-5 text-orange" />
              <h2 className="font-serif text-lg font-semibold text-foreground">Featured Recipes</h2>
            </div>
            <Link href="/recipes" className="text-sm font-medium text-primary">
              View all
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {featuredRecipes.map((recipe) => (
              <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
                <Card className="overflow-hidden border-2 border-border hover:border-orange transition-all">
                  <div className="relative h-[80px]">
                    <img
                      src={recipe.image || "/placeholder.svg"}
                      alt={recipe.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardContent className="p-2">
                    <h3 className="font-medium text-foreground text-sm truncate">{recipe.name}</h3>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>{recipe.cuisine}</span>
                      <span>{recipe.time}</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section>
          <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary via-primary to-teal-dark">
            <CardContent className="p-6 text-center">
              <Globe className="h-10 w-10 text-white/80 mx-auto mb-3" />
              <h3 className="font-serif text-xl font-bold text-white mb-2">Explore World Cultures</h3>
              <p className="text-sm text-white/80 mb-4">
                Discover traditions, cuisines, and hidden gems from around the globe
              </p>
              <Link href="/explore">
                <Button className="rounded-full bg-white text-primary hover:bg-white/90">
                  Start Exploring <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </section>
      </div>
    </div>
  )
}
