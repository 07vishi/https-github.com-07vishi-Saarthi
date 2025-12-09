"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Plus,
  Calendar,
  MapPin,
  Clock,
  GripVertical,
  Trash2,
  Download,
  Share2,
  X,
  Check,
  ArrowLeft,
  Edit2,
  Copy,
  Navigation,
  DollarSign,
  Wallet,
  Package,
  ChevronRight,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

interface Activity {
  id: string
  title: string
  time: string
  duration: string
  type: "landmark" | "food" | "activity" | "transport" | "accommodation"
  location: string
  notes?: string
  cost?: string
}

interface Day {
  id: string
  date: string
  activities: Activity[]
}

const sampleTrips = [
  {
    id: "jaipur",
    name: "Jaipur Adventure",
    dates: "Dec 15-17, 2024",
    image: "/jaipur-pink-city-palace-india.jpg",
    days: 3,
  },
  {
    id: "kyoto",
    name: "Kyoto Discovery",
    dates: "Mar 10-15, 2025",
    image: "/kyoto-temple-cherry-blossom-japan.jpg",
    days: 5,
  },
]

const sampleTrip: Day[] = [
  {
    id: "day1",
    date: "Day 1 - Dec 15",
    activities: [
      {
        id: "a1",
        title: "Arrive at Jaipur Airport",
        time: "10:00 AM",
        duration: "1h",
        type: "transport",
        location: "Jaipur Airport",
        cost: "Free",
      },
      {
        id: "a2",
        title: "Check-in at Rambagh Palace",
        time: "11:30 AM",
        duration: "30m",
        type: "accommodation",
        location: "Rambagh Palace",
        notes: "Heritage hotel - confirm booking",
        cost: "$150",
      },
      {
        id: "a3",
        title: "Lunch at LMB",
        time: "1:00 PM",
        duration: "1.5h",
        type: "food",
        location: "Johari Bazaar",
        notes: "Try the Dal Baati Churma",
        cost: "$15",
      },
      {
        id: "a4",
        title: "Hawa Mahal Visit",
        time: "3:00 PM",
        duration: "2h",
        type: "landmark",
        location: "Hawa Mahal Road",
        notes: "Best photos from outside",
        cost: "$5",
      },
      {
        id: "a5",
        title: "Dinner at 1135 AD",
        time: "7:30 PM",
        duration: "2h",
        type: "food",
        location: "Amber Fort Road",
        notes: "Rooftop dining",
        cost: "$40",
      },
    ],
  },
  {
    id: "day2",
    date: "Day 2 - Dec 16",
    activities: [
      {
        id: "b1",
        title: "Amber Fort Exploration",
        time: "9:00 AM",
        duration: "3h",
        type: "landmark",
        location: "Amber Fort",
        notes: "Arrive early to avoid crowds",
        cost: "$10",
      },
      {
        id: "b2",
        title: "Elephant Ride",
        time: "12:00 PM",
        duration: "1h",
        type: "activity",
        location: "Amber Fort",
        cost: "$20",
      },
      {
        id: "b3",
        title: "Lunch at Spice Court",
        time: "1:30 PM",
        duration: "1h",
        type: "food",
        location: "Civil Lines",
        cost: "$20",
      },
      {
        id: "b4",
        title: "City Palace Tour",
        time: "3:30 PM",
        duration: "2h",
        type: "landmark",
        location: "City Palace",
        cost: "$8",
      },
      {
        id: "b5",
        title: "Shopping at Johari Bazaar",
        time: "6:00 PM",
        duration: "2h",
        type: "activity",
        location: "Johari Bazaar",
        notes: "Bargain for jewelry",
        cost: "$50",
      },
    ],
  },
  {
    id: "day3",
    date: "Day 3 - Dec 17",
    activities: [
      {
        id: "c1",
        title: "Jantar Mantar",
        time: "9:00 AM",
        duration: "1.5h",
        type: "landmark",
        location: "Near City Palace",
        cost: "$4",
      },
      {
        id: "c2",
        title: "Nahargarh Fort",
        time: "11:00 AM",
        duration: "2h",
        type: "landmark",
        location: "Nahargarh",
        notes: "Great city views",
        cost: "$5",
      },
      {
        id: "c3",
        title: "Farewell Lunch",
        time: "2:00 PM",
        duration: "1.5h",
        type: "food",
        location: "Hotel Rambagh",
        cost: "$30",
      },
      {
        id: "c4",
        title: "Depart from Jaipur",
        time: "5:00 PM",
        duration: "1h",
        type: "transport",
        location: "Jaipur Airport",
        cost: "Free",
      },
    ],
  },
]

