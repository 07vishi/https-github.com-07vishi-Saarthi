"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Search,
  Landmark,
  PartyPopper,
  Utensils,
  Palette,
  Music,
  BookOpen,
  MapPin,
  Star,
  Clock,
  Filter,
  Grid,
  List,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const categories = [
  { id: "all", icon: BookOpen, label: "All" },
  { id: "landmarks", icon: Landmark, label: "Landmarks" },
  { id: "festivals", icon: PartyPopper, label: "Festivals" },
  { id: "food", icon: Utensils, label: "Food" },
  { id: "traditions", icon: Palette, label: "Traditions" },
  { id: "music", icon: Music, label: "Music" },
]

const exploreItems = [
  {
    id: "1",
    title: "Taj Mahal",
    location: "Agra, India",
    category: "landmarks",
    image: "/taj-mahal-sunrise-india.jpg",
    description: "A timeless monument to love",
    rating: 4.9,
    reviews: 12500,
    duration: "2-3 hours",
    bestTime: "Sunrise",
    featured: true,
  },
  {
    id: "2",
    title: "Holi Festival",
    location: "India",
    category: "festivals",
    image: "/holi-festival-colors-celebration.jpg",
    description: "The vibrant festival of colors",
    rating: 4.8,
    reviews: 8900,
    duration: "1 day",
    bestTime: "March",
    featured: true,
  },
  {
    id: "3",
    title: "Sushi Making",
    location: "Tokyo, Japan",
    category: "food",
    image: "/authentic-sushi-making-japan.jpg",
    description: "Master the art of sushi",
    rating: 4.7,
    reviews: 3400,
    duration: "3 hours",
    bestTime: "Year-round",
    featured: false,
  },
  {
    id: "4",
    title: "Flamenco Dance",
    location: "Seville, Spain",
    category: "music",
    image: "/flamenco-dance-spain-performance.jpg",
    description: "Passionate rhythms of Spain",
    rating: 4.8,
    reviews: 4200,
    duration: "2 hours",
    bestTime: "Evening",
    featured: false,
  },
  {
    id: "5",
    title: "Machu Picchu",
    location: "Cusco, Peru",
    category: "landmarks",
    image: "/machu-picchu-peru-mountains.jpg",
    description: "Lost city of the Incas",
    rating: 4.9,
    reviews: 15600,
    duration: "4-5 hours",
    bestTime: "Apr-Oct",
    featured: true,
  },
  {
    id: "6",
    title: "Tea Ceremony",
    location: "Kyoto, Japan",
    category: "traditions",
    image: "/japanese-tea-ceremony-kyoto.jpg",
    description: "Ancient art of mindfulness",
    rating: 4.6,
    reviews: 2100,
    duration: "1.5 hours",
    bestTime: "Year-round",
    featured: false,
  },
  {
    id: "7",
    title: "Paella Cooking",
    location: "Valencia, Spain",
    category: "food",
    image: "/spanish-paella-seafood.jpg",
    description: "Spain's iconic rice dish",
    rating: 4.7,
    reviews: 1800,
    duration: "2 hours",
    bestTime: "Year-round",
    featured: false,
  },
  {
    id: "8",
    title: "Ramen Workshop",
    location: "Osaka, Japan",
    category: "food",
    image: "/japanese-ramen-noodle-soup.jpg",
    description: "Craft perfect noodle bowls",
    rating: 4.8,
    reviews: 2900,
    duration: "3 hours",
    bestTime: "Year-round",
    featured: false,
  },
]

