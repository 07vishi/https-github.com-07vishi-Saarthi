"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowLeft, Volume2, ChevronRight, Trophy, Flame, Check, RotateCcw, X, Zap, Target, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const languages = [
  { id: "hindi", name: "Hindi", flag: "🇮🇳", progress: 45, lessons: 24, learners: "2.3M" },
  { id: "japanese", name: "Japanese", flag: "🇯🇵", progress: 20, lessons: 30, learners: "4.1M" },
  { id: "spanish", name: "Spanish", flag: "🇪🇸", progress: 0, lessons: 28, learners: "5.8M" },
  { id: "french", name: "French", flag: "🇫🇷", progress: 0, lessons: 26, learners: "3.2M" },
  { id: "thai", name: "Thai", flag: "🇹🇭", progress: 0, lessons: 22, learners: "890K" },
  { id: "arabic", name: "Arabic", flag: "🇸🇦", progress: 0, lessons: 32, learners: "1.5M" },
]

const lessonsByLanguage: Record<
  string,
  {
    title: string
    difficulty: "Beginner" | "Intermediate" | "Advanced"
    xpReward: number
    cards: Array<{ front: string; back: string; meaning: string; pronunciation: string; example?: string }>
  }
> = {
  hindi: {
    title: "Basic Greetings",
    difficulty: "Beginner",
    xpReward: 50,
    cards: [
      {
        front: "नमस्ते",
        back: "Namaste",
        meaning: "Hello / Greetings",
        pronunciation: "nuh-muh-stay",
        example: "नमस्ते, आप कैसे हैं?",
      },
      {
        front: "धन्यवाद",
        back: "Dhanyavaad",
        meaning: "Thank you",
        pronunciation: "dhun-yuh-vaad",
        example: "आपकी मदद के लिए धन्यवाद",
      },
      { front: "कृपया", back: "Kripya", meaning: "Please", pronunciation: "krip-yaa", example: "कृपया बैठिए" },
      { front: "हाँ", back: "Haan", meaning: "Yes", pronunciation: "haan", example: "हाँ, मैं समझ गया" },
      { front: "नहीं", back: "Nahin", meaning: "No", pronunciation: "nuh-heen", example: "नहीं, धन्यवाद" },
      {
        front: "माफ़ कीजिए",
        back: "Maaf Kijiye",
        meaning: "Excuse me / Sorry",
        pronunciation: "maaf kee-ji-yeh",
        example: "माफ़ कीजिए, यह कहाँ है?",
      },
    ],
  },
  japanese: {
    title: "Essential Phrases",
    difficulty: "Beginner",
    xpReward: 50,
    cards: [
      {
        front: "こんにちは",
        back: "Konnichiwa",
        meaning: "Hello",
        pronunciation: "kon-nee-chee-wah",
        example: "こんにちは、元気ですか?",
      },
      {
        front: "ありがとう",
        back: "Arigatou",
        meaning: "Thank you",
        pronunciation: "ah-ree-gah-toh",
        example: "ありがとうございます",
      },
      {
        front: "すみません",
        back: "Sumimasen",
        meaning: "Excuse me",
        pronunciation: "soo-mee-mah-sen",
        example: "すみません、駅はどこですか?",
      },
      { front: "はい", back: "Hai", meaning: "Yes", pronunciation: "hai", example: "はい、そうです" },
      { front: "いいえ", back: "Iie", meaning: "No", pronunciation: "ee-eh", example: "いいえ、結構です" },
      {
        front: "お願いします",
        back: "Onegaishimasu",
        meaning: "Please",
        pronunciation: "oh-neh-gai-shee-mas",
        example: "これをお願いします",
      },
    ],
  },
  spanish: {
    title: "Basic Greetings",
    difficulty: "Beginner",
    xpReward: 50,
    cards: [
      { front: "Hola", back: "Hola", meaning: "Hello", pronunciation: "oh-lah", example: "¡Hola! ¿Cómo estás?" },
      {
        front: "Gracias",
        back: "Gracias",
        meaning: "Thank you",
        pronunciation: "grah-see-ahs",
        example: "Muchas gracias",
      },
      {
        front: "Por favor",
        back: "Por favor",
        meaning: "Please",
        pronunciation: "por fah-vor",
        example: "Un café, por favor",
      },
      { front: "Sí", back: "Sí", meaning: "Yes", pronunciation: "see", example: "Sí, claro" },
      { front: "No", back: "No", meaning: "No", pronunciation: "noh", example: "No, gracias" },
      {
        front: "Perdón",
        back: "Perdón",
        meaning: "Excuse me / Sorry",
        pronunciation: "pehr-dohn",
        example: "Perdón, ¿dónde está...?",
      },
    ],
  },
  french: {
    title: "Basic Greetings",
    difficulty: "Beginner",
    xpReward: 50,
    cards: [
      {
        front: "Bonjour",
        back: "Bonjour",
        meaning: "Hello / Good day",
        pronunciation: "bon-zhoor",
        example: "Bonjour, comment allez-vous?",
      },
      { front: "Merci", back: "Merci", meaning: "Thank you", pronunciation: "mehr-see", example: "Merci beaucoup" },
      {
        front: "S'il vous plaît",
        back: "S'il vous plaît",
        meaning: "Please",
        pronunciation: "seel voo pleh",
        example: "Un croissant, s'il vous plaît",
      },
      { front: "Oui", back: "Oui", meaning: "Yes", pronunciation: "wee", example: "Oui, bien sûr" },
      { front: "Non", back: "Non", meaning: "No", pronunciation: "nohn", example: "Non, merci" },
      {
        front: "Excusez-moi",
        back: "Excusez-moi",
        meaning: "Excuse me",
        pronunciation: "ex-koo-zay-mwah",
        example: "Excusez-moi, où est...?",
      },
    ],
  },
  thai: {
    title: "Basic Greetings",
    difficulty: "Beginner",
    xpReward: 50,
    cards: [
      { front: "สวัสดี", back: "Sawatdee", meaning: "Hello", pronunciation: "sa-wat-dee", example: "สวัสดีครับ/ค่ะ" },
      { front: "ขอบคุณ", back: "Khop Khun", meaning: "Thank you", pronunciation: "kop-kun", example: "ขอบคุณมาก" },
      { front: "ใช่", back: "Chai", meaning: "Yes", pronunciation: "chai", example: "ใช่ครับ/ค่ะ" },
      { front: "ไม่", back: "Mai", meaning: "No", pronunciation: "mai", example: "ไม่เป็นไร" },
      { front: "ขอโทษ", back: "Kho Thot", meaning: "Sorry", pronunciation: "kor-toht", example: "ขอโทษครับ/ค่ะ" },
    ],
  },
  arabic: {
    title: "Basic Greetings",
    difficulty: "Beginner",
    xpReward: 50,
    cards: [
      { front: "مرحبا", back: "Marhaba", meaning: "Hello", pronunciation: "mar-ha-ba", example: "مرحبا، كيف حالك؟" },
      { front: "شكرا", back: "Shukran", meaning: "Thank you", pronunciation: "shook-ran", example: "شكرا جزيلا" },
      { front: "نعم", back: "Na'am", meaning: "Yes", pronunciation: "na-am", example: "نعم، بالتأكيد" },
      { front: "لا", back: "La", meaning: "No", pronunciation: "la", example: "لا، شكرا" },
      {
        front: "من فضلك",
        back: "Min Fadlak",
        meaning: "Please",
        pronunciation: "min fad-lak",
        example: "قهوة من فضلك",
      },
    ],
  },
}

