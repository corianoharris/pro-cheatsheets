"use client"

import { useState, useEffect } from "react"

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>([])

  useEffect(() => {
    const saved = localStorage.getItem("cheatsheet-bookmarks")
    if (saved) {
      setBookmarks(JSON.parse(saved))
    }
  }, [])

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) => {
      const newBookmarks = prev.includes(id) ? prev.filter((b) => b !== id) : [...prev, id]
      localStorage.setItem("cheatsheet-bookmarks", JSON.stringify(newBookmarks))
      return newBookmarks
    })
  }

  const isBookmarked = (id: string) => bookmarks.includes(id)

  return { bookmarks, toggleBookmark, isBookmarked }
}
