"use client"

import { useState } from "react"
import { Sidebar } from "@/components/sidebar"
import { Header } from "@/components/header"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  ArrowLeft,
  Bookmark,
  Share2,
  CheckCircle2,
  Trophy,
  ExternalLink,
  Lightbulb,
  Target,
  X,
  Flag,
} from "lucide-react"
import Link from "next/link"

interface CheatsheetClientProps {
  cheatsheet: {
    id: string
    title: string
    description: string
    category: string
    difficulty: "Beginner" | "Intermediate" | "Advanced"
    badge?: string
    explain: string
    why: string
    content: {
      sections: Array<{
        title: string
        items: string[]
      }>
      tips: string[]
      resources: Array<{
        title: string
        url: string
      }>
    }
    challenges: Array<{
      id: string
      title: string
      description: string
      difficulty: "Easy" | "Medium" | "Hard"
      points: number
    }>
  }
}

export default function CheatsheetDetailClient({ cheatsheet }: CheatsheetClientProps) {
  const [selectedCategory, setSelectedCategory] = useState("Web Development")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedChallenge, setSelectedChallenge] = useState<{
    id: string
    title: string
    description: string
    difficulty: "Easy" | "Medium" | "Hard"
    points: number
  } | null>(null)
  const [isChallengeModalOpen, setIsChallengeModalOpen] = useState(false)
  const [isInChallengeMode, setIsInChallengeMode] = useState(false)
  const [challengeNotes, setChallengeNotes] = useState("")
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({})

  const handleCategoryChange = (category: string) => {
    console.log("Selected:", category)
    setSelectedCategory(category)
  }

  const handleStartChallenge = (challenge: {
    id: string
    title: string
    description: string
    difficulty: "Easy" | "Medium" | "Hard"
    points: number
  }) => {
    setSelectedChallenge(challenge)
    setIsChallengeModalOpen(true)
  }

  const handleCloseChallenge = () => {
    setIsChallengeModalOpen(false)
    setSelectedChallenge(null)
  }

  const handleBeginChallenge = () => {
    setIsChallengeModalOpen(false)
    setIsInChallengeMode(true)
    setChallengeNotes("")
    setCompletedSteps({})
  }

  const handleExitChallenge = () => {
    setIsInChallengeMode(false)
    setSelectedChallenge(null)
    setChallengeNotes("")
    setCompletedSteps({})
  }

  const handleCompleteChallenge = () => {
    alert(
      `Congratulations! You've completed "${selectedChallenge?.title}" and earned ${selectedChallenge?.points} points! 🎉`,
    )
    handleExitChallenge()
  }

  const handleStepToggle = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }))
  }

  const difficultyColors = {
    Beginner: "bg-green-500/10 text-green-500 border-green-500/20",
    Intermediate: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    Advanced: "bg-red-500/10 text-red-500 border-red-500/20",
  }

  const challengeDifficultyColors = {
    Easy: "text-green-500",
    Medium: "text-yellow-500",
    Hard: "text-red-500",
  }

  const getChallengeSteps = () => {
    const baseSteps = [
      { id: "step-1", label: "Read and understand the challenge requirements" },
      { id: "step-2", label: "Set up your workspace (Figma, VS Code, etc.)" },
      { id: "step-3", label: "Review the cheatsheet content for reference" },
    ]

    const implementationSteps = [
      { id: "step-4", label: "Start implementing the solution" },
      { id: "step-5", label: "Test your implementation" },
      { id: "step-6", label: "Refine and optimize your solution" },
    ]

    const finalSteps = [
      { id: "step-7", label: "Review against best practices" },
      { id: "step-8", label: "Document your approach (optional)" },
    ]

    return [...baseSteps, ...implementationSteps, ...finalSteps]
  }

  const challengeSteps = getChallengeSteps()
  const completedStepsCount = Object.values(completedSteps).filter(Boolean).length
  const progressPercentage = (completedStepsCount / challengeSteps.length) * 100

  if (isInChallengeMode && selectedChallenge) {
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
          <Header onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
          <main className="flex-1 overflow-y-auto bg-gradient-to-br from-primary/5 to-secondary/5">
            <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-6xl">
              <div className="mb-6 sm:mb-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <Trophy className="h-6 w-6 sm:h-8 sm:w-8 text-primary" />
                    <div>
                      <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-balance">
                        {selectedChallenge.title}
                      </h1>
                      <p className="text-sm sm:text-base text-muted-foreground">Challenge in Progress</p>
                    </div>
                  </div>
                  <Button
                    variant="outline"
                    onClick={handleExitChallenge}
                    className="gap-2 bg-transparent w-full sm:w-auto"
                  >
                    <X className="h-4 w-4" />
                    Exit Challenge
                  </Button>
                </div>

                <Card className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {completedStepsCount} / {challengeSteps.length} steps
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full transition-all duration-300"
                      style={{ width: `${progressPercentage}%` }}
                    />
                  </div>
                </Card>
              </div>

              <div className="grid lg:grid-cols-2 gap-4 sm:gap-6">
                <div className="space-y-6">
                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <Flag className="h-5 w-5 text-primary" />
                      Challenge Details
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-4">{selectedChallenge.description}</p>
                    <div className="flex items-center gap-4 pt-4 border-t border-border">
                      <Badge variant="outline" className={`${challengeDifficultyColors[selectedChallenge.difficulty]}`}>
                        {selectedChallenge.difficulty}
                      </Badge>
                      <Badge variant="outline" className="text-primary">
                        {selectedChallenge.points} points
                      </Badge>
                    </div>
                  </Card>

                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-4">Steps to Complete</h2>
                    <div className="space-y-3">
                      {challengeSteps.map((step, index) => (
                        <div
                          key={step.id}
                          className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors"
                        >
                          <Checkbox
                            id={step.id}
                            checked={completedSteps[step.id] || false}
                            onCheckedChange={() => handleStepToggle(step.id)}
                            className="mt-1"
                          />
                          <label
                            htmlFor={step.id}
                            className={`flex-1 cursor-pointer leading-relaxed ${
                              completedSteps[step.id] ? "line-through text-muted-foreground" : ""
                            }`}
                          >
                            <span className="font-medium text-primary mr-2">{index + 1}.</span>
                            {step.label}
                          </label>
                        </div>
                      ))}
                    </div>
                  </Card>

                  <Card className="p-6 bg-primary/5 border-primary/20">
                    <Accordion type="single" collapsible>
                      <AccordionItem value="hints" className="border-none">
                        <AccordionTrigger className="hover:no-underline">
                          <div className="flex items-center gap-2">
                            <Lightbulb className="h-5 w-5 text-primary" />
                            <span className="font-semibold">Need a hint?</span>
                          </div>
                        </AccordionTrigger>
                        <AccordionContent>
                          <ul className="space-y-2 mt-2">
                            <li className="flex gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-sm">Review the cheatsheet content above for guidance</span>
                            </li>
                            <li className="flex gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-sm">Break down the problem into smaller steps</span>
                            </li>
                            <li className="flex gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-sm">
                                Check the resources section for additional learning materials
                              </span>
                            </li>
                            <li className="flex gap-2">
                              <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                              <span className="text-sm">Don't rush - quality is more important than speed</span>
                            </li>
                          </ul>
                        </AccordionContent>
                      </AccordionItem>
                    </Accordion>
                  </Card>
                </div>

                <div className="space-y-6">
                  <Card className="p-6">
                    <h2 className="text-xl font-semibold mb-4">Your Notes & Solution</h2>
                    <p className="text-sm text-muted-foreground mb-4">
                      Use this space to document your approach, write code snippets, or track your progress.
                    </p>
                    <Textarea
                      placeholder="Start writing your notes here...&#10;&#10;Example:&#10;- Approach: ...&#10;- Key concepts used: ...&#10;- Challenges faced: ...&#10;- Solution: ..."
                      value={challengeNotes}
                      onChange={(e) => setChallengeNotes(e.target.value)}
                      className="min-h-[400px] font-mono text-sm"
                    />
                  </Card>

                  <Card className="p-6 bg-secondary/5">
                    <h3 className="font-semibold mb-3 flex items-center gap-2">
                      <Target className="h-4 w-4 text-primary" />
                      Quick Reference
                    </h3>
                    <div className="space-y-2 text-sm">
                      <Link href={`/cheatsheet/${cheatsheet.id}`}>
                        <Button variant="outline" size="sm" className="w-full justify-start gap-2 bg-transparent">
                          <ExternalLink className="h-3 w-3" />
                          View Full Cheatsheet
                        </Button>
                      </Link>
                      {cheatsheet.content.resources.slice(0, 2).map((resource, index) => (
                        <a key={index} href={resource.url} target="_blank" rel="noopener noreferrer">
                          <Button variant="outline" size="sm" className="w-full justify-start gap-2 bg-transparent">
                            <ExternalLink className="h-3 w-3" />
                            {resource.title}
                          </Button>
                        </a>
                      ))}
                    </div>
                  </Card>

                  <Button
                    onClick={handleCompleteChallenge}
                    size="lg"
                    className="w-full gap-2"
                    disabled={completedStepsCount < challengeSteps.length}
                  >
                    <Trophy className="h-5 w-5" />
                    Complete Challenge & Earn {selectedChallenge.points} Points
                  </Button>
                  {completedStepsCount < challengeSteps.length && (
                    <p className="text-sm text-center text-muted-foreground">
                      Complete all steps to finish the challenge
                    </p>
                  )}
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    )
  }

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
        <Header onMenuClick={() => setMobileMenuOpen(!mobileMenuOpen)} />
        <main className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 sm:px-6 py-6 sm:py-8 max-w-5xl">
            <Link href="/">
              <Button variant="ghost" className="mb-4 sm:mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back to Cheatsheets</span>
                <span className="sm:hidden">Back</span>
              </Button>
            </Link>

            <div className="mb-6 sm:mb-8">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-3 mb-3">
                    <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-balance">{cheatsheet.title}</h1>
                    {cheatsheet.badge && (
                      <Badge variant="secondary" className="text-xs sm:text-sm">
                        {cheatsheet.badge}
                      </Badge>
                    )}
                  </div>
                  <p className="text-base sm:text-lg text-muted-foreground text-pretty mb-4">
                    {cheatsheet.description}
                  </p>
                  <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
                    <Badge variant="outline" className="text-xs sm:text-sm">
                      {cheatsheet.category}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs sm:text-sm ${difficultyColors[cheatsheet.difficulty]}`}
                    >
                      {cheatsheet.difficulty}
                    </Badge>
                  </div>
                </div>
                <div className="flex gap-2 w-full sm:w-auto">
                  <Button variant="outline" size="icon" className="flex-1 sm:flex-none bg-transparent">
                    <Bookmark className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon" className="flex-1 sm:flex-none bg-transparent">
                    <Share2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            <Separator className="mb-8" />

            <div className="space-y-8 mb-12 p-2">
              <Accordion type="multiple" className="space-y-8 mb-4">
                <AccordionItem value="explain" className=" px-6 ">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3">
                      <Lightbulb className="h-5 w-5 text-primary" />
                      <span className="text-lg font-semibold">What is this? (Explain)</span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="overflow-hidden">
                    <div className="rounded-b-lg p-4 pt-2 bg-indigo-100 ">
                      <p className="text-black leading-relaxed">{cheatsheet.explain}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>

                <AccordionItem value="why" className=" px-6">
                  <AccordionTrigger className="hover:no-underline py-4">
                    <div className="flex items-center gap-3">
                      <Target className="h-5 w-5 text-primary" />
                      <span className="text-lg font-semibold">Why is this important? (Why)</span>
                    </div>
                  </AccordionTrigger>

                  <AccordionContent className="p-0 overflow-hidden">
                    <div className="rounded-b-lg bg-indigo-100 p-4 pt-2">
                      <p className="text-black leading-relaxed">{cheatsheet.why}</p>
                    </div>
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </div>

            <div className="space-y-8 mb-12">
              <h2 className="text-2xl font-bold">Content</h2>
              {cheatsheet.content.sections.map((section, index) => (
                <Card key={index} className="p-6">
                  <h3 className="text-xl font-semibold mb-4">{section.title}</h3>
                  <ul className="space-y-3">
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <span className="text-muted-foreground leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              ))}
            </div>

            {cheatsheet.content.tips.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Pro Tips</h2>
                <Card className="p-6 bg-primary/5 border-primary/20">
                  <ul className="space-y-3">
                    {cheatsheet.content.tips.map((tip, index) => (
                      <li key={index} className="flex gap-3">
                        <span className="text-primary font-bold flex-shrink-0">💡</span>
                        <span className="leading-relaxed">{tip}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              </div>
            )}

            {cheatsheet.content.resources.length > 0 && (
              <div className="mb-12">
                <h2 className="text-2xl font-bold mb-4">Resources</h2>
                <div className="grid gap-3">
                  {cheatsheet.content.resources.map((resource, index) => (
                    <Card key={index} className="p-4 hover:border-primary/50 transition-colors">
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between"
                      >
                        <span className="font-medium">{resource.title}</span>
                        <ExternalLink className="h-4 w-4 text-muted-foreground" />
                      </a>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            <div>
              <div className="flex items-center gap-3 mb-6">
                <Trophy className="h-6 w-6 text-primary" />
                <h2 className="text-2xl font-bold">Challenges</h2>
              </div>
              <div className="grid gap-4">
                {cheatsheet.challenges.map((challenge) => (
                  <Card key={challenge.id} className="p-6 hover:border-primary/50 transition-colors">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold mb-2">{challenge.title}</h3>
                        <p className="text-muted-foreground leading-relaxed">{challenge.description}</p>
                      </div>
                      <Badge variant="outline" className="ml-4">
                        {challenge.points} pts
                      </Badge>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-border">
                      <span className={`text-sm font-medium ${challengeDifficultyColors[challenge.difficulty]}`}>
                        {challenge.difficulty}
                      </span>
                      <Button size="sm" onClick={() => handleStartChallenge(challenge)}>
                        Start Challenge
                      </Button>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>

      <Dialog open={isChallengeModalOpen} onOpenChange={setIsChallengeModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-3">
              <Trophy className="h-6 w-6 text-primary" />
              {selectedChallenge?.title}
            </DialogTitle>
            <DialogDescription className="text-base pt-2">{selectedChallenge?.description}</DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Difficulty</p>
                  <p
                    className={`font-semibold ${selectedChallenge ? challengeDifficultyColors[selectedChallenge.difficulty] : ""}`}
                  >
                    {selectedChallenge?.difficulty}
                  </p>
                </div>
                <Separator orientation="vertical" className="h-10" />
                <div>
                  <p className="text-sm text-muted-foreground">Points</p>
                  <p className="font-semibold text-primary">{selectedChallenge?.points} pts</p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Challenge Instructions:</h4>
              <Card className="p-4 bg-primary/5">
                <ol className="list-decimal list-inside space-y-2 text-sm">
                  <li>Read the challenge description carefully</li>
                  <li>Open your design tool (Figma, VS Code, etc.)</li>
                  <li>Complete the challenge following best practices</li>
                  <li>Review your work against the requirements</li>
                  <li>Share your solution with the community (optional)</li>
                </ol>
              </Card>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold">Tips for Success:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Take your time and focus on quality over speed</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Refer back to the cheatsheet content for guidance</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Test your solution thoroughly before submitting</span>
                </li>
                <li className="flex gap-2">
                  <CheckCircle2 className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <span>Don't hesitate to research and learn as you go</span>
                </li>
              </ul>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={handleCloseChallenge}>
              Close
            </Button>
            <Button onClick={handleBeginChallenge}>Got it, let's start!</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
