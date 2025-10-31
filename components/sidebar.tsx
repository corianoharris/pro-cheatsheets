"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  BookOpen,
  Sparkles,
  Code2,
  Brain,
  Bookmark,
  MessageSquare,
  ChevronLeft,
  ChevronRight,
  Layers,
  BarChart3,
  Server,
  Search,
  Palette,
} from "lucide-react"

const categories = [
  { icon: Code2, label: "Web Development" },
  { icon: Layers, label: "Figma Features" },
  { icon: Sparkles, label: "AI Roles" },
  { icon: Brain, label: "AI Tools" },
  { icon: BarChart3, label: "Data Science" },
  { icon: Server, label: "DevOps" },
  { icon: Search, label: "UX Research" },
  { icon: Palette, label: "UI Design" },
]

interface SidebarProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
}

export function Sidebar({ selectedCategory, onCategoryChange }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false)
  const pathname = usePathname()

  return (
    <aside
      className={`relative flex flex-col border-r border-border bg-card transition-all duration-300 ${collapsed ? "w-16" : "w-64"}`}
    >
      <div className="flex items-center justify-between p-4 border-b border-border">
        {!collapsed && (
          <div className="flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg">CheatHub</span>
          </div>
        )}
        <Button variant="ghost" size="icon" onClick={() => setCollapsed(!collapsed)} className="ml-auto">
          {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </Button>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-3 space-y-1">
          {!collapsed && (
            <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Categories</p>
          )}
          <Button
            variant={selectedCategory === "All" ? "secondary" : "ghost"}
            className={`w-full justify-start gap-3 ${collapsed ? "px-2" : ""}`}
            title={collapsed ? "All" : undefined}
            onClick={() => onCategoryChange("All")}
          >
            <BookOpen className="h-4 w-4 shrink-0" />
            {!collapsed && <span className="flex-1 text-left">All</span>}
          </Button>
          {categories.map((category) => (
            <Button
              key={category.label}
              variant={selectedCategory === category.label ? "secondary" : "ghost"}
              className={`w-full justify-start gap-3 ${collapsed ? "px-2" : ""}`}
              title={collapsed ? category.label : undefined}
              onClick={() => onCategoryChange(category.label)}
            >
              <category.icon className="h-4 w-4 shrink-0" />
              {!collapsed && <span className="flex-1 text-left">{category.label}</span>}
            </Button>
          ))}
        </div>

        <div className="p-3 space-y-1 mt-4 border-t border-border">
          {!collapsed && (
            <p className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Personal</p>
          )}
          <Link href="/bookmarks">
            <Button
              variant={pathname === "/bookmarks" ? "secondary" : "ghost"}
              className={`w-full justify-start gap-3 ${collapsed ? "px-2" : ""}`}
              title={collapsed ? "Bookmarks" : undefined}
            >
              <Bookmark className="h-4 w-4 shrink-0" />
              {!collapsed && <span>Bookmarks</span>}
            </Button>
          </Link>
          <Link href="/ai-assistant">
            <Button
              variant={pathname === "/ai-assistant" ? "secondary" : "ghost"}
              className={`w-full justify-start gap-3 ${collapsed ? "px-2" : ""}`}
              title={collapsed ? "AI Assistant" : undefined}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              {!collapsed && <span>AI Assistant</span>}
            </Button>
          </Link>
        </div>
      </ScrollArea>
    </aside>
  )
}
