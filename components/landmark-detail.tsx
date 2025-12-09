"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Heart,
  Share2,
  MapPin,
  Clock,
  Info,
  Plus,
  ChevronDown,
  ChevronUp,
  Star,
  Calendar,
  Camera,
  Ticket,
  AlertTriangle,
  CheckCircle2,
  Users,
  Bookmark,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const landmarks: Record<
  string,
  {
    title: string
    location: string
    image: string
    gallery: string[]
    description: string
    history: string
    culturalNotes: string[]
    bestTime: string
    duration: string
    tips: string[]
    rating: number
    reviews: number
    entryFee: string
    openingHours: string
    mustSee: string[]
    nearbyAttractions: { name: string; distance: string }[]
    dosDonts: { dos: string[]; donts: string[] }
  }
> = {
  "1": {
    title: "Taj Mahal",
    location: "Agra, Uttar Pradesh, India",
    image: "/taj-mahal-sunrise-india.jpg",
    gallery: ["/taj-mahal-sunrise-india.jpg", "/jaipur-pink-city-palace-india.jpg"],
    description:
      "The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra. It was commissioned in 1632 by the Mughal emperor Shah Jahan to house the tomb of his favorite wife, Mumtaz Mahal.",
    history:
      "Construction began in 1632 and was completed in 1653. It took over 20,000 artisans from across Asia to build this masterpiece. The Taj Mahal is considered the finest example of Mughal architecture.",
    culturalNotes: [
      "Remove shoes before entering the main mausoleum",
      "Photography is allowed in gardens but not inside the tomb",
      "Fridays are reserved for prayers - closed to tourists",
      "The white marble changes color throughout the day",
    ],
    bestTime: "October to March",
    duration: "2-3 hours",
    entryFee: "INR 50 (Indians) / INR 1,100 (Foreigners)",
    openingHours: "6:00 AM - 6:30 PM (Closed Fridays)",
    tips: [
      "Arrive at sunrise for best photos",
      "Book tickets online to skip queues",
      "Hire an official guide for insights",
      "Visit Mehtab Bagh for sunset views",
    ],
    rating: 4.9,
    reviews: 125000,
    mustSee: ["Main Dome", "Reflecting Pool", "Mosque", "Garden", "Main Gateway"],
    nearbyAttractions: [
      { name: "Agra Fort", distance: "2.5 km" },
      { name: "Mehtab Bagh", distance: "1 km" },
      { name: "Itimad-ud-Daulah", distance: "6 km" },
    ],
    dosDonts: {
      dos: ["Dress modestly", "Stay hydrated", "Use official guides", "Respect the monument"],
      donts: ["Don't use flash photography", "Don't touch marble", "Don't bring food", "Don't use drones"],
    },
  },
  "2": {
    title: "Holi Festival",
    location: "Across India",
    image: "/holi-festival-colors-celebration.jpg",
    gallery: ["/holi-festival-colors-celebration.jpg"],
    description:
      "Holi is the Hindu festival of colors celebrating the arrival of spring, the end of winter, and the victory of good over evil. It's one of the most vibrant and joyous festivals in the world.",
    history:
      "Holi has ancient origins and is mentioned in early religious texts. The festival celebrates the divine love of Radha and Krishna, and commemorates the legend of Prahlad and Holika. It marks the beginning of spring and the harvest season.",
    culturalNotes: [
      "Wear old white clothes that can be stained",
      "Apply oil on skin before playing to protect from colors",
      "It's customary to forgive past grievances on this day",
      "Bhang (cannabis drink) is traditionally consumed in some regions",
    ],
    bestTime: "March (full moon day)",
    duration: "1-2 days",
    entryFee: "Free (public celebrations)",
    openingHours: "All day celebration",
    tips: [
      "Use organic colors to protect skin",
      "Keep valuables and electronics safely stored",
      "Stay with known groups for safety",
      "Try traditional Holi sweets like gujiya",
    ],
    rating: 4.8,
    reviews: 89000,
    mustSee: ["Mathura Celebrations", "Barsana Lathmar Holi", "Holika Dahan", "Color Play", "Traditional Music"],
    nearbyAttractions: [
      { name: "Banke Bihari Temple", distance: "Vrindavan" },
      { name: "Krishna Janmabhoomi", distance: "Mathura" },
      { name: "Govardhan Hill", distance: "22 km" },
    ],
    dosDonts: {
      dos: ["Join local celebrations", "Try traditional sweets", "Respect boundaries", "Stay hydrated"],
      donts: [
        "Don't force colors on unwilling people",
        "Don't use chemical colors",
        "Don't drink excessively",
        "Don't litter",
      ],
    },
  },
  "3": {
    title: "Sushi Making Class",
    location: "Tokyo, Japan",
    image: "/authentic-sushi-making-japan.jpg",
    gallery: ["/authentic-sushi-making-japan.jpg"],
    description:
      "Learn the ancient art of sushi making from master chefs in Tokyo. This hands-on experience teaches traditional techniques passed down through generations.",
    history:
      "Sushi originated in Southeast Asia as a method of preserving fish in fermented rice. It evolved in Japan over centuries, with the modern nigiri style developing in Edo-period Tokyo in the early 19th century.",
    culturalNotes: [
      "Sushi chefs train for years to master the craft",
      "Rice preparation is considered the most important skill",
      "Traditional sushi should be eaten with fingers, not chopsticks",
      "Wasabi should be placed between fish and rice, not mixed with soy sauce",
    ],
    bestTime: "Year-round",
    duration: "3 hours",
    entryFee: "¥8,000 - ¥15,000 per person",
    openingHours: "Classes typically 10 AM or 2 PM",
    tips: [
      "Book classes at Tsukiji Outer Market area",
      "Wear comfortable clothes",
      "Ask about fish sourcing",
      "Take home your creations to enjoy",
    ],
    rating: 4.7,
    reviews: 3400,
    mustSee: ["Fish Selection", "Rice Preparation", "Knife Skills Demo", "Nigiri Making", "Roll Techniques"],
    nearbyAttractions: [
      { name: "Tsukiji Outer Market", distance: "0.5 km" },
      { name: "Ginza District", distance: "1 km" },
      { name: "Senso-ji Temple", distance: "3 km" },
    ],
    dosDonts: {
      dos: ["Ask questions", "Practice techniques", "Respect the chef", "Try everything"],
      donts: ["Don't waste food", "Don't be late", "Don't skip steps", "Don't use phone during class"],
    },
  },
  "4": {
    title: "Flamenco Dance Show",
    location: "Seville, Spain",
    image: "/flamenco-dance-spain-performance.jpg",
    gallery: ["/flamenco-dance-spain-performance.jpg"],
    description:
      "Experience the passionate art of Flamenco in its birthplace. This UNESCO-recognized art form combines singing (cante), guitar (toque), dance (baile), and handclaps (palmas).",
    history:
      "Flamenco developed in Andalusia among the Gitano (Roma) communities, influenced by Moorish, Jewish, and Andalusian cultures. It was declared a UNESCO Intangible Cultural Heritage in 2010.",
    culturalNotes: [
      "Flamenco expresses deep emotions - joy, sorrow, passion",
      "The 'duende' is the soulful emotional quality performers strive for",
      "Audience participation (olé!, palmas) is encouraged",
      "Traditional shows are held in intimate 'tablaos'",
    ],
    bestTime: "Year-round, evening shows",
    duration: "1.5-2 hours",
    entryFee: "€25-50 per person",
    openingHours: "Shows typically 8 PM and 10 PM",
    tips: [
      "Book authentic tablao venues in Triana neighborhood",
      "Arrive early for good seats",
      "Shows often include drink or tapas",
      "Consider taking a flamenco lesson",
    ],
    rating: 4.8,
    reviews: 4200,
    mustSee: ["Tablao Performance", "Guitarist Solos", "Footwork Technique", "Emotional Cante", "Audience Interaction"],
    nearbyAttractions: [
      { name: "Alcázar of Seville", distance: "1 km" },
      { name: "Plaza de España", distance: "1.5 km" },
      { name: "Seville Cathedral", distance: "0.8 km" },
    ],
    dosDonts: {
      dos: ["Clap along", "Shout olé at appropriate moments", "Respect performers", "Stay for full show"],
      donts: ["Don't use flash photography", "Don't talk during performance", "Don't leave early", "Don't block views"],
    },
  },
  "5": {
    title: "Machu Picchu",
    location: "Cusco Region, Peru",
    image: "/machu-picchu-peru-mountains.jpg",
    gallery: ["/machu-picchu-peru-mountains.jpg"],
    description:
      "Machu Picchu is a 15th-century Inca citadel situated on a mountain ridge 2,430 metres above sea level. Most archaeologists believe it was constructed as an estate for the Inca emperor Pachacuti.",
    history:
      "Built in the 15th century and abandoned during the Spanish Conquest, it remained unknown to the outside world until 1911 when Hiram Bingham brought it to international attention. It's a UNESCO World Heritage Site.",
    culturalNotes: [
      "The site is sacred to indigenous Quechua people",
      "The Intihuatana stone was used for astronomical observations",
      "Terraces were used for agricultural experiments",
      "The site shows remarkable engineering without mortar",
    ],
    bestTime: "April to October (dry season)",
    duration: "4-5 hours",
    entryFee: "USD 152 (Adults) / USD 77 (Students)",
    openingHours: "6:00 AM - 5:30 PM",
    tips: [
      "Book tickets months in advance",
      "Acclimatize in Cusco first",
      "Bring layers - weather changes quickly",
      "Start early to avoid crowds",
    ],
    rating: 4.9,
    reviews: 98000,
    mustSee: ["Temple of the Sun", "Intihuatana", "Room of Three Windows", "Sacred Rock", "Agricultural Terraces"],
    nearbyAttractions: [
      { name: "Huayna Picchu", distance: "On site" },
      { name: "Sun Gate", distance: "1 km" },
      { name: "Inca Bridge", distance: "0.5 km" },
    ],
    dosDonts: {
      dos: ["Bring rain gear", "Wear sturdy shoes", "Stay on marked paths", "Carry your passport"],
      donts: [
        "Don't climb structures",
        "Don't bring large bags",
        "Don't feed wildlife",
        "Don't use walking sticks with metal tips",
      ],
    },
  },
  "6": {
    title: "Japanese Tea Ceremony",
    location: "Kyoto, Japan",
    image: "/japanese-tea-ceremony-kyoto.jpg",
    gallery: ["/japanese-tea-ceremony-kyoto.jpg"],
    description:
      "Experience Chado, the Way of Tea, a traditional Japanese ritual of preparing and serving matcha green tea. It embodies harmony, respect, purity, and tranquility.",
    history:
      "The tea ceremony was influenced by Zen Buddhism and perfected by tea masters like Sen no Rikyū in the 16th century. It represents the pinnacle of Japanese aesthetic principles and hospitality.",
    culturalNotes: [
      "Every movement in the ceremony has meaning",
      "The ceremony emphasizes mindfulness and being present",
      "Guests should admire the utensils and tea room",
      "Seasonal elements are incorporated into the experience",
    ],
    bestTime: "Year-round",
    duration: "1-1.5 hours",
    entryFee: "¥2,000 - ¥5,000 per person",
    openingHours: "Typically 10 AM - 5 PM",
    tips: [
      "Wear socks without holes",
      "Follow the host's instructions carefully",
      "Turn the tea bowl before drinking",
      "Express gratitude for the experience",
    ],
    rating: 4.6,
    reviews: 2100,
    mustSee: ["Tea Preparation", "Wagashi Sweets", "Tea Room Architecture", "Utensil Appreciation", "Garden Setting"],
    nearbyAttractions: [
      { name: "Kinkaku-ji Temple", distance: "2 km" },
      { name: "Ryoan-ji Zen Garden", distance: "1 km" },
      { name: "Nijo Castle", distance: "3 km" },
    ],
    dosDonts: {
      dos: ["Bow when entering", "Eat sweets before tea", "Admire utensils", "Express gratitude"],
      donts: ["Don't wear strong perfume", "Don't rush", "Don't step on tatami borders", "Don't point feet at others"],
    },
  },
  "7": {
    title: "Paella Cooking Class",
    location: "Valencia, Spain",
    image: "/spanish-paella-seafood.jpg",
    gallery: ["/spanish-paella-seafood.jpg"],
    description:
      "Learn to cook authentic Valencian paella, Spain's most iconic dish. Discover the secrets of the perfect socarrat and traditional cooking techniques.",
    history:
      "Paella originated in Valencia in the 19th century. Farmers would cook rice with available ingredients over wood fires. The dish has become a symbol of Spanish cuisine worldwide.",
    culturalNotes: [
      "Traditional paella uses rabbit, chicken, and snails",
      "Seafood paella developed in coastal regions",
      "The socarrat (crispy bottom) is the most prized part",
      "Paella is traditionally a Sunday family meal",
    ],
    bestTime: "Year-round",
    duration: "3-4 hours",
    entryFee: "€50-80 per person",
    openingHours: "Classes typically start 11 AM",
    tips: [
      "Classes often include market visit",
      "Learn about rice varieties",
      "Practice the socarrat technique",
      "Enjoy your creation with local wine",
    ],
    rating: 4.7,
    reviews: 1800,
    mustSee: ["Market Tour", "Rice Selection", "Sofrito Making", "Socarrat Technique", "Traditional Serving"],
    nearbyAttractions: [
      { name: "Central Market", distance: "0.5 km" },
      { name: "La Lonja", distance: "0.3 km" },
      { name: "City of Arts and Sciences", distance: "3 km" },
    ],
    dosDonts: {
      dos: ["Ask about ingredients", "Take notes", "Practice techniques", "Enjoy with the group"],
      donts: [
        "Don't stir the paella",
        "Don't rush the process",
        "Don't skip the market visit",
        "Don't forget the socarrat",
      ],
    },
  },
  "8": {
    title: "Ramen Workshop",
    location: "Osaka, Japan",
    image: "/japanese-ramen-noodle-soup.jpg",
    gallery: ["/japanese-ramen-noodle-soup.jpg"],
    description:
      "Master the art of Japanese ramen making in Osaka, Japan's food capital. Learn to make rich broth, fresh noodles, and traditional toppings.",
    history:
      "Ramen was introduced to Japan by Chinese immigrants in the late 19th century. Osaka developed its own style, and the city is now home to countless ramen shops and the famous Cup Noodles Museum.",
    culturalNotes: [
      "Slurping noodles is encouraged - it aerates and cools them",
      "Each region has its own ramen style",
      "The broth can take 12-24 hours to prepare",
      "Toppings are arranged artfully",
    ],
    bestTime: "Year-round",
    duration: "3-4 hours",
    entryFee: "¥6,000 - ¥12,000 per person",
    openingHours: "Classes typically 10 AM or 2 PM",
    tips: [
      "Visit the Cup Noodles Museum",
      "Learn about different broth styles",
      "Practice noodle-making by hand",
      "Enjoy your creation at the end",
    ],
    rating: 4.8,
    reviews: 2900,
    mustSee: ["Broth Preparation", "Noodle Making", "Chashu Cooking", "Egg Marination", "Bowl Assembly"],
    nearbyAttractions: [
      { name: "Dotonbori", distance: "1 km" },
      { name: "Osaka Castle", distance: "3 km" },
      { name: "Shinsekai", distance: "2 km" },
    ],
    dosDonts: {
      dos: ["Ask about broth secrets", "Try hand-pulling noodles", "Slurp your ramen", "Take photos"],
      donts: [
        "Don't waste ingredients",
        "Don't be late",
        "Don't skip tasting the broth",
        "Don't leave noodles in soup too long",
      ],
    },
  },
}

