"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Send,
  Shield,
  Utensils,
  PartyPopper,
  HelpCircle,
  Clock,
  ThumbsUp,
  MapPin,
  ChevronDown,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const tags = [
  { icon: Shield, label: "Safety", color: "bg-primary" },
  { icon: Utensils, label: "Food", color: "bg-orange" },
  { icon: PartyPopper, label: "Events", color: "bg-secondary" },
  { icon: HelpCircle, label: "Culture", color: "bg-earth-brown" },
]

const locations = ["All Locations", "India", "Japan", "Morocco", "Spain", "Peru", "Thailand"]

interface Answer {
  id: string
  author: string
  avatar: string
  content: string
  isLocal: boolean
  timestamp: Date
  likes: number
  isLiked: boolean
}

interface Question {
  id: string
  question: string
  tag: string
  location: string
  answers: Answer[]
  timestamp: Date
  views: number
}

const sampleQuestions: Question[] = [
  {
    id: "1",
    question: "What's the best time to visit the Taj Mahal to avoid crowds?",
    tag: "Culture",
    location: "India",
    timestamp: new Date(Date.now() - 3600000),
    views: 234,
    answers: [
      {
        id: "a1",
        author: "Priya Sharma",
        avatar: "/serene-indian-woman.png",
        content:
          "Go early morning right at sunrise! The gates open at 6 AM and the light is absolutely magical. Plus, you'll beat most tour groups. Fridays are closed, so avoid planning for that day. Pro tip: Enter from the East Gate - it's usually less crowded!",
        isLocal: true,
        timestamp: new Date(Date.now() - 1800000),
        likes: 45,
        isLiked: false,
      },
      {
        id: "a2",
        author: "Rajesh Kumar",
        avatar: "/indian-man.png",
        content:
          "I've been there dozens of times! Sunset is also beautiful but more crowded. If you go at sunrise, bring a light jacket as it can be chilly. Also, the moonlight viewing nights are magical if you can get tickets!",
        isLocal: true,
        timestamp: new Date(Date.now() - 900000),
        likes: 28,
        isLiked: true,
      },
    ],
  },
  {
    id: "2",
    question: "Any recommendations for authentic street food in Old Delhi?",
    tag: "Food",
    location: "India",
    timestamp: new Date(Date.now() - 7200000),
    views: 567,
    answers: [
      {
        id: "a3",
        author: "Rahul Verma",
        avatar: "/indian-chef.jpg",
        content:
          "Head to Paranthe Wali Gali for the best parathas! Also, try the jalebi at Old Famous Jalebi Wala near Jama Masjid. For chaat, Natraj is legendary. Start around 5 PM when everything is freshest! Don't miss the kulfi at Kuremal's in Chawri Bazaar.",
        isLocal: true,
        timestamp: new Date(Date.now() - 3600000),
        likes: 89,
        isLiked: false,
      },
    ],
  },
  {
    id: "3",
    question: "Is it safe to walk around Marrakech medina at night?",
    tag: "Safety",
    location: "Morocco",
    timestamp: new Date(Date.now() - 10800000),
    views: 342,
    answers: [
      {
        id: "a4",
        author: "Hassan El Mansouri",
        avatar: "/moroccan-man.jpg",
        content:
          "The main areas like Jemaa el-Fna are quite safe even at night with lots of people around. However, I'd recommend sticking to well-lit main paths and avoiding deserted alleys after 10 PM. Download offline maps as GPS can be tricky in the medina!",
        isLocal: true,
        timestamp: new Date(Date.now() - 7200000),
        likes: 67,
        isLiked: false,
      },
    ],
  },
]

