"use client"

import { useState, useRef, useEffect } from "react"
import {
  ArrowLeft,
  Send,
  Plane,
  Book,
  Sparkles,
  MapPin,
  Calendar,
  Mic,
  MoreHorizontal,
  ThumbsUp,
  ThumbsDown,
  Copy,
  RefreshCw,
  Check,
} from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  suggestions?: string[]
}

const quickSuggestions = [
  { icon: Plane, label: "Plan a trip to Japan", color: "bg-primary" },
  { icon: MapPin, label: "Find landmarks in India", color: "bg-orange" },
  { icon: Calendar, label: "Create a 5-day itinerary", color: "bg-secondary" },
  { icon: Book, label: "Learn about Thai culture", color: "bg-earth-brown" },
]

const conversationStarters = [
  "What's the best time to visit Bali?",
  "Tell me about Japanese tea ceremony",
  "Suggest hidden gems in Morocco",
  "What should I know before visiting temples?",
]

const initialMessages: Message[] = [
  {
    id: "1",
    role: "assistant",
    content:
      "Namaste! I'm Saarthi, your personal cultural travel guide. I can help you:\n\n• Plan immersive trips to any destination\n• Discover local customs and etiquette\n• Find hidden cultural gems\n• Create detailed day-by-day itineraries\n• Learn essential travel phrases\n\nWhere would you like to explore today?",
    timestamp: new Date(),
    suggestions: conversationStarters,
  },
]

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(initialMessages)
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [likedMessages, setLikedMessages] = useState<string[]>([])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSend = async (messageText?: string) => {
    const textToSend = messageText || input
    if (!textToSend.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: textToSend,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsTyping(true)

    // Simulate AI response with typing delay
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: getAIResponse(textToSend),
        timestamp: new Date(),
        suggestions: getFollowUpSuggestions(textToSend),
      }
      setMessages((prev) => [...prev, aiResponse])
      setIsTyping(false)
    }, 1500)
  }

  const handleSuggestion = (suggestion: string) => {
    handleSend(suggestion)
  }

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleLike = (id: string) => {
    setLikedMessages((prev) => (prev.includes(id) ? prev.filter((m) => m !== id) : [...prev, id]))
  }

  const handleRegenerate = (messageIndex: number) => {
    const userMessageIndex = messageIndex - 1
    if (userMessageIndex >= 0 && messages[userMessageIndex].role === "user") {
      const userContent = messages[userMessageIndex].content
      setMessages((prev) => prev.slice(0, messageIndex))
      setIsTyping(true)

      setTimeout(() => {
        const aiResponse: Message = {
          id: Date.now().toString(),
          role: "assistant",
          content: getAIResponse(userContent),
          timestamp: new Date(),
          suggestions: getFollowUpSuggestions(userContent),
        }
        setMessages((prev) => [...prev, aiResponse])
        setIsTyping(false)
      }, 1500)
    }
  }

  return (
    <div className="flex h-[calc(100vh-80px)] flex-col bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 flex items-center gap-3 border-b border-border bg-card px-4 py-3">
        <Link href="/">
          <Button variant="ghost" size="icon" className="rounded-full">
            <ArrowLeft className="h-5 w-5" />
          </Button>
        </Link>
        <div className="flex items-center gap-3 flex-1">
          <div className="relative">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-teal-dark">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-primary border-2 border-card" />
          </div>
          <div>
            <h1 className="font-serif font-semibold text-foreground">Saarthi AI</h1>
            <p className="text-xs text-primary">Online - Ready to help</p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="rounded-full">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="flex flex-col gap-4">
          {messages.map((message, index) => (
            <div
              key={message.id}
              className={cn("flex animate-fade-in", message.role === "user" ? "justify-end" : "justify-start")}
            >
              <div className="flex flex-col gap-2 max-w-[85%]">
                <div
                  className={cn(
                    "rounded-2xl px-4 py-3",
                    message.role === "user"
                      ? "rounded-br-md bg-primary text-primary-foreground"
                      : "rounded-bl-md bg-card border-2 border-border text-foreground",
                  )}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.content}</p>
                </div>

                {/* Message actions for AI responses */}
                {message.role === "assistant" && (
                  <div className="flex items-center gap-1 px-1">
                    <Button
                      variant="ghost"
                      size="icon"
                      className={cn(
                        "h-7 w-7 rounded-full text-muted-foreground hover:text-foreground",
                        likedMessages.includes(message.id) && "text-primary",
                      )}
                      onClick={() => handleLike(message.id)}
                    >
                      <ThumbsUp className={cn("h-3.5 w-3.5", likedMessages.includes(message.id) && "fill-current")} />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-full text-muted-foreground hover:text-foreground"
                    >
                      <ThumbsDown className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-full text-muted-foreground hover:text-foreground"
                      onClick={() => handleCopy(message.id, message.content)}
                    >
                      {copiedId === message.id ? (
                        <Check className="h-3.5 w-3.5 text-primary" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </Button>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 rounded-full text-muted-foreground hover:text-foreground"
                      onClick={() => handleRegenerate(index)}
                    >
                      <RefreshCw className="h-3.5 w-3.5" />
                    </Button>
                    <span className="text-[10px] text-muted-foreground ml-auto">
                      {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                    </span>
                  </div>
                )}

                {/* Follow-up suggestions */}
                {message.role === "assistant" && message.suggestions && message.suggestions.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-1">
                    {message.suggestions.map((suggestion, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        size="sm"
                        className="rounded-full border-2 border-border bg-card hover:border-primary hover:bg-primary/5 text-xs h-8 text-foreground"
                        onClick={() => handleSuggestion(suggestion)}
                      >
                        {suggestion}
                      </Button>
                    ))}
                  </div>
                )}

                {message.role === "user" && (
                  <span className="text-[10px] text-muted-foreground text-right pr-1">
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                )}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="flex items-center gap-2 rounded-2xl rounded-bl-md bg-card border-2 border-border px-4 py-3">
                <div className="flex gap-1">
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-primary/60"
                    style={{ animationDelay: "0ms" }}
                  />
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-primary/60"
                    style={{ animationDelay: "150ms" }}
                  />
                  <div
                    className="h-2 w-2 animate-bounce rounded-full bg-primary/60"
                    style={{ animationDelay: "300ms" }}
                  />
                </div>
                <span className="text-xs text-muted-foreground">Saarthi is thinking...</span>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Quick Suggestions - Show when conversation is short */}
      {messages.length <= 2 && !isTyping && (
        <div className="border-t border-border bg-card/50 px-4 py-3">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Quick actions</p>
          <div className="grid grid-cols-2 gap-2">
            {quickSuggestions.map((suggestion) => (
              <Button
                key={suggestion.label}
                variant="outline"
                size="sm"
                className="h-auto rounded-xl border-2 border-border bg-card hover:border-primary hover:bg-primary/5 justify-start p-3"
                onClick={() => handleSuggestion(suggestion.label)}
              >
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-lg mr-2", suggestion.color)}>
                  <suggestion.icon className="h-4 w-4 text-white" />
                </div>
                <span className="text-xs text-left text-foreground">{suggestion.label}</span>
              </Button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-border bg-card p-4">
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className={cn("h-10 w-10 rounded-full", isListening && "bg-primary/10 text-primary")}
            onClick={() => setIsListening(!isListening)}
          >
            <Mic className="h-5 w-5" />
          </Button>
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Ask me anything about travel..."
            className="h-12 flex-1 rounded-2xl border-2 border-border bg-background px-4 text-foreground placeholder:text-muted-foreground focus:border-primary"
          />
          <Button
            onClick={() => handleSend()}
            disabled={!input.trim() || isTyping}
            size="icon"
            className="h-12 w-12 rounded-2xl bg-primary hover:bg-primary/90 disabled:opacity-50"
          >
            <Send className="h-5 w-5 text-white" />
          </Button>
        </div>
      </div>
    </div>
  )
}

function getAIResponse(input: string): string {
  const lowerInput = input.toLowerCase()

  if (lowerInput.includes("japan")) {
    return "Japan is a wonderful choice! Here's what I'd recommend:\n\nMust-See Destinations:\n• Tokyo - Modern metropolis meets tradition\n• Kyoto - Ancient temples & geisha districts\n• Osaka - Food paradise & vibrant nightlife\n• Nara - Sacred deer park & giant Buddha\n\nBest Times to Visit:\n• Spring (Mar-May) - Cherry blossoms (sakura)\n• Autumn (Sept-Nov) - Stunning fall foliage\n\nBudget Tips:\n• Get a JR Pass for unlimited train travel\n• Stay in traditional ryokans for cultural immersion\n• Eat at conveyor belt sushi for affordable meals\n\nWould you like me to create a detailed itinerary for your Japan trip?"
  }

  if (lowerInput.includes("india") || lowerInput.includes("landmark")) {
    return "India is rich with incredible landmarks! Here are some must-visit sites:\n\nIconic Landmarks:\n• Taj Mahal, Agra - Symbol of eternal love (UNESCO)\n• Amber Fort, Jaipur - Majestic hilltop palace\n• Hawa Mahal, Jaipur - Palace of Winds\n• Varanasi Ghats - Sacred riverside steps\n• Golden Temple, Amritsar - Sikh holy site\n\nCultural Experiences:\n• Rajasthan's colorful festivals\n• Kerala's serene backwaters\n• Goa's beaches & Portuguese heritage\n\nTravel Tips:\n• Dress modestly at religious sites\n• Bargain at local markets\n• Stay hydrated & use bottled water\n\nWhich region interests you most? I can provide detailed guides!"
  }

  if (lowerInput.includes("itinerary") || lowerInput.includes("5-day") || lowerInput.includes("schedule")) {
    return "I'd love to create a 5-day itinerary for you! To personalize it perfectly, please tell me:\n\nDestination:\nWhich country or city?\n\nInterests (pick a few):\n• Historical sites & museums\n• Food & culinary experiences\n• Nature & outdoor activities\n• Local markets & shopping\n• Nightlife & entertainment\n\nTravel Style:\n• Budget-friendly\n• Mid-range comfort\n• Luxury experience\n\nTraveling with:\n• Solo / Couple / Family / Friends\n\nOnce you share these details, I'll craft the perfect itinerary with timing, cultural tips, and hidden gems!"
  }

  if (lowerInput.includes("thai") || lowerInput.includes("thailand") || lowerInput.includes("culture")) {
    return "Thai culture is fascinating and welcoming! Here's what makes it special:\n\nCustoms & Etiquette:\n• The 'Wai' greeting - hands together, slight bow\n• Remove shoes before entering homes/temples\n• Respect for the monarchy is essential\n• Head is sacred, feet are lowest - never point with feet\n\nFood Culture:\n• Street food is a way of life\n• Balance of sweet, sour, salty, spicy\n• Sharing dishes is common practice\n• Try: Pad Thai, Som Tam, Mango Sticky Rice\n\nMust-Experience Festivals:\n• Songkran (Water Festival) - April\n• Loy Krathong (Lantern Festival) - November\n• Yi Peng (Sky Lanterns) - November\n\nWould you like to learn some essential Thai phrases for your trip?"
  }

  if (lowerInput.includes("bali") || lowerInput.includes("best time")) {
    return "Great question! Here's the best time to visit Bali:\n\nDry Season (Apr-Oct):\n• Best overall weather\n• Less humidity, rare rain\n• Perfect for beaches & temples\n• Peak season: July-August\n\nWet Season (Nov-Mar):\n• Afternoon showers (usually brief)\n• Lush green landscapes\n• Fewer tourists, lower prices\n• Great for surfing!\n\nPro Tips:\n• May-June - Sweet spot (dry, less crowded)\n• September - Beautiful weather, moderate crowds\n• Book temples & rice terraces early morning\n\nWant me to suggest a Bali itinerary based on your travel dates?"
  }

  return "That's a great question! I'm here to help you discover the world's cultures and plan amazing journeys.\n\nI can assist you with:\n\nDestination Guides\n• Detailed cultural insights\n• Best times to visit\n• Local customs & etiquette\n\nTrip Planning\n• Custom itineraries\n• Hidden gems & local favorites\n• Practical travel tips\n\nLanguage & Culture\n• Essential phrases\n• Cultural do's and don'ts\n• Festival & event guides\n\nTry asking me about specific destinations, creating itineraries, or learning about local customs. What would you like to explore?"
}

function getFollowUpSuggestions(input: string): string[] {
  const lowerInput = input.toLowerCase()

  if (lowerInput.includes("japan")) {
    return ["Create 7-day Japan itinerary", "Best cherry blossom spots", "Japanese dining etiquette"]
  }
  if (lowerInput.includes("india")) {
    return ["Plan Rajasthan trip", "Indian festival calendar", "Best street food cities"]
  }
  if (lowerInput.includes("thai") || lowerInput.includes("thailand")) {
    return ["Bangkok 3-day guide", "Thai cooking classes", "Island hopping routes"]
  }
  if (lowerInput.includes("bali")) {
    return ["Bali temple guide", "Best rice terraces", "Ubud vs Seminyak"]
  }
  return ["Suggest a destination", "Plan my next trip", "Cultural experiences near me"]
}
