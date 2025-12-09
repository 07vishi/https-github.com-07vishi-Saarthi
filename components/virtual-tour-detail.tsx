"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Clock,
  Eye,
  Star,
  Play,
  Pause,
  Maximize2,
  RotateCcw,
  Compass,
  Info,
  Camera,
  MessageCircle,
  View,
  Send,
  ThumbsUp,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Comment {
  id: string
  user: string
  avatar: string
  text: string
  date: string
  likes: number
}

const landmarkData: Record<
  string,
  {
    name: string
    location: string
    country: string
    region: string
    image: string
    gallery: string[]
    rating: number
    views: string
    duration: string
    description: string
    history: string
    facts: string[]
    bestTime: string
    entryFee: string
    coordinates: { lat: number; lng: number }
    relatedLandmarks: { id: string; name: string; image: string; location: string }[]
    comments: Comment[]
  }
> = {
  "1": {
    name: "Taj Mahal",
    location: "Agra",
    country: "India",
    region: "Asia",
    image: "/taj-mahal-sunrise-india.jpg",
    gallery: [
      "/taj-mahal-sunrise-india.jpg",
      "/taj-mahal-reflection-pool.jpg",
      "/taj-mahal-interior-dome.jpg",
      "/taj-mahal-garden-view.jpg",
    ],
    rating: 4.9,
    views: "2.3M",
    duration: "15 min",
    description:
      "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, India. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.",
    history:
      "Construction began in 1632 and was completed in 1653, employing thousands of artisans and craftsmen. The complex covers 17 hectares and includes a mosque, guest house, and formal gardens.",
    facts: [
      "Built with white marble from Rajasthan",
      "Took 22 years to complete",
      "Over 20,000 workers were employed",
      "UNESCO World Heritage Site since 1983",
      "Receives 7-8 million visitors annually",
    ],
    bestTime: "October to March",
    entryFee: "₹50 (Indians) / ₹1,100 (Foreigners)",
    coordinates: { lat: 27.1751, lng: 78.0421 },
    relatedLandmarks: [
      { id: "4", name: "Great Wall of China", image: "/great-wall.jpg", location: "Beijing, China" },
      { id: "8", name: "Petra", image: "/petra-jordan.jpg", location: "Ma'an, Jordan" },
      { id: "10", name: "Angkor Wat", image: "/placeholder.svg?height=100&width=150", location: "Siem Reap, Cambodia" },
    ],
    comments: [
      {
        id: "1",
        user: "Sarah M.",
        avatar: "/placeholder.svg?height=40&width=40",
        text: "The VR experience is breathtaking! Almost like being there.",
        date: "2 days ago",
        likes: 24,
      },
      {
        id: "2",
        user: "John K.",
        avatar: "/placeholder.svg?height=40&width=40",
        text: "Amazing detail in the 360° tour. Could see intricate carvings up close.",
        date: "1 week ago",
        likes: 18,
      },
      {
        id: "3",
        user: "Priya S.",
        avatar: "/placeholder.svg?height=40&width=40",
        text: "This made me emotional. Planning to visit in person now!",
        date: "2 weeks ago",
        likes: 42,
      },
    ],
  },
  "2": {
    name: "Eiffel Tower",
    location: "Paris",
    country: "France",
    region: "Europe",
    image: "/placeholder.svg?height=400&width=600",
    gallery: [
      "/placeholder.svg?height=200&width=300",
      "/placeholder.svg?height=200&width=300",
      "/placeholder.svg?height=200&width=300",
      "/placeholder.svg?height=200&width=300",
    ],
    rating: 4.8,
    views: "3.1M",
    duration: "12 min",
    description:
      "The Eiffel Tower is a wrought-iron lattice tower on the Champ de Mars in Paris, France. Named after the engineer Gustave Eiffel, whose company designed and built the tower.",
    history:
      "Built from 1887 to 1889 as the centerpiece of the 1889 World's Fair, it was initially criticized by some of France's leading artists and intellectuals but has become a global cultural icon.",
    facts: [
      "324 meters tall (with antennas)",
      "Weighs approximately 10,100 tons",
      "Repainted every 7 years",
      "Most-visited paid monument in the world",
      "Has 1,665 steps to the top",
    ],
    bestTime: "April to June, September to November",
    entryFee: "€26.80 (Adults to summit)",
    coordinates: { lat: 48.8584, lng: 2.2945 },
    relatedLandmarks: [
      { id: "5", name: "Colosseum", image: "/placeholder.svg?height=100&width=150", location: "Rome, Italy" },
      { id: "11", name: "Santorini", image: "/placeholder.svg?height=100&width=150", location: "Cyclades, Greece" },
    ],
    comments: [
      {
        id: "1",
        user: "Marie L.",
        avatar: "/placeholder.svg?height=40&width=40",
        text: "Magnifique! The night view from the top is incredible in VR.",
        date: "3 days ago",
        likes: 31,
      },
      {
        id: "2",
        user: "Tom B.",
        avatar: "/placeholder.svg?height=40&width=40",
        text: "Great way to preview before my actual visit!",
        date: "1 week ago",
        likes: 15,
      },
    ],
  },
}

