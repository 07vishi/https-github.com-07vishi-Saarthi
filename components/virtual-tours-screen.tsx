"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Search, MapPin, Eye, Star, Globe, Play, Heart, View, Compass } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

const regions = [
  { id: "all", label: "All", icon: Globe },
  { id: "asia", label: "Asia", flag: "🌏" },
  { id: "europe", label: "Europe", flag: "🌍" },
  { id: "africa", label: "Africa", flag: "🌍" },
  { id: "americas", label: "Americas", flag: "🌎" },
  { id: "oceania", label: "Oceania", flag: "🌏" },
]

const landmarks = [
  {
    id: "1",
    name: "Taj Mahal",
    location: "Agra, India",
    region: "asia",
    image: "/taj-mahal-sunrise-india.jpg",
    rating: 4.9,
    views: "2.3M",
    duration: "15 min",
    hasVR: true,
    has360: true,
    description: "Symbol of eternal love and UNESCO World Heritage Site",
  },
  {
    id: "2",
    name: "Eiffel Tower",
    location: "Paris, France",
    region: "europe",
    image: "/eiffel-tower-paris-night.jpg",
    rating: 4.8,
    views: "3.1M",
    duration: "12 min",
    hasVR: true,
    has360: true,
    description: "Iconic iron lattice tower on the Champ de Mars",
  },
  {
    id: "3",
    name: "Machu Picchu",
    location: "Cusco, Peru",
    region: "americas",
    image: "/machu-picchu-peru-mountains.jpg",
    rating: 4.9,
    views: "1.8M",
    duration: "20 min",
    hasVR: true,
    has360: true,
    description: "15th-century Inca citadel in the Andes Mountains",
  },
  {
    id: "4",
    name: "Great Wall of China",
    location: "Beijing, China",
    region: "asia",
    image: "/great-wall-china-mountains.jpg",
    rating: 4.8,
    views: "2.5M",
    duration: "25 min",
    hasVR: true,
    has360: true,
    description: "Ancient fortification stretching thousands of miles",
  },
  {
    id: "5",
    name: "Colosseum",
    location: "Rome, Italy",
    region: "europe",
    image: "/colosseum-rome-italy-ancient.jpg",
    rating: 4.7,
    views: "2.1M",
    duration: "18 min",
    hasVR: true,
    has360: true,
    description: "Ancient amphitheater and icon of Imperial Rome",
  },
  {
    id: "6",
    name: "Pyramids of Giza",
    location: "Cairo, Egypt",
    region: "africa",
    image: "/pyramids-giza-egypt-sphinx.jpg",
    rating: 4.9,
    views: "2.8M",
    duration: "22 min",
    hasVR: true,
    has360: true,
    description: "Ancient wonder and last surviving of the Seven Wonders",
  },
  {
    id: "7",
    name: "Sydney Opera House",
    location: "Sydney, Australia",
    region: "oceania",
    image: "/sydney-opera-house-harbor.jpg",
    rating: 4.7,
    views: "1.5M",
    duration: "14 min",
    hasVR: true,
    has360: true,
    description: "Iconic performing arts center with sail-like design",
  },
  {
    id: "8",
    name: "Petra",
    location: "Ma'an, Jordan",
    region: "asia",
    image: "/petra-treasury-jordan-ancient.jpg",
    rating: 4.9,
    views: "1.9M",
    duration: "20 min",
    hasVR: true,
    has360: true,
    description: "Ancient city carved into rose-red cliffs",
  },
  {
    id: "9",
    name: "Christ the Redeemer",
    location: "Rio de Janeiro, Brazil",
    region: "americas",
    image: "/christ-redeemer-rio-brazil.jpg",
    rating: 4.8,
    views: "2.0M",
    duration: "10 min",
    hasVR: true,
    has360: true,
    description: "Art Deco statue overlooking the city from Corcovado mountain",
  },
  {
    id: "10",
    name: "Angkor Wat",
    location: "Siem Reap, Cambodia",
    region: "asia",
    image: "/angkor-wat-cambodia-temple-sunrise.jpg",
    rating: 4.9,
    views: "1.6M",
    duration: "25 min",
    hasVR: true,
    has360: true,
    description: "Largest religious monument in the world",
  },
  {
    id: "11",
    name: "Santorini",
    location: "Cyclades, Greece",
    region: "europe",
    image: "/santorini-greece-blue-domes-sunset.jpg",
    rating: 4.8,
    views: "1.7M",
    duration: "16 min",
    hasVR: true,
    has360: true,
    description: "Stunning volcanic island with iconic blue-domed churches",
  },
  {
    id: "12",
    name: "Victoria Falls",
    location: "Zambia/Zimbabwe",
    region: "africa",
    image: "/victoria-falls-waterfall-africa-rainbow.jpg",
    rating: 4.9,
    views: "1.2M",
    duration: "18 min",
    hasVR: true,
    has360: true,
    description: "One of the world's largest and most spectacular waterfalls",
  },
]

const featuredTour = {
  id: "featured",
  name: "Ancient Wonders Collection",
  description: "Explore 7 wonders of the ancient and modern world in stunning 360° VR",
  image: "/world-wonders-collage-ancient-modern.jpg",
  landmarks: 7,
  duration: "2+ hours",
  rating: 4.9,
}

