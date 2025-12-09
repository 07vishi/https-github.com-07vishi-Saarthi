import { cn } from "@/lib/utils"

interface SaarthiLogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showText?: boolean
}

export function SaarthiLogo({ className, size = "md", showText = true }: SaarthiLogoProps) {
  const sizes = {
    sm: { icon: 32, text: "text-lg" },
    md: { icon: 48, text: "text-2xl" },
    lg: { icon: 72, text: "text-4xl" },
  }

  return (
    <div className={cn("flex items-center gap-3", className)}>
      {/* Logo Icon - Stylized treble clef with globe */}
      <svg
        width={sizes[size].icon}
        height={sizes[size].icon}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Globe */}
        <circle cx="24" cy="24" r="18" fill="#C7A35C" opacity="0.3" />
        <ellipse cx="24" cy="24" rx="18" ry="8" stroke="#C7A35C" strokeWidth="1.5" fill="none" />
        <ellipse cx="24" cy="24" rx="8" ry="18" stroke="#C7A35C" strokeWidth="1.5" fill="none" />

        {/* Treble clef inspired S */}
        <path
          d="M28 12C28 12 32 16 32 20C32 24 28 26 24 26C20 26 16 24 16 20C16 16 20 14 24 14C28 14 32 16 32 20C32 28 24 34 24 38"
          stroke="#0E8A87"
          strokeWidth="3"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="24" cy="38" r="2" fill="#F2C46D" />

        {/* Accent dot */}
        <circle cx="32" cy="14" r="3" fill="#E77A2E" />
      </svg>

      {showText && (
        <div className="flex flex-col">
          <span className={cn("font-serif font-bold tracking-wide text-primary", sizes[size].text)}>Saarthi</span>
          {size === "lg" && (
            <span className="text-xs text-muted-foreground tracking-widest uppercase">Your Cultural Guide</span>
          )}
        </div>
      )}
    </div>
  )
}