export function LanguageLessons() {
  const [selectedLanguage, setSelectedLanguage] = useState<string | null>("hindi")
  const [currentCard, setCurrentCard] = useState(0)
  const [isFlipped, setIsFlipped] = useState(false)
  const [showLesson, setShowLesson] = useState(false)
  const [isComplete, setIsComplete] = useState(false)
  const [masteredCards, setMasteredCards] = useState<number[]>([])
  const [streak, setStreak] = useState(7)
  const [totalXP, setTotalXP] = useState(1250)
  const [showExample, setShowExample] = useState(false)
  const [correctAnswers, setCorrectAnswers] = useState(0)

  const currentLesson = selectedLanguage ? lessonsByLanguage[selectedLanguage] : lessonsByLanguage.hindi

  const handleNextCard = () => {
    if (currentCard < currentLesson.cards.length - 1) {
      setCurrentCard(currentCard + 1)
      setIsFlipped(false)
      setShowExample(false)
    } else {
      setIsComplete(true)
      setTotalXP((prev) => prev + currentLesson.xpReward)
    }
  }

  const handlePrevCard = () => {
    if (currentCard > 0) {
      setCurrentCard(currentCard - 1)
      setIsFlipped(false)
      setShowExample(false)
    }
  }

  const handleMarkMastered = () => {
    if (!masteredCards.includes(currentCard)) {
      setMasteredCards([...masteredCards, currentCard])
      setCorrectAnswers((prev) => prev + 1)
    }
    handleNextCard()
  }

  const handleRestartLesson = () => {
    setCurrentCard(0)
    setIsFlipped(false)
    setIsComplete(false)
    setMasteredCards([])
    setShowExample(false)
    setCorrectAnswers(0)
  }

  const handlePlayAudio = (text: string) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.rate = 0.7
      utterance.pitch = 1

      // Try to set appropriate language
      if (selectedLanguage === "japanese") utterance.lang = "ja-JP"
      else if (selectedLanguage === "spanish") utterance.lang = "es-ES"
      else if (selectedLanguage === "french") utterance.lang = "fr-FR"
      else if (selectedLanguage === "hindi") utterance.lang = "hi-IN"
      else if (selectedLanguage === "thai") utterance.lang = "th-TH"
      else if (selectedLanguage === "arabic") utterance.lang = "ar-SA"

      window.speechSynthesis.speak(utterance)
    }
  }

  if (showLesson && isComplete) {
    const accuracy = Math.round((correctAnswers / currentLesson.cards.length) * 100)

    return (
      <div className="flex min-h-screen flex-col bg-background">
        <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={() => {
                setShowLesson(false)
                setIsComplete(false)
              }}
            >
              <X className="h-5 w-5" />
            </Button>
            <h1 className="font-serif font-semibold text-foreground">Lesson Complete!</h1>
            <div className="w-10" />
          </div>
        </header>

        <div className="flex flex-1 flex-col items-center justify-center p-6">
          <div className="mb-6 flex h-28 w-28 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-orange">
            <Trophy className="h-14 w-14 text-white" />
          </div>
          <h2 className="mb-2 font-serif text-2xl font-bold text-foreground">Excellent Work!</h2>
          <p className="mb-6 text-center text-muted-foreground">You've completed {currentLesson.title}</p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8 w-full max-w-xs">
            <div className="text-center p-3 rounded-xl bg-card border-2 border-border">
              <div className="flex items-center justify-center mb-1">
                <Zap className="h-5 w-5 text-secondary mr-1" />
                <p className="font-serif text-xl font-bold text-foreground">+{currentLesson.xpReward}</p>
              </div>
              <p className="text-xs text-muted-foreground">XP Earned</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-card border-2 border-border">
              <div className="flex items-center justify-center mb-1">
                <Target className="h-5 w-5 text-primary mr-1" />
                <p className="font-serif text-xl font-bold text-foreground">{accuracy}%</p>
              </div>
              <p className="text-xs text-muted-foreground">Accuracy</p>
            </div>
            <div className="text-center p-3 rounded-xl bg-card border-2 border-border">
              <div className="flex items-center justify-center mb-1">
                <Check className="h-5 w-5 text-green-600 mr-1" />
                <p className="font-serif text-xl font-bold text-foreground">{masteredCards.length}</p>
              </div>
              <p className="text-xs text-muted-foreground">Mastered</p>
            </div>
          </div>

          {/* Streak bonus */}
          <Card className="w-full max-w-xs border-2 border-orange/30 bg-orange/5 mb-4">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange/20">
                <Flame className="h-6 w-6 text-orange" />
              </div>
              <div>
                <p className="font-semibold text-foreground">{streak} Day Streak!</p>
                <p className="text-xs text-muted-foreground">Keep learning to maintain your streak</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="border-t border-border bg-card p-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="flex-1 h-12 rounded-xl border-2 bg-transparent text-foreground"
              onClick={handleRestartLesson}
            >
              <RotateCcw className="mr-2 h-4 w-4" />
              Practice Again
            </Button>
            <Button
              className="flex-1 h-12 rounded-xl bg-primary"
              onClick={() => {
                setShowLesson(false)
                setIsComplete(false)
              }}
            >
              Continue
            </Button>
          </div>
        </div>
      </div>
    )
  }

  if (showLesson) {
    const card = currentLesson.cards[currentCard]
    const progress = ((currentCard + 1) / currentLesson.cards.length) * 100
    const isCurrentMastered = masteredCards.includes(currentCard)

    return (
      <div className="flex min-h-screen flex-col bg-background">
        {/* Header */}
        <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
          <div className="flex items-center justify-between">
            <Button variant="ghost" size="icon" className="rounded-full" onClick={() => setShowLesson(false)}>
              <X className="h-5 w-5" />
            </Button>
            <div className="flex-1 px-4">
              <Progress value={progress} className="h-2 bg-border [&>div]:bg-secondary" />
            </div>
            <div className="flex items-center gap-2">
              <Badge className="rounded-full bg-orange/20 text-orange">
                <Flame className="mr-0.5 h-3 w-3" />
                {streak}
              </Badge>
              <span className="text-sm font-medium text-foreground">
                {currentCard + 1}/{currentLesson.cards.length}
              </span>
            </div>
          </div>
        </header>

        {/* Flashcard */}
        <div className="flex flex-1 flex-col items-center justify-center p-6">
          <div
            onClick={() => setIsFlipped(!isFlipped)}
            className="perspective-1000 h-[300px] w-full max-w-[320px] cursor-pointer"
          >
            <div
              className={cn(
                "relative h-full w-full transition-transform duration-500 transform-style-preserve-3d",
                isFlipped && "rotate-y-180",
              )}
            >
              {/* Front */}
              <Card
                className={cn(
                  "absolute inset-0 flex items-center justify-center border-2 backface-hidden",
                  isCurrentMastered ? "border-green-500 bg-green-500/5" : "border-primary",
                )}
              >
                <CardContent className="flex flex-col items-center gap-4 p-6 relative w-full">
                  {isCurrentMastered && (
                    <Badge className="absolute top-3 right-3 bg-green-500 text-white">
                      <Check className="mr-1 h-3 w-3" /> Mastered
                    </Badge>
                  )}
                  <span className="font-serif text-5xl font-bold text-primary text-center">{card.front}</span>
                  <Button
                    variant="outline"
                    size="lg"
                    className="rounded-full border-2 gap-2 bg-transparent"
                    onClick={(e) => {
                      e.stopPropagation()
                      handlePlayAudio(card.back)
                    }}
                  >
                    <Volume2 className="h-5 w-5 text-primary" />
                    Listen
                  </Button>
                  <p className="text-sm text-muted-foreground">Tap card to flip</p>
                </CardContent>
              </Card>

              {/* Back */}
              <Card className="absolute inset-0 flex items-center justify-center border-2 border-secondary backface-hidden rotate-y-180">
                <CardContent className="flex flex-col items-center gap-4 p-6 text-center w-full">
                  <span className="text-2xl font-bold text-foreground">{card.back}</span>
                  <span className="text-lg text-foreground">{card.meaning}</span>
                  <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2">
                    <Volume2 className="h-4 w-4 text-primary" />
                    <span className="text-sm text-foreground">{card.pronunciation}</span>
                  </div>

                  {card.example && (
                    <div className="w-full mt-2 p-3 rounded-xl bg-primary/5 border border-primary/20">
                      <p className="text-xs text-muted-foreground mb-1">Example:</p>
                      <p className="text-sm text-foreground">{card.example}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="border-t border-border bg-card p-4">
          <div className="flex gap-3">
            <Button
              variant="outline"
              className="h-12 rounded-xl border-2 bg-transparent px-4 text-foreground"
              onClick={handlePrevCard}
              disabled={currentCard === 0}
            >
              Previous
            </Button>
            <Button
              variant="outline"
              className={cn(
                "h-12 flex-1 rounded-xl border-2 bg-transparent",
                isCurrentMastered ? "border-green-500 text-green-500" : "text-foreground",
              )}
              onClick={handleMarkMastered}
            >
              <Check className="mr-2 h-4 w-4" />
              {isCurrentMastered ? "Mastered!" : "I Know This"}
            </Button>
            <Button className="h-12 rounded-xl bg-primary px-6" onClick={handleNextCard}>
              {currentCard === currentLesson.cards.length - 1 ? "Complete" : "Next"}
            </Button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col bg-background pb-20">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b border-border bg-card px-4 py-3">
        <div className="flex items-center gap-3">
          <Link href="/">
            <Button variant="ghost" size="icon" className="rounded-full">
              <ArrowLeft className="h-5 w-5" />
            </Button>
          </Link>
          <div>
            <h1 className="font-serif text-lg font-semibold text-foreground">Language Lessons</h1>
            <p className="text-xs text-muted-foreground">Learn essential travel phrases</p>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="flex gap-3 border-b border-border bg-card p-4">
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-orange/10 p-3">
          <Flame className="h-5 w-5 text-orange" />
          <div>
            <p className="text-xs text-muted-foreground">Streak</p>
            <p className="font-semibold text-foreground">{streak} days</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-secondary/10 p-3">
          <Zap className="h-5 w-5 text-secondary" />
          <div>
            <p className="text-xs text-muted-foreground">Total XP</p>
            <p className="font-semibold text-foreground">{totalXP.toLocaleString()}</p>
          </div>
        </div>
        <div className="flex flex-1 items-center gap-2 rounded-xl bg-primary/10 p-3">
          <Award className="h-5 w-5 text-primary" />
          <div>
            <p className="text-xs text-muted-foreground">Level</p>
            <p className="font-semibold text-foreground">5</p>
          </div>
        </div>
      </div>

      {/* Languages */}
      <div className="flex flex-col gap-4 p-4">
        <h2 className="font-serif text-lg font-semibold text-foreground">Choose a Language</h2>

        <div className="grid grid-cols-2 gap-3">
          {languages.map((lang) => (
            <Card
              key={lang.id}
              className={cn(
                "cursor-pointer border-2 transition-all",
                selectedLanguage === lang.id ? "border-primary bg-primary/5" : "border-border hover:border-primary/50",
              )}
              onClick={() => setSelectedLanguage(lang.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-3xl">{lang.flag}</span>
                  <div>
                    <h3 className="font-medium text-foreground">{lang.name}</h3>
                    <p className="text-[10px] text-muted-foreground">{lang.learners} learners</p>
                  </div>
                </div>
                {lang.progress > 0 ? (
                  <div>
                    <Progress value={lang.progress} className="h-1.5 bg-border [&>div]:bg-secondary" />
                    <p className="mt-1 text-[10px] text-muted-foreground">{lang.progress}% complete</p>
                  </div>
                ) : (
                  <Badge variant="outline" className="text-[10px]">
                    Start Learning
                  </Badge>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Continue Learning */}
        {selectedLanguage && lessonsByLanguage[selectedLanguage] && (
          <Card className="border-2 border-primary bg-gradient-to-r from-primary/10 to-transparent mt-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-serif font-semibold text-foreground">
                  {lessonsByLanguage[selectedLanguage].title}
                </h3>
                <Badge
                  className={cn(
                    "rounded-full",
                    lessonsByLanguage[selectedLanguage].difficulty === "Beginner" && "bg-primary/20 text-primary",
                    lessonsByLanguage[selectedLanguage].difficulty === "Intermediate" &&
                      "bg-secondary/20 text-secondary",
                    lessonsByLanguage[selectedLanguage].difficulty === "Advanced" && "bg-orange/20 text-orange",
                  )}
                >
                  {lessonsByLanguage[selectedLanguage].difficulty}
                </Badge>
              </div>
              <p className="mb-3 text-sm text-muted-foreground">
                {lessonsByLanguage[selectedLanguage].cards.length} flashcards · +
                {lessonsByLanguage[selectedLanguage].xpReward} XP
              </p>
              <Button
                className="w-full h-12 rounded-xl bg-primary"
                onClick={() => {
                  setShowLesson(true)
                  setCurrentCard(0)
                  setIsFlipped(false)
                  setIsComplete(false)
                  setMasteredCards([])
                  setCorrectAnswers(0)
                }}
              >
                Start Lesson
                <ChevronRight className="ml-2 h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