const typeColors = {
  landmark: "bg-primary text-primary-foreground",
  food: "bg-orange text-white",
  activity: "bg-secondary text-secondary-foreground",
  transport: "bg-earth-brown text-white",
  accommodation: "bg-purple-600 text-white",
}

const typeIcons = {
  landmark: "🏛️",
  food: "🍽️",
  activity: "🎯",
  transport: "✈️",
  accommodation: "🏨",
}

export function ItineraryBuilder() {
  const [days, setDays] = useState<Day[]>(sampleTrip)
  const [selectedDay, setSelectedDay] = useState<string>("day1")
  const [showAddActivity, setShowAddActivity] = useState(false)
  const [newActivity, setNewActivity] = useState({
    title: "",
    time: "",
    duration: "",
    type: "activity" as Activity["type"],
    location: "",
    notes: "",
    cost: "",
  })
  const [shared, setShared] = useState(false)
  const [tripName, setTripName] = useState("Jaipur Adventure")
  const [isEditingName, setIsEditingName] = useState(false)

  const handleDeleteActivity = (dayId: string, activityId: string) => {
    setDays((prev) =>
      prev.map((day) =>
        day.id === dayId ? { ...day, activities: day.activities.filter((a) => a.id !== activityId) } : day,
      ),
    )
  }

  const handleAddDay = () => {
    const newDayNumber = days.length + 1
    const newDay: Day = {
      id: `day${newDayNumber}`,
      date: `Day ${newDayNumber} - Dec ${14 + newDayNumber}`,
      activities: [],
    }
    setDays([...days, newDay])
    setSelectedDay(newDay.id)
  }

  const handleAddActivity = () => {
    if (!newActivity.title || !newActivity.time) return

    const activity: Activity = {
      id: `${selectedDay}-${Date.now()}`,
      ...newActivity,
    }

    setDays((prev) =>
      prev.map((day) => (day.id === selectedDay ? { ...day, activities: [...day.activities, activity] } : day)),
    )

    setNewActivity({ title: "", time: "", duration: "", type: "activity", location: "", notes: "", cost: "" })
    setShowAddActivity(false)
  }

  const handleDuplicateActivity = (dayId: string, activity: Activity) => {
    const duplicatedActivity: Activity = {
      ...activity,
      id: `${dayId}-${Date.now()}`,
    }
    setDays((prev) =>
      prev.map((day) => (day.id === dayId ? { ...day, activities: [...day.activities, duplicatedActivity] } : day)),
    )
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: tripName,
        text: `Check out my ${tripName} itinerary!`,
        url: window.location.href,
      })
    }
    setShared(true)
    setTimeout(() => setShared(false), 2000)
  }

  const handleDownload = () => {
    const itineraryText = days
      .map((day) => {
        const activities = day.activities
          .map(
            (a) =>
              `  ${a.time} - ${a.title}\n    📍 ${a.location}\n    ⏱️ ${a.duration}${a.cost ? `\n    💰 ${a.cost}` : ""}${a.notes ? `\n    📝 ${a.notes}` : ""}`,
          )
          .join("\n\n")
        return `${day.date}\n${"=".repeat(20)}\n${activities}`
      })
      .join("\n\n")

    const totalCost = days.reduce((sum, day) => {
      return (
        sum +
        day.activities.reduce((daySum, a) => {
          const cost = a.cost ? Number.parseFloat(a.cost.replace(/[^0-9.]/g, "")) : 0
          return daySum + cost
        }, 0)
      )
    }, 0)

    const blob = new Blob(
      [
        `${tripName}\n${"=".repeat(30)}\n\n${itineraryText}\n\n${"=".repeat(30)}\nEstimated Total: $${totalCost.toFixed(2)}`,
      ],
      { type: "text/plain" },
    )
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${tripName.toLowerCase().replace(/\s+/g, "-")}-itinerary.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  const currentDay = days.find((d) => d.id === selectedDay) || days[0]

  const totalCost = currentDay.activities.reduce((sum, a) => {
    const cost = a.cost ? Number.parseFloat(a.cost.replace(/[^0-9.]/g, "")) : 0
    return sum + cost
  }, 0)

  const tripTotalCost = days.reduce((sum, day) => {
    return (
      sum +
      day.activities.reduce((daySum, a) => {
        const cost = a.cost ? Number.parseFloat(a.cost.replace(/[^0-9.]/g, "")) : 0
        return daySum + cost
      }, 0)
    )
  }, 0)

  return (
    <div className="flex flex-col bg-background min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              {isEditingName ? (
                <Input
                  value={tripName}
                  onChange={(e) => setTripName(e.target.value)}
                  onBlur={() => setIsEditingName(false)}
                  onKeyDown={(e) => e.key === "Enter" && setIsEditingName(false)}
                  className="h-8 w-40 text-lg font-serif font-semibold"
                  autoFocus
                />
              ) : (
                <button
                  className="flex items-center gap-1 font-serif text-lg font-semibold text-foreground hover:text-primary transition-colors"
                  onClick={() => setIsEditingName(true)}
                >
                  {tripName}
                  <Edit2 className="h-3 w-3 opacity-50" />
                </button>
              )}
              <p className="text-xs text-muted-foreground">
                Dec 15 - {14 + days.length}, 2024 · {days.length} days
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              className={cn(
                "rounded-full border-2 bg-transparent transition-all",
                shared && "border-primary bg-primary/10",
              )}
              onClick={handleShare}
            >
              {shared ? <Check className="h-4 w-4 text-primary" /> : <Share2 className="h-4 w-4" />}
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full border-2 bg-transparent"
              onClick={handleDownload}
            >
              <Download className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <div className="flex gap-3 p-4 border-b border-border bg-card/50">
        <Link href="/trip-planner" className="flex-1">
          <Card className="border-2 border-border hover:border-primary transition-all">
            <CardContent className="p-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
                <Wallet className="h-5 w-5 text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground text-sm">Budget</p>
                <p className="text-xs text-muted-foreground">${tripTotalCost} total</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>
        <Link href="/trip-planner" className="flex-1">
          <Card className="border-2 border-border hover:border-secondary transition-all">
            <CardContent className="p-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20">
                <Package className="h-5 w-5 text-secondary" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground text-sm">Packing</p>
                <p className="text-xs text-muted-foreground">10 items</p>
              </div>
              <ChevronRight className="h-4 w-4 text-muted-foreground" />
            </CardContent>
          </Card>
        </Link>
      </div>

      {/* Day Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto border-b border-border bg-card p-4 scrollbar-hide">
        {days.map((day) => (
          <button
            key={day.id}
            onClick={() => setSelectedDay(day.id)}
            className={cn(
              "flex flex-shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all",
              selectedDay === day.id
                ? "bg-primary text-primary-foreground"
                : "border-2 border-border bg-card text-foreground hover:border-primary",
            )}
          >
            <Calendar className="h-4 w-4" />
            {day.date}
          </button>
        ))}
        <Button
          variant="outline"
          size="sm"
          className="flex-shrink-0 rounded-full border-2 border-dashed bg-transparent text-foreground hover:border-primary hover:bg-primary/5"
          onClick={handleAddDay}
        >
          <Plus className="mr-1 h-4 w-4" />
          Add Day
        </Button>
      </div>

      <div className="flex items-center justify-between px-4 py-2 bg-muted/30 border-b border-border">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span>{currentDay.activities.length} activities</span>
          <span className="flex items-center gap-1">
            <DollarSign className="h-3 w-3" />
            ~${totalCost.toFixed(0)} estimated
          </span>
        </div>
        <Button variant="ghost" size="sm" className="h-7 text-xs text-primary">
          <Navigation className="mr-1 h-3 w-3" />
          View on Map
        </Button>
      </div>

      {/* Timeline */}
      <div className="flex-1 p-4">
        <div className="relative">
          <div className="absolute left-[19px] top-0 bottom-0 w-0.5 bg-border" />

          <div className="flex flex-col gap-4">
            {currentDay.activities.map((activity) => (
              <div key={activity.id} className="relative flex gap-4 animate-fade-in group">
                <div
                  className={cn(
                    "relative z-10 flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-card border-2",
                    typeColors[activity.type].includes("primary") ? "border-primary" : "border-border",
                  )}
                >
                  <span className="text-base">{typeIcons[activity.type]}</span>
                </div>

                <Card className="flex-1 border-2 border-border transition-all hover:border-primary group-hover:shadow-md">
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1">
                        <div className="mb-1 flex items-center gap-2 flex-wrap">
                          <Badge className={cn("rounded-full text-[10px] capitalize", typeColors[activity.type])}>
                            {activity.type}
                          </Badge>
                          <span className="text-xs font-medium text-foreground">{activity.time}</span>
                          {activity.cost && (
                            <Badge variant="outline" className="rounded-full text-[10px]">
                              {activity.cost}
                            </Badge>
                          )}
                        </div>
                        <h3 className="font-medium text-foreground">{activity.title}</h3>
                        <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {activity.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {activity.duration}
                          </span>
                        </div>
                        {activity.notes && (
                          <p className="mt-2 text-xs text-muted-foreground bg-muted/50 p-2 rounded-lg">
                            📝 {activity.notes}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full text-muted-foreground"
                          onClick={() => handleDuplicateActivity(currentDay.id, activity)}
                        >
                          <Copy className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-muted-foreground">
                          <GripVertical className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 rounded-full text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                          onClick={() => handleDeleteActivity(currentDay.id, activity.id)}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}

            {currentDay.activities.length === 0 && (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted mb-4">
                  <Calendar className="h-8 w-8 text-muted-foreground" />
                </div>
                <h3 className="font-medium text-foreground mb-1">No activities yet</h3>
                <p className="text-sm text-muted-foreground mb-4">Add your first activity for this day</p>
              </div>
            )}

            <div className="relative flex gap-4">
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full border-2 border-dashed border-border bg-card">
                <Plus className="h-4 w-4 text-muted-foreground" />
              </div>
              <Button
                variant="outline"
                className="flex-1 h-auto rounded-xl border-2 border-dashed py-4 text-muted-foreground bg-transparent hover:border-primary hover:bg-primary/5 hover:text-foreground"
                onClick={() => setShowAddActivity(true)}
              >
                <Plus className="mr-2 h-4 w-4" />
                Add Activity
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Add Activity Modal */}
      {showAddActivity && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50"
          onClick={() => setShowAddActivity(false)}
        >
          <div
            className="w-full max-w-md rounded-t-3xl bg-card p-6 animate-slide-up max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-serif text-lg font-semibold text-foreground">Add Activity</h2>
              <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setShowAddActivity(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            <div className="flex flex-col gap-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Title *</label>
                <Input
                  placeholder="e.g., Visit Taj Mahal"
                  value={newActivity.title}
                  onChange={(e) => setNewActivity({ ...newActivity, title: e.target.value })}
                  className="h-12 rounded-xl border-2 bg-background text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">Time *</label>
                  <Input
                    placeholder="e.g., 9:00 AM"
                    value={newActivity.time}
                    onChange={(e) => setNewActivity({ ...newActivity, time: e.target.value })}
                    className="h-12 rounded-xl border-2 bg-background text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-sm font-medium text-foreground">Duration</label>
                  <Input
                    placeholder="e.g., 2h"
                    value={newActivity.duration}
                    onChange={(e) => setNewActivity({ ...newActivity, duration: e.target.value })}
                    className="h-12 rounded-xl border-2 bg-background text-foreground placeholder:text-muted-foreground"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Type</label>
                <div className="flex flex-wrap gap-2">
                  {(["landmark", "food", "activity", "transport", "accommodation"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => setNewActivity({ ...newActivity, type })}
                      className={cn(
                        "flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-all",
                        newActivity.type === type
                          ? typeColors[type]
                          : "border-2 border-border text-foreground hover:border-primary",
                      )}
                    >
                      <span>{typeIcons[type]}</span>
                      <span className="capitalize">{type}</span>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Location</label>
                <Input
                  placeholder="e.g., City Center"
                  value={newActivity.location}
                  onChange={(e) => setNewActivity({ ...newActivity, location: e.target.value })}
                  className="h-12 rounded-xl border-2 bg-background text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Estimated Cost</label>
                <Input
                  placeholder="e.g., $25"
                  value={newActivity.cost}
                  onChange={(e) => setNewActivity({ ...newActivity, cost: e.target.value })}
                  className="h-12 rounded-xl border-2 bg-background text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-foreground">Notes</label>
                <Input
                  placeholder="Any special notes..."
                  value={newActivity.notes}
                  onChange={(e) => setNewActivity({ ...newActivity, notes: e.target.value })}
                  className="h-12 rounded-xl border-2 bg-background text-foreground placeholder:text-muted-foreground"
                />
              </div>

              <Button
                className="h-12 rounded-xl bg-primary text-white font-semibold"
                onClick={handleAddActivity}
                disabled={!newActivity.title || !newActivity.time}
              >
                Add Activity
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
