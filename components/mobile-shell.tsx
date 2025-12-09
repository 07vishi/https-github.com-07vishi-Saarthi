"use client"

import type React from "react"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Home, Compass, Map, Calendar, User } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/explore", icon: Compass, label: "Explore" },
  { href: "/virtual-tours", icon: Map, label: "Tours" },
  { href: "/itinerary", icon: Calendar, label: "Trips" },
  { href: "/profile", icon: User, label: "Profile" },
]

export function MobileShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  const hideNav = pathname === "/splash" || pathname.startsWith("/onboarding")

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className={cn("flex-1", !hideNav && "pb-20")}>{children}</main>

      {!hideNav && (
        <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card/95 backdrop-blur-sm">
          <div className="mx-auto flex max-w-md items-center justify-around px-4 py-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex flex-col items-center gap-1 rounded-xl px-4 py-2 transition-all duration-200",
                    isActive ? "bg-primary/10 text-primary" : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <item.icon className={cn("h-5 w-5 transition-transform", isActive && "scale-110")} />
                  <span className="text-xs font-medium">{item.label}</span>
                </Link>
              )
            })}
          </div>
        </nav>
      )}
    </div>
  )
}
