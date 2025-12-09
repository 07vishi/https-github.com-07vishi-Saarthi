"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Play, Clock, MapPin, Star, Globe, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const wonders = [
  {
    id: "1",
    name: "Taj Mahal",
    location: "India",
    image: "/taj-mahal-sunrise-india.jpg",
    duration: "15 min",
    rating: 4.9,
  },
  {
    id: "3",
    name: "Machu Picchu",
    location: "Peru",
    image: "/machu-picchu-peru-mountains.jpg",
    duration: "20 min",
    rating: 4.9,
  },
  {
    id: "4",
    name: "Great Wall of China",
    location: "China",
    image: "/great-wall-china-mountains.jpg",
    duration: "25 min",
    rating: 4.8,
  },
  {
    id: "5",
    name: "Colosseum",
    location: "Italy",
    image: "/colosseum-rome-italy-ancient.jpg",
    duration: "18 min",
    rating: 4.7,
  },
  {
    id: "6",
    name: "Pyramids of Giza",
    location: "Egypt",
    image: "/pyramids-giza-egypt-sphinx.jpg",
    duration: "22 min",
    rating: 4.9,
  },
  {
    id: "8",
    name: "Petra",
    location: "Jordan",
    image: "/petra-treasury-jordan-ancient.jpg",
    duration: "20 min",
    rating: 4.9,
  },
  {
    id: "9",
    name: "Christ the Redeemer",
    location: "Brazil",
    image: "/christ-redeemer-rio-brazil.jpg",
    duration: "10 min",
    rating: 4.8,
  },
]

export function FeaturedTourCollection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const totalDuration = wonders.reduce((sum, w) => sum + Number.parseInt(w.duration), 0)

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Hero */}
      <div className="relative h-[300px]">
        <img
          src="/world-wonders-collage-ancient-modern.jpg"
          alt="Ancient Wonders"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-black/30" />

        {/* Header */}
        <div className="absolute top-0 left-0 right-0 p-4">
          <Link href="/virtual-tours">
            <Button variant="ghost" size="icon" className="rounded-full bg-black/30 text-white hover:bg-black/50">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <Badge className="rounded-full bg-secondary text-secondary-foreground text-xs mb-2">
            Featured Collection
          </Badge>
          <h1 className="font-serif text-2xl font-bold text-foreground mb-2">Ancient Wonders Collection</h1>
          <p className="text-sm text-muted-foreground mb-3">
            Explore the 7 wonders of the ancient and modern world in stunning 360 VR
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Globe className="h-3 w-3" />
              {wonders.length} landmarks
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {totalDuration}+ min total
            </span>
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-secondary text-secondary" />
              4.9 avg rating
            </span>
          </div>
        </div>
      </div>

      {/* Start Tour Button */}
      <div className="px-4 -mt-6 relative z-10">
        <Link href={`/virtual-tours/${wonders[0].id}`}>
          <Button className="w-full h-14 rounded-2xl bg-primary text-white font-semibold shadow-lg animate-pulse-glow">
            <Play className="mr-2 h-5 w-5 fill-white" />
            Start Full Tour Experience
          </Button>
        </Link>
      </div>

      {/* Wonders List */}
      <div className="p-4">
        <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Included Landmarks</h2>
        <div className="flex flex-col gap-3">
          {wonders.map((wonder, index) => (
            <Link key={wonder.id} href={`/virtual-tours/${wonder.id}`}>
              <Card className="overflow-hidden border-2 border-border hover:border-primary transition-all">
                <CardContent className="p-0 flex items-center">
                  <div className="relative h-[80px] w-[100px] flex-shrink-0">
                    <img
                      src={wonder.image || "/placeholder.svg"}
                      alt={wonder.name}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black/30" />
                    <div className="absolute top-2 left-2 flex h-6 w-6 items-center justify-center rounded-full bg-primary text-white text-xs font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-1 p-3">
                    <h3 className="font-semibold text-foreground">{wonder.name}</h3>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mt-1">
                      <span className="flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {wonder.location}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {wonder.duration}
                      </span>
                    </div>
                  </div>
                  <div className="pr-3">
                    <Badge variant="secondary" className="rounded-full bg-secondary/20 text-foreground text-xs">
                      <Star className="mr-0.5 h-3 w-3 fill-secondary text-secondary" />
                      {wonder.rating}
                    </Badge>
                  </div>
                  <ChevronRight className="h-5 w-5 text-muted-foreground mr-3" />
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>

      {/* Tour Info */}
      <div className="p-4 pt-0">
        <Card className="border-2 border-primary/30 bg-primary/5">
          <CardContent className="p-4">
            <h3 className="font-semibold text-foreground mb-2">About This Collection</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Journey through time and space as you explore humanity's greatest architectural achievements. From the
              eternal beauty of the Taj Mahal to the mysterious Petra carved into rose-red cliffs, experience these
              wonders as if you were standing right there. Each tour features detailed historical narration, 360-degree
              views, and interactive hotspots.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
