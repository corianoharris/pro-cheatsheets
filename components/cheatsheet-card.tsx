"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Bookmark, ExternalLink, Layers, Plug, Database, Code2, Sparkles, Brain } from "lucide-react"
import Link from "next/link"
import { useBookmarks } from "@/lib/bookmarks"

interface CheatsheetCardProps {
  id: string
  title: string
  description: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced"
  badge: string | null
  icon: string
}

const iconMap = {
  layers: Layers,
  plug: Plug,
  database: Database,
  code: Code2,
  sparkles: Sparkles,
  brain: Brain,
}

const difficultyColors = {
  Beginner: "text-green-500",
  Intermediate: "text-yellow-500",
  Advanced: "text-red-500",
}

export function CheatsheetCard({ id, title, description, category, difficulty, badge, icon }: CheatsheetCardProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks()
  const bookmarked = isBookmarked(id)

  const Icon = iconMap[icon as keyof typeof iconMap] || Code2

  return (
    <Card className="group relative overflow-hidden border-border bg-card hover:border-primary/50 transition-all duration-300">
      <div className="p-5 space-y-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-primary/10 text-primary">
              <Icon className="h-5 w-5" />
            </div>
            {badge && (
              <Badge variant="secondary" className="text-xs">
                {badge}
              </Badge>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
            onClick={(e) => {
              e.preventDefault()
              toggleBookmark(id)
            }}
          >
            <Bookmark className={`h-4 w-4 ${bookmarked ? "fill-primary text-primary" : ""}`} />
          </Button>
        </div>

        <div className="space-y-2">
          <h3 className="font-semibold text-lg leading-tight text-balance">{title}</h3>
          <p className="text-sm text-muted-foreground text-pretty leading-relaxed">{description}</p>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-border">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-muted-foreground">{category}</span>
            <span className={`font-medium ${difficultyColors[difficulty]}`}>{difficulty}</span>
          </div>
          <Link href={`/cheatsheet/${id}`}>
            <Button variant="ghost" size="sm" className="gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              View
              <ExternalLink className="h-3 w-3" />
            </Button>
          </Link>
        </div>
      </div>
    </Card>
  )
}