export function ExploreScreen() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [searchQuery, setSearchQuery] = useState("")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")
  const [sortBy, setSortBy] = useState<"popular" | "rating" | "recent">("popular")

  const filteredItems = exploreItems
    .filter((item) => {
      const matchesCategory = selectedCategory === "all" || item.category === selectedCategory
      const matchesSearch =
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch
    })
    .sort((a, b) => {
      if (sortBy === "rating") return b.rating - a.rating
      if (sortBy === "recent") return 0
      return b.reviews - a.reviews
    })

  const featuredItems = filteredItems.filter((item) => item.featured)
  const regularItems = filteredItems.filter((item) => !item.featured)

  return (
    <div className="flex flex-col bg-background pb-4">
      {/* Header */}
      <header className="sticky top-0 z-10 bg-background px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <h1 className="font-serif text-2xl font-bold text-foreground">Explore</h1>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className={cn("rounded-full h-9 w-9", viewMode === "grid" && "bg-primary/10 text-primary")}
              onClick={() => setViewMode("grid")}
            >
              <Grid className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className={cn("rounded-full h-9 w-9", viewMode === "list" && "bg-primary/10 text-primary")}
              onClick={() => setViewMode("list")}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-4">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search experiences..."
            className="h-11 rounded-2xl border-2 border-border bg-card pl-11 text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                "flex flex-shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
                selectedCategory === category.id
                  ? "bg-primary text-primary-foreground"
                  : "border-2 border-border bg-card text-foreground hover:border-primary",
              )}
            >
              <category.icon className="h-4 w-4" />
              {category.label}
            </button>
          ))}
        </div>
      </header>

      {/* Sort Options */}
      <div className="flex items-center justify-between px-4 py-2">
        <p className="text-sm text-muted-foreground">{filteredItems.length} experiences found</p>
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="text-sm bg-card border border-border rounded-lg px-2 py-1 text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
          >
            <option value="popular">Most Popular</option>
            <option value="rating">Highest Rated</option>
            <option value="recent">Recently Added</option>
          </select>
        </div>
      </div>

      {/* Featured Section */}
      {featuredItems.length > 0 && selectedCategory === "all" && (
        <div className="px-4 mb-4">
          <h2 className="font-serif text-lg font-semibold text-foreground mb-3">Featured Experiences</h2>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {featuredItems.map((item) => (
              <Link key={item.id} href={`/explore/${item.id}`} className="flex-shrink-0">
                <Card className="w-[280px] overflow-hidden border-2 border-primary/30 bg-gradient-to-br from-primary/5 to-transparent transition-all hover:shadow-lg">
                  <div className="relative h-[160px]">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                    <Badge className="absolute top-2 left-2 rounded-full bg-secondary text-secondary-foreground text-[10px]">
                      Featured
                    </Badge>
                    <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-card/90 px-2 py-0.5">
                      <Star className="h-3 w-3 fill-secondary text-secondary" />
                      <span className="text-xs font-medium text-card-foreground">{item.rating}</span>
                    </div>
                    <div className="absolute bottom-2 left-2 right-2">
                      <h3 className="font-semibold text-white text-lg">{item.title}</h3>
                      <p className="text-xs text-white/80 flex items-center gap-1">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </p>
                    </div>
                  </div>
                  <CardContent className="p-3">
                    <p className="text-sm text-muted-foreground mb-2">{item.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {item.duration}
                      </span>
                      <span>{item.reviews.toLocaleString()} reviews</span>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Grid/List View */}
      <div className={cn("px-4 pt-2", viewMode === "grid" ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3")}>
        {(selectedCategory === "all" ? regularItems : filteredItems).map((item, index) => (
          <Link key={item.id} href={`/explore/${item.id}`}>
            {viewMode === "grid" ? (
              <Card
                className={cn(
                  "group overflow-hidden border-2 border-border transition-all hover:border-primary hover:shadow-lg",
                  index === 0 && selectedCategory !== "all" && "col-span-2",
                )}
              >
                <div className={cn("relative", index === 0 && selectedCategory !== "all" ? "h-[180px]" : "h-[140px]")}>
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-2 left-2 flex items-center gap-1">
                    <Badge className="rounded-full bg-primary/90 text-primary-foreground text-[10px] capitalize">
                      {item.category}
                    </Badge>
                  </div>
                  <div className="absolute top-2 right-2 flex items-center gap-0.5 rounded-full bg-card/90 px-1.5 py-0.5">
                    <Star className="h-2.5 w-2.5 fill-secondary text-secondary" />
                    <span className="text-[10px] font-medium text-card-foreground">{item.rating}</span>
                  </div>
                  <div className="absolute bottom-2 left-2 right-2">
                    <h3
                      className={cn(
                        "font-semibold text-white",
                        index === 0 && selectedCategory !== "all" ? "text-lg" : "text-sm",
                      )}
                    >
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-white/80 flex items-center gap-0.5">
                      <MapPin className="h-2.5 w-2.5" />
                      {item.location}
                    </p>
                  </div>
                </div>
              </Card>
            ) : (
              <Card className="overflow-hidden border-2 border-border transition-all hover:border-primary hover:shadow-md">
                <CardContent className="flex gap-3 p-3">
                  <div className="relative h-24 w-24 flex-shrink-0 rounded-xl overflow-hidden">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.title}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge className="rounded-full bg-primary/10 text-primary text-[10px] capitalize">
                          {item.category}
                        </Badge>
                        <div className="flex items-center gap-0.5">
                          <Star className="h-3 w-3 fill-secondary text-secondary" />
                          <span className="text-xs font-medium text-foreground">{item.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </p>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {item.duration}
                      </span>
                      <span>{item.reviews.toLocaleString()} reviews</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </Link>
        ))}
      </div>
    </div>
  )
}
