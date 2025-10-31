"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { CheatsheetCard } from "@/components/cheatsheet-card"
import { useBookmarks } from "@/lib/bookmarks"
import { cheatsheets } from "@/lib/cheatsheets-data"
import { useState } from "react"
import { Bookmark } from "lucide-react"

export default function BookmarksPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { bookmarks } = useBookmarks()

  const bookmarkedCheatsheets = cheatsheets.filter((sheet) => bookmarks.includes(sheet.id))

  const filteredCheatsheets = bookmarkedCheatsheets.filter((sheet) => {
    const matchesSearch = searchQuery
      ? sheet.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sheet.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true
    return matchesSearch
  })

  return (
    <div className="flex h-screen overflow-hidden">
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}
      <div
        className={`fixed lg:relative inset-y-0 left-0 z-50 lg:z-0 transform transition-transform duration-300 ${
          mobileMenuOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <Sidebar
          selectedCategory={selectedCategory}
          onCategoryChange={(cat) => {
            setSelectedCategory(cat)
            setMobileMenuOpen(false)
          }}
        />
      </div>
      <div className="flex flex-col flex-1 overflow-hidden">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        />
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8">
            <div className="mb-6 sm:mb-8">
              <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                <Bookmark className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                <h1 className="text-3xl sm:text-4xl font-bold text-balance">My Bookmarks</h1>
              </div>
              <p className="text-base sm:text-lg text-muted-foreground text-pretty">
                Your saved cheatsheets for quick access and reference.
              </p>
            </div>

            {bookmarkedCheatsheets.length === 0 ? (
              <div className="text-center py-12">
                <Bookmark className="h-12 w-12 sm:h-16 sm:w-16 text-muted-foreground/50 mx-auto mb-4" />
                <p className="text-base sm:text-lg text-muted-foreground mb-2">No bookmarks yet</p>
                <p className="text-sm text-muted-foreground">Start bookmarking cheatsheets to save them for later</p>
              </div>
            ) : filteredCheatsheets.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-base sm:text-lg text-muted-foreground">No bookmarks found for "{searchQuery}"</p>
              </div>
            ) : (
              <div>
                <div className="mb-6">
                  <p className="text-sm sm:text-base text-muted-foreground">
                    {filteredCheatsheets.length} bookmark{filteredCheatsheets.length !== 1 ? "s" : ""}
                  </p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                  {filteredCheatsheets.map((sheet) => (
                    <CheatsheetCard key={sheet.id} {...sheet} />
                  ))}
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
