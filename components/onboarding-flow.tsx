"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Compass, Sparkles, Users, ChevronRight, ChevronLeft, Heart, Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

const slides = [
  {
    icon: Compass,
    title: "Explore Cultures",
    description:
      "Discover traditions, festivals, and hidden gems from around the world. Every destination has a story waiting for you.",
    color: "from-primary to-teal-dark",
    iconBg: "bg-teal-light",
    features: ["250+ Landmarks", "120+ Festivals", "180+ Food Experiences"],
  },
  {
    icon: Sparkles,
    title: "AI Travel Assistant",
    description:
      "Plan your perfect trip with our intelligent guide. Get personalized recommendations and real-time cultural insights.",
    color: "from-secondary to-orange",
    iconBg: "bg-secondary/30",
    features: ["Smart Itineraries", "Cultural Tips", "Local Recommendations"],
  },
  {
    icon: Languages,
    title: "Learn Languages",
    description:
      "Master essential travel phrases with our interactive flashcards. Connect deeper with locals through their language.",
    color: "from-orange to-earth-brown",
    iconBg: "bg-orange/20",
    features: ["4+ Languages", "Audio Pronunciation", "Daily Streaks"],
  },
  {
    icon: Users,
    title: "Connect with Locals",
    description: "Get authentic insider tips and recommendations from people who call these places home.",
    color: "from-earth-brown to-primary",
    iconBg: "bg-earth-brown/20",
    features: ["Local Guides", "Real-time Q&A", "Trusted Reviews"],
  },
]

const interests = [
  { id: "landmarks", label: "Landmarks", icon: "🏛️" },
  { id: "food", label: "Food & Cuisine", icon: "🍜" },
  { id: "festivals", label: "Festivals", icon: "🎉" },
  { id: "nature", label: "Nature", icon: "🌿" },
  { id: "art", label: "Art & Museums", icon: "🎨" },
  { id: "adventure", label: "Adventure", icon: "🏔️" },
  { id: "music", label: "Music & Dance", icon: "🎵" },
  { id: "history", label: "History", icon: "📜" },
]

export function OnboardingFlow() {
  const router = useRouter()
  const [currentSlide, setCurrentSlide] = useState(0)
  const [selectedInterests, setSelectedInterests] = useState<string[]>([])
  const [showInterests, setShowInterests] = useState(false)

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1)
    } else {
      setShowInterests(true)
    }
  }

  const handlePrev = () => {
    if (showInterests) {
      setShowInterests(false)
    } else if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1)
    }
  }

  const handleSkip = () => {
    router.push("/")
  }

  const handleComplete = () => {
    router.push("/")
  }

  const toggleInterest = (id: string) => {
    setSelectedInterests((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const slide = slides[currentSlide]

  if (showInterests) {
    return (
      <div className="flex min-h-screen flex-col bg-background">
        {/* Back Button */}
        <div className="flex justify-between p-4">
          <Button variant="ghost" onClick={handlePrev} className="text-muted-foreground">
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Button>
          <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
            Skip
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col items-center px-6 pt-4">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary to-secondary mb-6">
            <Heart className="h-8 w-8 text-white" />
          </div>

          <h1 className="mb-2 text-center font-serif text-2xl font-bold text-foreground">What interests you?</h1>
          <p className="text-center text-sm text-muted-foreground mb-8">
            Select your interests to personalize your experience
          </p>

          <div className="grid grid-cols-2 gap-3 w-full max-w-sm">
            {interests.map((interest) => (
              <button
                key={interest.id}
                onClick={() => toggleInterest(interest.id)}
                className={cn(
                  "flex items-center gap-3 p-4 rounded-2xl border-2 transition-all",
                  selectedInterests.includes(interest.id)
                    ? "border-primary bg-primary/10"
                    : "border-border bg-card hover:border-primary/50",
                )}
              >
                <span className="text-2xl">{interest.icon}</span>
                <span className="font-medium text-foreground text-sm">{interest.label}</span>
              </button>
            ))}
          </div>

          <p className="text-xs text-muted-foreground mt-6">{selectedInterests.length} selected</p>
        </div>

        {/* Button */}
        <div className="p-6">
          <Button
            onClick={handleComplete}
            className="w-full h-14 rounded-2xl bg-primary text-lg font-semibold"
            disabled={selectedInterests.length === 0}
          >
            Get Started
            <ChevronRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Navigation */}
      <div className="flex justify-between p-4">
        {currentSlide > 0 ? (
          <Button variant="ghost" onClick={handlePrev} className="text-muted-foreground">
            <ChevronLeft className="mr-1 h-4 w-4" />
            Back
          </Button>
        ) : (
          <div />
        )}
        <Button variant="ghost" onClick={handleSkip} className="text-muted-foreground">
          Skip
        </Button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col items-center justify-center px-8">
        {/* Illustration */}
        <div
          className={cn("mb-8 flex h-48 w-48 items-center justify-center rounded-full bg-gradient-to-br", slide.color)}
        >
          <div className={cn("flex h-24 w-24 items-center justify-center rounded-full", slide.iconBg)}>
            <slide.icon className="h-12 w-12 text-primary" />
          </div>
        </div>

        {/* Text */}
        <h1 className="mb-4 text-center font-serif text-3xl font-bold text-foreground">{slide.title}</h1>
        <p className="text-center text-base leading-relaxed text-muted-foreground mb-6">{slide.description}</p>

        <div className="flex flex-wrap justify-center gap-2">
          {slide.features.map((feature) => (
            <span key={feature} className="px-3 py-1 rounded-full bg-muted text-sm text-muted-foreground">
              {feature}
            </span>
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="p-6">
        {/* Dots */}
        <div className="mb-6 flex justify-center gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={cn(
                "h-2 rounded-full transition-all",
                currentSlide === index ? "w-8 bg-primary" : "w-2 bg-border",
              )}
            />
          ))}
        </div>

        {/* Button */}
        <Button onClick={handleNext} className="w-full h-14 rounded-2xl bg-primary text-lg font-semibold">
          {currentSlide === slides.length - 1 ? "Choose Interests" : "Continue"}
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