export function VirtualToursScreen() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedRegion, setSelectedRegion] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [savedLandmarks, setSavedLandmarks] = useState<string[]>(["1", "3"])

  const filteredLandmarks = landmarks.filter((landmark) => {
    const matchesSearch =
      landmark.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      landmark.location.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesRegion = selectedRegion === "all" || landmark.region === selectedRegion
    return matchesSearch && matchesRegion
  })

  const toggleSaved = (id: string, e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setSavedLandmarks((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  return (
    <div className="flex flex-col gap-6 px-4 pb-6 pt-4">
      {/* Header */}
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-xl font-bold text-foreground">Virtual Tours</h1>
          <p className="text-sm text-muted-foreground">Explore the world in 360° & VR</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="rounded-full bg-primary/20 text-primary text-xs">
            <View className="mr-1 h-3 w-3" />
            VR Ready
          </Badge>
        </div>
      </header>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground z-10" />
        <Input
          placeholder="Search landmarks..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="h-12 rounded-2xl border-2 border-border bg-card pl-11 text-foreground placeholder:text-muted-foreground focus:border-primary"
        />
      </div>

      {/* Featured Tour Banner */}
      <Link href="/virtual-tours/featured">
        <Card className="overflow-hidden border-0 bg-gradient-to-r from-primary via-primary to-teal-dark shadow-lg">
          <div className="relative h-[160px]">
            <img
              src={featuredTour.image || "/placeholder.svg"}
              alt={featuredTour.name}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent" />
            <CardContent className="relative z-10 flex h-full flex-col justify-center p-4">
              <Badge className="w-fit rounded-full bg-white/20 text-white text-[10px] mb-2">Featured Collection</Badge>
              <h2 className="font-serif text-xl font-bold text-white mb-1">{featuredTour.name}</h2>
              <p className="text-sm text-white/80 mb-3">{featuredTour.description}</p>
              <div className="flex items-center gap-4 text-xs text-white/80">
                <span className="flex items-center gap-1">
                  <MapPin className="h-3 w-3" />
                  {featuredTour.landmarks} landmarks
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-3 w-3" />
                  {featuredTour.duration}
                </span>
                <span className="flex items-center gap-1">
                  <Star className="h-3 w-3 fill-secondary text-secondary" />
                  {featuredTour.rating}
                </span>
              </div>
            </CardContent>
            <div className="absolute right-4 top-1/2 -translate-y-1/2">
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                <Play className="h-6 w-6 text-white fill-white" />
              </div>
            </div>
          </div>
        </Card>
      </Link>

      {/* Region Filters */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {regions.map((region) => (
          <button
            key={region.id}
            onClick={() => setSelectedRegion(region.id)}
            className={cn(
              "flex flex-shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
              selectedRegion === region.id
                ? "bg-primary text-primary-foreground"
                : "border-2 border-border bg-card text-foreground hover:border-primary",
            )}
          >
            {region.flag ? <span>{region.flag}</span> : <region.icon className="h-4 w-4" />}
            {region.label}
          </button>
        ))}
      </div>

      {/* View Mode Toggle */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">{filteredLandmarks.length} landmarks</p>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "outline"}
            size="sm"
            className="h-8 rounded-lg"
            onClick={() => setViewMode("grid")}
          >
            Grid
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "outline"}
            size="sm"
            className="h-8 rounded-lg"
            onClick={() => setViewMode("list")}
          >
            List
          </Button>
        </div>
      </div>

      {/* Landmarks Grid/List */}
      <div className={cn(viewMode === "grid" ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3")}>
        {filteredLandmarks.map((landmark) => (
          <Link key={landmark.id} href={`/virtual-tours/${landmark.id}`}>
            <Card
              className={cn(
                "overflow-hidden border-2 border-border transition-all hover:border-primary hover:shadow-lg active:scale-[0.98]",
                viewMode === "list" && "flex flex-row",
              )}
            >
              <div className={cn("relative", viewMode === "grid" ? "h-[120px]" : "h-[100px] w-[120px] flex-shrink-0")}>
                <img
                  src={landmark.image || "/placeholder.svg"}
                  alt={landmark.name}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/20 backdrop-blur-sm hover:bg-black/40"
                  onClick={(e) => toggleSaved(landmark.id, e)}
                >
                  <Heart
                    className={cn(
                      "h-4 w-4",
                      savedLandmarks.includes(landmark.id) ? "fill-accent text-accent" : "text-white",
                    )}
                  />
                </Button>
                {landmark.hasVR && (
                  <Badge className="absolute bottom-2 left-2 rounded-full bg-primary/90 text-[10px] text-white">
                    <View className="mr-0.5 h-3 w-3" />
                    VR
                  </Badge>
                )}
                {viewMode === "grid" && (
                  <div className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white/20 backdrop-blur-sm">
                    <Play className="h-4 w-4 text-white fill-white" />
                  </div>
                )}
              </div>
              <CardContent className={cn("p-3", viewMode === "list" && "flex-1 flex flex-col justify-center")}>
                <h3 className="font-semibold text-foreground text-sm mb-1">{landmark.name}</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                  <MapPin className="h-3 w-3" />
                  {landmark.location}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-secondary/20 text-secondary text-[10px] text-foreground"
                    >
                      <Star className="mr-0.5 h-3 w-3 fill-secondary text-secondary" />
                      {landmark.rating}
                    </Badge>
                    <span className="text-[10px] text-muted-foreground">{landmark.duration}</span>
                  </div>
                  <span className="text-[10px] text-muted-foreground flex items-center gap-0.5">
                    <Eye className="h-3 w-3" />
                    {landmark.views}
                  </span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {filteredLandmarks.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
            <Compass className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-medium text-foreground mb-1">No landmarks found</h3>
          <p className="text-sm text-muted-foreground">Try a different search or region filter</p>
        </div>
      )}
    </div>
  )
}