export function AskLocal() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null)
  const [selectedLocation, setSelectedLocation] = useState("All Locations")
  const [question, setQuestion] = useState("")
  const [questions, setQuestions] = useState<Question[]>(sampleQuestions)
  const [showLocationFilter, setShowLocationFilter] = useState(false)
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null)
  const [replyText, setReplyText] = useState<Record<string, string>>({})

  const handleSubmit = () => {
    if (!question.trim()) return

    const newQuestion: Question = {
      id: Date.now().toString(),
      question: question,
      tag: selectedTag || "Culture",
      location: selectedLocation === "All Locations" ? "General" : selectedLocation,
      answers: [],
      timestamp: new Date(),
      views: 0,
    }

    setQuestions([newQuestion, ...questions])
    setQuestion("")
    setSelectedTag(null)
  }

  const handleLike = (questionId: string, answerId: string) => {
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          return {
            ...q,
            answers: q.answers.map((a) => {
              if (a.id === answerId) {
                return {
                  ...a,
                  likes: a.isLiked ? a.likes - 1 : a.likes + 1,
                  isLiked: !a.isLiked,
                }
              }
              return a
            }),
          }
        }
        return q
      }),
    )
  }

  const handleReply = (questionId: string) => {
    const text = replyText[questionId]
    if (!text?.trim()) return

    const newAnswer: Answer = {
      id: Date.now().toString(),
      author: "You",
      avatar: "/lone-traveler-mountain-path.png",
      content: text,
      isLocal: false,
      timestamp: new Date(),
      likes: 0,
      isLiked: false,
    }

    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id === questionId) {
          return { ...q, answers: [...q.answers, newAnswer] }
        }
        return q
      }),
    )

    setReplyText((prev) => ({ ...prev, [questionId]: "" }))
  }

  const filteredQuestions = questions.filter((q) => {
    const matchesTag = !selectedTag || q.tag === selectedTag
    const matchesLocation = selectedLocation === "All Locations" || q.location === selectedLocation
    return matchesTag && matchesLocation
  })

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div className="flex-1">
            <h1 className="font-serif text-lg font-semibold text-foreground">Ask a Local</h1>
            <p className="text-xs text-muted-foreground">Get insider tips from locals</p>
          </div>
          <div className="relative">
            <Button
              variant="outline"
              size="sm"
              className="rounded-full border-2 gap-1 bg-transparent"
              onClick={() => setShowLocationFilter(!showLocationFilter)}
            >
              <MapPin className="h-3 w-3" />
              {selectedLocation === "All Locations" ? "Location" : selectedLocation}
              <ChevronDown className="h-3 w-3" />
            </Button>
            {showLocationFilter && (
              <Card className="absolute right-0 top-10 w-40 z-50 shadow-lg border-2">
                <CardContent className="p-1">
                  {locations.map((loc) => (
                    <button
                      key={loc}
                      className={cn(
                        "w-full text-left px-3 py-2 text-sm rounded-lg hover:bg-muted transition-colors",
                        selectedLocation === loc && "bg-primary/10 text-primary font-medium",
                      )}
                      onClick={() => {
                        setSelectedLocation(loc)
                        setShowLocationFilter(false)
                      }}
                    >
                      {loc}
                    </button>
                  ))}
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </header>

      {/* Ask Question */}
      <div className="border-b border-border bg-card p-4">
        <div className="mb-3 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Button
              key={tag.label}
              variant={selectedTag === tag.label ? "default" : "outline"}
              size="sm"
              className={cn(
                "rounded-full",
                selectedTag === tag.label ? "bg-primary text-primary-foreground" : "border-2 border-border",
              )}
              onClick={() => setSelectedTag(selectedTag === tag.label ? null : tag.label)}
            >
              <tag.icon className="mr-1.5 h-3.5 w-3.5" />
              {tag.label}
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          <Input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Ask locals anything..."
            className="h-11 flex-1 rounded-xl border-2 border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary"
            onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
          />
          <Button onClick={handleSubmit} disabled={!question.trim()} className="h-11 rounded-xl bg-primary px-4">
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Questions List */}
      <div className="flex-1 p-4">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm text-muted-foreground">{filteredQuestions.length} questions</p>
        </div>
        <div className="flex flex-col gap-4">
          {filteredQuestions.map((q) => (
            <Card key={q.id} className="border-2 border-border overflow-hidden">
              <CardContent className="p-4">
                <div className="mb-2 flex items-start justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="rounded-full bg-teal-light text-foreground">
                      {q.tag}
                    </Badge>
                    <Badge variant="outline" className="rounded-full text-[10px]">
                      <MapPin className="mr-0.5 h-2.5 w-2.5" />
                      {q.location}
                    </Badge>
                  </div>
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="h-3 w-3" />
                    {formatTime(q.timestamp)}
                  </span>
                </div>
                <p className="mb-3 font-medium text-foreground">{q.question}</p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                  <span>{q.views} views</span>
                  <span>{q.answers.length} answers</span>
                </div>

                {q.answers.length > 0 && (
                  <div className="border-t border-border pt-3">
                    {q.answers.slice(0, expandedQuestion === q.id ? undefined : 1).map((answer) => (
                      <div key={answer.id} className="flex gap-3 mb-3 last:mb-0">
                        <img
                          src={answer.avatar || "/placeholder.svg"}
                          alt={answer.author}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-foreground">{answer.author}</span>
                            {answer.isLocal && (
                              <Badge className="rounded-full bg-primary/10 px-2 py-0 text-[10px] text-primary">
                                Local Guide
                              </Badge>
                            )}
                            <span className="text-[10px] text-muted-foreground">{formatTime(answer.timestamp)}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{answer.content}</p>
                          <div className="flex items-center gap-3 mt-2">
                            <Button
                              variant="ghost"
                              size="sm"
                              className={cn("h-7 rounded-full text-xs", answer.isLiked && "text-primary")}
                              onClick={() => handleLike(q.id, answer.id)}
                            >
                              <ThumbsUp className={cn("mr-1 h-3 w-3", answer.isLiked && "fill-current")} />
                              {answer.likes}
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    {q.answers.length > 1 && (
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full text-primary text-xs h-8"
                        onClick={() => setExpandedQuestion(expandedQuestion === q.id ? null : q.id)}
                      >
                        {expandedQuestion === q.id ? "Show less" : `View ${q.answers.length - 1} more answers`}
                      </Button>
                    )}

                    <div className="flex gap-2 mt-3 pt-3 border-t border-border">
                      <Input
                        value={replyText[q.id] || ""}
                        onChange={(e) => setReplyText((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Add your answer..."
                        className="h-9 text-sm rounded-xl border-2"
                        onKeyDown={(e) => e.key === "Enter" && handleReply(q.id)}
                      />
                      <Button
                        size="sm"
                        className="h-9 rounded-xl"
                        onClick={() => handleReply(q.id)}
                        disabled={!replyText[q.id]?.trim()}
                      >
                        Reply
                      </Button>
                    </div>
                  </div>
                )}

                {q.answers.length === 0 && (
                  <div className="border-t border-border pt-3">
                    <p className="text-sm text-muted-foreground italic mb-3">Waiting for local responses...</p>
                    <div className="flex gap-2">
                      <Input
                        value={replyText[q.id] || ""}
                        onChange={(e) => setReplyText((prev) => ({ ...prev, [q.id]: e.target.value }))}
                        placeholder="Be the first to answer..."
                        className="h-9 text-sm rounded-xl border-2"
                        onKeyDown={(e) => e.key === "Enter" && handleReply(q.id)}
                      />
                      <Button
                        size="sm"
                        className="h-9 rounded-xl"
                        onClick={() => handleReply(q.id)}
                        disabled={!replyText[q.id]?.trim()}
                      >
                        Answer
                      </Button>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}

function formatTime(date: Date): string {
  const diff = Date.now() - date.getTime()
  const minutes = Math.floor(diff / 60000)
  const hours = Math.floor(diff / 3600000)

  if (minutes < 60) return `${minutes}m ago`
  if (hours < 24) return `${hours}h ago`
  return date.toLocaleDateString()
}
