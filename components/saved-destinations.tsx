"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Heart, MapPin, Star, Trash2, Calendar, Grid, List, FolderPlus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const savedItems = [
  {
    id: "1",
    type: "destination",
    name: "Taj Mahal",
    location: "Agra, India",
    image: "/taj-mahal-sunrise-india.jpg",
    rating: 4.9,
    savedDate: "Dec 5, 2024",
    category: "landmarks",
  },
  {
    id: "2",
    type: "destination",
    name: "Kyoto Temples",
    location: "Kyoto, Japan",
    image: "/kyoto-temple-cherry-blossom-japan.jpg",
    rating: 4.8,
    savedDate: "Dec 3, 2024",
    category: "landmarks",
  },
  {
    id: "3",
    type: "recipe",
    name: "Butter Chicken",
    location: "Indian Cuisine",
    image: "/butter-chicken-indian-curry.jpg",
    rating: 4.9,
    savedDate: "Dec 1, 2024",
    category: "recipes",
  },
  {
    id: "4",
    type: "destination",
    name: "Machu Picchu",
    location: "Cusco, Peru",
    image: "/machu-picchu-peru-mountains.jpg",
    rating: 4.9,
    savedDate: "Nov 28, 2024",
    category: "landmarks",
  },
  {
    id: "5",
    type: "destination",
    name: "Marrakech Medina",
    location: "Marrakech, Morocco",
    image: "/marrakech-medina-colorful-morocco.jpg",
    rating: 4.7,
    savedDate: "Nov 25, 2024",
    category: "landmarks",
  },
  {
    id: "6",
    type: "recipe",
    name: "Pad Thai",
    location: "Thai Cuisine",
    image: "/pad-thai-noodles-shrimp.jpg",
    rating: 4.8,
    savedDate: "Nov 20, 2024",
    category: "recipes",
  },
]

const collections = [
  { id: "all", name: "All Saved", count: savedItems.length },
  { id: "landmarks", name: "Landmarks", count: savedItems.filter((i) => i.category === "landmarks").length },
  { id: "recipes", name: "Recipes", count: savedItems.filter((i) => i.category === "recipes").length },
  { id: "asia-trip", name: "Asia Trip 2025", count: 3 },
]

export function SavedDestinations() {
  const [items, setItems] = useState(savedItems)
  const [selectedCollection, setSelectedCollection] = useState("all")
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid")

  const filteredItems =
    selectedCollection === "all" ? items : items.filter((item) => item.category === selectedCollection)

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-serif text-lg font-semibold text-foreground">Saved</h1>
              <p className="text-xs text-muted-foreground">{items.length} items saved</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-full border-2 h-9 bg-transparent">
              <FolderPlus className="h-4 w-4 mr-1" />
              New Collection
            </Button>
          </div>
        </div>
      </header>

      {/* Collections */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-border bg-card p-4 scrollbar-hide">
        {collections.map((collection) => (
          <button
            key={collection.id}
            onClick={() => setSelectedCollection(collection.id)}
            className={cn(
              "flex flex-shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
              selectedCollection === collection.id
                ? "bg-primary text-primary-foreground"
                : "border-2 border-border bg-card text-foreground hover:border-primary",
            )}
          >
            {collection.name}
            <Badge
              variant="secondary"
              className={cn(
                "rounded-full text-xs h-5 min-w-[20px] flex items-center justify-center",
                selectedCollection === collection.id ? "bg-white/20 text-white" : "bg-muted text-muted-foreground",
              )}
            >
              {collection.count}
            </Badge>
          </button>
        ))}
      </div>

      {/* View Toggle */}
      <div className="flex items-center justify-between px-4 py-3 bg-muted/30">
        <p className="text-sm text-muted-foreground">{filteredItems.length} items</p>
        <div className="flex items-center gap-2">
          <Button
            variant={viewMode === "grid" ? "default" : "ghost"}
            size="icon"
            className="h-8 w-8 rounded-lg"
            onClick={() => setViewMode("grid")}
          >
            <Grid className="h-4 w-4" />
          </Button>
          <Button
            variant={viewMode === "list" ? "default" : "ghost"}
            size="icon"
            className="h-8 w-8 rounded-lg"
            onClick={() => setViewMode("list")}
          >
            <List className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Items */}
      <div className={cn("p-4", viewMode === "grid" ? "grid grid-cols-2 gap-3" : "flex flex-col gap-3")}>
        {filteredItems.map((item) => (
          <Card
            key={item.id}
            className={cn(
              "overflow-hidden border-2 border-border transition-all hover:border-primary group",
              viewMode === "list" && "flex flex-row",
            )}
          >
            <Link
              href={item.type === "recipe" ? `/recipes/${item.id}` : `/explore/${item.id}`}
              className={cn(viewMode === "list" && "flex flex-row flex-1")}
            >
              <div className={cn("relative", viewMode === "grid" ? "h-[120px]" : "h-[100px] w-[100px] flex-shrink-0")}>
                <img src={item.image || "/placeholder.svg"} alt={item.name} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <Badge className="absolute top-2 left-2 rounded-full bg-white/90 text-foreground text-[10px]">
                  <Star className="mr-0.5 h-3 w-3 fill-secondary text-secondary" />
                  {item.rating}
                </Badge>
              </div>
              <CardContent className={cn("p-3", viewMode === "list" && "flex-1 flex flex-col justify-center")}>
                <h3 className="font-semibold text-foreground text-sm mb-1 truncate">{item.name}</h3>
                <p className="text-xs text-muted-foreground flex items-center gap-1 mb-2">
                  <MapPin className="h-3 w-3" />
                  {item.location}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                    <Calendar className="h-3 w-3" />
                    {item.savedDate}
                  </span>
                </div>
              </CardContent>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 h-8 w-8 rounded-full bg-black/20 text-white hover:bg-accent hover:text-white opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={() => handleRemove(item.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </Card>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="flex flex-col items-center justify-center py-12 text-center px-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
            <Heart className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-medium text-foreground mb-1">No saved items yet</h3>
          <p className="text-sm text-muted-foreground mb-4">Start exploring and save your favorite destinations</p>
          <Link href="/explore">
            <Button className="rounded-full bg-primary">Explore Now</Button>
          </Link>
        </div>
      )}
    </div>
  )
}