// Default landmark for IDs not in the data
const defaultLandmark = {
  name: "Machu Picchu",
  location: "Cusco",
  country: "Peru",
  region: "Americas",
  image: "/machu-picchu-peru-mountains.jpg",
  gallery: [
    "/machu-picchu-peru-mountains.jpg",
    "/placeholder.svg?height=200&width=300",
    "/placeholder.svg?height=200&width=300",
    "/placeholder.svg?height=200&width=300",
  ],
  rating: 4.9,
  views: "1.8M",
  duration: "20 min",
  description:
    "Machu Picchu is a 15th-century Inca citadel situated on a mountain ridge 2,430 metres above sea level in the Eastern Cordillera of southern Peru.",
  history:
    "Built in the 15th century for the Inca emperor Pachacuti, it was abandoned a century later at the time of the Spanish conquest. It remained unknown to the outside world until American historian Hiram Bingham brought it to international attention in 1911.",
  facts: [
    "Built around 1450 AD",
    "Located at 2,430 meters elevation",
    "UNESCO World Heritage Site since 1983",
    "One of the New Seven Wonders of the World",
    "Contains over 150 buildings",
  ],
  bestTime: "April to October (dry season)",
  entryFee: "S/152 (Foreigners)",
  coordinates: { lat: -13.1631, lng: -72.545 },
  relatedLandmarks: [
    {
      id: "9",
      name: "Christ the Redeemer",
      image: "/placeholder.svg?height=100&width=150",
      location: "Rio de Janeiro, Brazil",
    },
    { id: "1", name: "Taj Mahal", image: "/taj-mahal-sunrise-india.jpg", location: "Agra, India" },
  ],
  comments: [
    {
      id: "1",
      user: "Carlos R.",
      avatar: "/placeholder.svg?height=40&width=40",
      text: "Incredible detail! You can see individual stones in the walls.",
      date: "5 days ago",
      likes: 28,
    },
  ],
}