export function LandmarkDetail({ id }: { id: string }) {
  const [isLiked, setIsLiked] = useState(false)
  const [isSaved, setIsSaved] = useState(false)
  const [showFullHistory, setShowFullHistory] = useState(false)
  const [selectedGalleryIndex, setSelectedGalleryIndex] = useState(0)
  const [activeTab, setActiveTab] = useState<"overview" | "tips" | "nearby">("overview")
  const [addedToItinerary, setAddedToItinerary] = useState(false)

  const landmark = landmarks[id] || landmarks["1"]

  const handleAddToItinerary = () => {
    setAddedToItinerary(true)
    setTimeout(() => setAddedToItinerary(false), 2000)
  }

  return (
    <div className="flex flex-col bg-background pb-24">
      {/* Hero Image with Gallery */}
      <div className="relative h-[300px]">
        <img
          src={landmark.gallery[selectedGalleryIndex] || landmark.image}
          alt={landmark.title}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />

        {/* Navigation */}
        <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
          <Link href="/explore">
            <Button variant="ghost" size="icon" className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30">
              <ArrowLeft className="h-5 w-5 text-white" />
            </Button>
          </Link>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"
              onClick={() => setIsSaved(!isSaved)}
            >
              <Bookmark className={cn("h-5 w-5", isSaved ? "fill-secondary text-secondary" : "text-white")} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"
              onClick={() => setIsLiked(!isLiked)}
            >
              <Heart className={cn("h-5 w-5", isLiked ? "fill-accent text-accent" : "text-white")} />
            </Button>
            <Button variant="ghost" size="icon" className="rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30">
              <Share2 className="h-5 w-5 text-white" />
            </Button>
          </div>
        </div>

        {/* Gallery Thumbnails */}
        {landmark.gallery.length > 1 && (
          <div className="absolute bottom-20 left-4 flex gap-2">
            {landmark.gallery.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedGalleryIndex(index)}
                className={cn(
                  "h-12 w-12 rounded-lg overflow-hidden border-2 transition-all",
                  selectedGalleryIndex === index ? "border-white" : "border-white/30",
                )}
              >
                <img src={img || "/placeholder.svg"} alt="" className="h-full w-full object-cover" />
              </button>
            ))}
            <button className="h-12 w-12 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center text-white">
              <Camera className="h-5 w-5" />
            </button>
          </div>
        )}

        {/* Title Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="flex items-center gap-2 mb-1">
            <div className="flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5">
              <Star className="h-3.5 w-3.5 fill-secondary text-secondary" />
              <span className="text-sm font-semibold text-foreground">{landmark.rating}</span>
            </div>
            <span className="text-xs text-white/80">({landmark.reviews.toLocaleString()} reviews)</span>
          </div>
          <h1 className="font-serif text-2xl font-bold text-white">{landmark.title}</h1>
          <div className="mt-1 flex items-center gap-1 text-white/80">
            <MapPin className="h-4 w-4" />
            <span className="text-sm">{landmark.location}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-4 p-4">
        {/* Quick Info Cards */}
        <div className="grid grid-cols-2 gap-3">
          <Card className="border-2 border-border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-light">
                <Clock className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Duration</p>
                <p className="font-medium text-foreground">{landmark.duration}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/20">
                <Calendar className="h-5 w-5 text-secondary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Best Time</p>
                <p className="font-medium text-foreground text-sm">{landmark.bestTime}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange/10">
                <Ticket className="h-5 w-5 text-orange" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Entry Fee</p>
                <p className="font-medium text-foreground text-xs">{landmark.entryFee}</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-2 border-border">
            <CardContent className="flex items-center gap-3 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-earth-brown/20">
                <Users className="h-5 w-5 text-earth-brown" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Timing</p>
                <p className="font-medium text-foreground text-xs">{landmark.openingHours.split("(")[0]}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-border pb-2">
          {(["overview", "tips", "nearby"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium capitalize transition-all",
                activeTab === tab
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground",
              )}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === "overview" && (
          <>
            {/* Description */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <p className="leading-relaxed text-foreground">{landmark.description}</p>
              </CardContent>
            </Card>

            {/* Must See */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h2 className="mb-3 font-serif text-lg font-semibold text-foreground">Must See Highlights</h2>
                <div className="flex flex-wrap gap-2">
                  {landmark.mustSee.map((item, index) => (
                    <Badge
                      key={index}
                      variant="secondary"
                      className="rounded-full bg-primary/10 text-primary px-3 py-1"
                    >
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      {item}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* History Section */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <button
                  onClick={() => setShowFullHistory(!showFullHistory)}
                  className="flex w-full items-center justify-between"
                >
                  <h2 className="font-serif text-lg font-semibold text-foreground">History & Heritage</h2>
                  {showFullHistory ? (
                    <ChevronUp className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  )}
                </button>
                <p
                  className={cn(
                    "mt-2 text-sm leading-relaxed text-muted-foreground",
                    !showFullHistory && "line-clamp-3",
                  )}
                >
                  {landmark.history}
                </p>
              </CardContent>
            </Card>

            {/* Cultural Notes */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <div className="mb-3 flex items-center gap-2">
                  <Info className="h-5 w-5 text-primary" />
                  <h2 className="font-serif text-lg font-semibold text-foreground">Cultural Notes</h2>
                </div>
                <ul className="flex flex-col gap-2">
                  {landmark.culturalNotes.map((note, index) => (
                    <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary" />
                      {note}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "tips" && (
          <>
            {/* Do's and Don'ts */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="border-2 border-primary/30 bg-primary/5">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-primary mb-2 flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4" />
                    Do's
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {landmark.dosDonts.dos.map((item, index) => (
                      <li key={index} className="text-xs text-foreground flex items-start gap-1.5">
                        <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-primary" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-2 border-destructive/30 bg-destructive/5">
                <CardContent className="p-4">
                  <h3 className="font-semibold text-destructive mb-2 flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4" />
                    Don'ts
                  </h3>
                  <ul className="flex flex-col gap-2">
                    {landmark.dosDonts.donts.map((item, index) => (
                      <li key={index} className="text-xs text-foreground flex items-start gap-1.5">
                        <span className="mt-1 h-1 w-1 flex-shrink-0 rounded-full bg-destructive" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Travel Tips */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h2 className="mb-3 font-serif text-lg font-semibold text-foreground">Travel Tips</h2>
                <ul className="flex flex-col gap-3">
                  {landmark.tips.map((tip, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-foreground">
                      <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-secondary text-xs font-bold text-secondary-foreground">
                        {index + 1}
                      </span>
                      {tip}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </>
        )}

        {activeTab === "nearby" && (
          <>
            {/* Map Preview */}
            <Card className="overflow-hidden border-2 border-border">
              <div className="relative h-[180px] bg-gradient-to-br from-teal-light to-primary/20">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex flex-col items-center gap-2 text-primary">
                    <MapPin className="h-10 w-10" />
                    <span className="text-sm font-medium">View on Map</span>
                    <Button size="sm" className="rounded-full bg-primary mt-2">
                      Open Maps
                    </Button>
                  </div>
                </div>
              </div>
            </Card>

            {/* Nearby Attractions */}
            <Card className="border-2 border-border">
              <CardContent className="p-4">
                <h2 className="mb-3 font-serif text-lg font-semibold text-foreground">Nearby Attractions</h2>
                <div className="flex flex-col gap-3">
                  {landmark.nearbyAttractions.map((attraction, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 rounded-xl bg-muted/30 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{attraction.name}</span>
                      </div>
                      <Badge variant="secondary" className="rounded-full bg-muted text-muted-foreground">
                        {attraction.distance}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>

      {/* Fixed Bottom Button */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent">
        <div className="max-w-md mx-auto">
          <Button
            className={cn(
              "w-full rounded-2xl h-14 text-lg font-semibold shadow-lg transition-all",
              addedToItinerary ? "bg-primary" : "bg-secondary hover:bg-secondary/90",
            )}
            onClick={handleAddToItinerary}
          >
            {addedToItinerary ? (
              <>
                <CheckCircle2 className="mr-2 h-5 w-5" />
                Added to Itinerary!
              </>
            ) : (
              <>
                <Plus className="mr-2 h-5 w-5" />
                Add to Itinerary
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
