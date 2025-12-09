"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { SaarthiLogo } from "@/components/saarthi-logo"

export function SplashScreen() {
  const router = useRouter()
  const [isAnimating, setIsAnimating] = useState(true)
  const [loadingProgress, setLoadingProgress] = useState(0)

  useEffect(() => {
    const progressInterval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval)
          return 100
        }
        return prev + 4
      })
    }, 80)

    const timer = setTimeout(() => {
      setIsAnimating(false)
      router.push("/onboarding")
    }, 2500)

    return () => {
      clearTimeout(timer)
      clearInterval(progressInterval)
    }
  }, [router])

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-sand via-background to-teal-light/30">
      <div className={`transition-all duration-1000 ${isAnimating ? "scale-100 opacity-100" : "scale-110 opacity-0"}`}>
        <div className="flex flex-col items-center gap-6">
          <div className="relative">
            {/* Animated glow rings */}
            <div
              className="absolute inset-0 animate-ping rounded-full bg-primary/10 blur-xl"
              style={{ animationDuration: "2s" }}
            />
            <div
              className="absolute inset-0 animate-pulse rounded-full bg-secondary/10 blur-2xl"
              style={{ animationDelay: "0.5s" }}
            />
            <SaarthiLogo size="lg" showText={true} />
          </div>

          <div className="w-48 h-1 bg-border rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-100"
              style={{ width: `${loadingProgress}%` }}
            />
          </div>

          <p className="text-sm text-muted-foreground animate-pulse">Your Cultural Journey Awaits</p>

          <div className="text-center mt-4">
            <p className="text-xs text-muted-foreground/60">
              {loadingProgress < 33 && "Loading destinations..."}
              {loadingProgress >= 33 && loadingProgress < 66 && "Preparing cultural insights..."}
              {loadingProgress >= 66 && "Almost ready..."}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