export function VirtualTourDetail({ id }: { id: string }) {
  const landmark = landmarkData[id] || defaultLandmark
  const [isPlaying, setIsPlaying] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [activeTab, setActiveTab] = useState<"info" | "photos" | "comments">("info")
  const [showFullscreen, setShowFullscreen] = useState(false)
  const [newComment, setNewComment] = useState("")
  const [comments, setComments] = useState(landmark.comments)
  const [likedComments, setLikedComments] = useState<string[]>([])

  const handleAddComment = () => {
    if (!newComment.trim()) return
    const comment: Comment = {
      id: Date.now().toString(),
      user: "You",
      avatar: "/placeholder.svg?height=40&width=40",
      text: newComment,
      date: "Just now",
      likes: 0,
    }
    setComments([comment, ...comments])
    setNewComment("")
  }

  const handleLikeComment = (commentId: string) => {
    setLikedComments((prev) =>
      prev.includes(commentId) ? prev.filter((id) => id !== commentId) : [...prev, commentId],
    )
  }

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* 360° VR Viewer Header */}
      <div className="relative h-[280px] bg-black">
        <img
          src={landmark.image || "/placeholder.svg"}
          alt={landmark.name}
          className="h-full w-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

        {/* VR Overlay UI */}
        <div className="absolute inset-0 flex flex-col justify-between p-4">
          {/* Top Bar */}
          <div className="flex items-center justify-between">
            <Link href="/virtual-tours">
              <Button variant="ghost" size="icon" className="rounded-full bg-black/30 text-white hover:bg-black/50">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <Badge className="rounded-full bg-primary/90 text-white text-xs">
                <View className="mr-1 h-3 w-3" />
                360° VR
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-black/30 text-white hover:bg-black/50"
                onClick={() => setIsSaved(!isSaved)}
              >
                <Heart className={cn("h-5 w-5", isSaved && "fill-accent text-accent")} />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-black/30 text-white hover:bg-black/50">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>
          </div>

          {/* Center Play Button */}
          <div className="flex items-center justify-center">
            <button
              className="flex h-20 w-20 items-center justify-center rounded-full bg-white/20 backdrop-blur-md transition-transform hover:scale-110 active:scale-95"
              onClick={() => setIsPlaying(!isPlaying)}
            >
              {isPlaying ? (
                <Pause className="h-10 w-10 text-white fill-white" />
              ) : (
                <Play className="h-10 w-10 text-white fill-white ml-1" />
              )}
            </button>
          </div>

          {/* Bottom Controls */}
          <div className="flex items-end justify-between">
            <div>
              <h1 className="font-serif text-2xl font-bold text-white mb-1">{landmark.name}</h1>
              <p className="text-sm text-white/80 flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                {landmark.location}, {landmark.country}
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full bg-black/30 text-white hover:bg-black/50"
                onClick={() => setShowFullscreen(!showFullscreen)}
              >
                <Maximize2 className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-black/30 text-white hover:bg-black/50">
                <RotateCcw className="h-5 w-5" />
              </Button>
              <Button variant="ghost" size="icon" className="rounded-full bg-black/30 text-white hover:bg-black/50">
                <Compass className="h-5 w-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* VR Mode Indicator */}
        {isPlaying && (
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-white">
            <div className="animate-pulse">
              <Compass className="h-12 w-12 mx-auto mb-2 animate-spin-slow" />
              <p className="text-sm font-medium">Drag to explore 360°</p>
              <p className="text-xs text-white/70">Use VR headset for immersive experience</p>
            </div>
          </div>
        )}
      </div>

      {/* Stats Bar */}
      <div className="flex items-center justify-around border-b border-border bg-card py-3">
        <div className="text-center">
          <div className="flex items-center justify-center gap-1 text-secondary">
            <Star className="h-4 w-4 fill-secondary" />
            <span className="font-semibold text-foreground">{landmark.rating}</span>
          </div>
          <p className="text-xs text-muted-foreground">Rating</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <Eye className="h-4 w-4 text-primary" />
            <span className="font-semibold text-foreground">{landmark.views}</span>
          </div>
          <p className="text-xs text-muted-foreground">Views</p>
        </div>
        <div className="text-center">
          <div className="flex items-center justify-center gap-1">
            <Clock className="h-4 w-4 text-orange" />
            <span className="font-semibold text-foreground">{landmark.duration}</span>
          </div>
          <p className="text-xs text-muted-foreground">Duration</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border bg-card">
        {[
          { id: "info", label: "Info", icon: Info },
          { id: "photos", label: "Photos", icon: Camera },
          { id: "comments", label: "Comments", icon: MessageCircle },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as "info" | "photos" | "comments")}
            className={cn(
              "flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-all border-b-2",
              activeTab === tab.id
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <tab.icon className="h-4 w-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 p-4">
        {activeTab === "info" && (
          <div className="flex flex-col gap-4">
            {/* Description */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h3 className="font-serif font-semibold text-foreground mb-2">About</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{landmark.description}</p>
              </CardContent>
            </Card>

            {/* Quick Info */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="border-2 border-border">
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground">Best Time to Visit</p>
                  <p className="font-medium text-foreground text-sm">{landmark.bestTime}</p>
                </CardContent>
              </Card>
              <Card className="border-2 border-border">
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground">Entry Fee</p>
                  <p className="font-medium text-foreground text-sm">{landmark.entryFee}</p>
                </CardContent>
              </Card>
            </div>

            {/* History */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h3 className="font-serif font-semibold text-foreground mb-2">History</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{landmark.history}</p>
              </CardContent>
            </Card>

            {/* Facts */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h3 className="font-serif font-semibold text-foreground mb-3">Interesting Facts</h3>
                <ul className="flex flex-col gap-2">
                  {landmark.facts.map((fact, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm">
                      <span className="flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-xs font-semibold">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{fact}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Map Section */}
            <Card className="border-2 border-border overflow-hidden">
              <div className="h-[150px] bg-muted relative">
                <img
                  src={`/placeholder.svg?height=150&width=400&query=map ${landmark.location} ${landmark.country}`}
                  alt="Map"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button className="rounded-full bg-primary shadow-lg">
                    <MapPin className="mr-2 h-4 w-4" />
                    View on Map
                  </Button>
                </div>
              </div>
              <CardContent className="p-3">
                <p className="text-xs text-muted-foreground">
                  Coordinates: {landmark.coordinates.lat}, {landmark.coordinates.lng}
                </p>
              </CardContent>
            </Card>

            {/* Related Landmarks */}
            <div>
              <h3 className="font-serif font-semibold text-foreground mb-3">Related Landmarks</h3>
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
                {landmark.relatedLandmarks.map((related) => (
                  <Link key={related.id} href={`/virtual-tours/${related.id}`} className="flex-shrink-0">
                    <Card className="w-[140px] border-2 border-border hover:border-primary transition-all">
                      <div className="h-[80px]">
                        <img
                          src={related.image || "/placeholder.svg"}
                          alt={related.name}
                          className="h-full w-full object-cover rounded-t-lg"
                        />
                      </div>
                      <CardContent className="p-2">
                        <h4 className="font-medium text-foreground text-xs truncate">{related.name}</h4>
                        <p className="text-[10px] text-muted-foreground truncate">{related.location}</p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "photos" && (
          <div className="grid grid-cols-2 gap-3">
            {landmark.gallery.map((image, index) => (
              <Card key={index} className="overflow-hidden border-2 border-border hover:border-primary transition-all">
                <div className="relative h-[120px]">
                  <img
                    src={image || "/placeholder.svg"}
                    alt={`${landmark.name} ${index + 1}`}
                    className="h-full w-full object-cover"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute bottom-2 right-2 h-8 w-8 rounded-full bg-black/30 text-white hover:bg-black/50"
                  >
                    <Maximize2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "comments" && (
          <div className="flex flex-col gap-4">
            {/* Add Comment */}
            <Card className="border-2 border-border">
              <CardContent className="p-3">
                <div className="flex items-center gap-2">
                  <Input
                    placeholder="Share your experience..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 h-10 rounded-full border-2 text-foreground"
                  />
                  <Button
                    size="icon"
                    className="h-10 w-10 rounded-full bg-primary"
                    onClick={handleAddComment}
                    disabled={!newComment.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Comments List */}
            {comments.map((comment) => (
              <Card key={comment.id} className="border-2 border-border">
                <CardContent className="p-3">
                  <div className="flex items-start gap-3">
                    <img
                      src={comment.avatar || "/placeholder.svg"}
                      alt={comment.user}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-foreground text-sm">{comment.user}</h4>
                        <span className="text-xs text-muted-foreground">{comment.date}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{comment.text}</p>
                      <button
                        className={cn(
                          "flex items-center gap-1 text-xs transition-colors",
                          likedComments.includes(comment.id)
                            ? "text-primary"
                            : "text-muted-foreground hover:text-primary",
                        )}
                        onClick={() => handleLikeComment(comment.id)}
                      >
                        <ThumbsUp className={cn("h-3 w-3", likedComments.includes(comment.id) && "fill-current")} />
                        {comment.likes + (likedComments.includes(comment.id) ? 1 : 0)}
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Bottom CTA */}
      <div className="sticky bottom-20 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <Button className="w-full h-12 rounded-2xl bg-primary text-white font-semibold shadow-lg">
          <Play className="mr-2 h-5 w-5 fill-white" />
          Start VR Experience
        </Button>
      </div>
    </div>
  )
}
