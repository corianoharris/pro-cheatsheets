"use client"

import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { CheatsheetCard } from "@/components/cheatsheet-card"
import { searchCheatsheets, getCheatsheetsByCategory } from "@/lib/cheatsheets-data"
import { useState } from "react"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const filteredCheatsheets = searchQuery ? searchCheatsheets(searchQuery) : getCheatsheetsByCategory(selectedCategory)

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
            setMobileMenuOpen(false) // Close menu on mobile after selection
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
              <h1 className="text-3xl sm:text-4xl font-bold mb-2 sm:mb-3 text-balance">AI-Enhanced CheatSheet Hub</h1>
              <p className="text-base sm:text-lg text-muted-foreground text-pretty">
                Master web development, design, and emerging AI roles with curated cheatsheets and interactive learning
                tools.
              </p>
            </div>

            {selectedCategory !== "All" && !searchQuery && (
              <div className="mb-6">
                <h2 className="text-xl sm:text-2xl font-semibold mb-2">{selectedCategory}</h2>
                <p className="text-sm sm:text-base text-muted-foreground">
                  {filteredCheatsheets.length} cheatsheet{filteredCheatsheets.length !== 1 ? "s" : ""} available
                </p>
              </div>
            )}

            {filteredCheatsheets.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-base sm:text-lg">
                  {searchQuery ? `No cheatsheets found for "${searchQuery}"` : "No cheatsheets in this category"}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-4">
                {filteredCheatsheets.map((sheet) => (
                  <CheatsheetCard key={sheet.id} {...sheet} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
