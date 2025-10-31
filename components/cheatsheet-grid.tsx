import { CheatsheetCard } from "@/components/cheatsheet-card"

const cheatsheets = [
  {
    id: "1",
    title: "Figma Slots",
    description: "Master the new Slots feature for component flexibility and reusability",
    category: "Figma Features",
    difficulty: "Intermediate",
    badge: "New",
    icon: "layers",
  },
  {
    id: "2",
    title: "MCP Server Integration",
    description: "Connect Figma with external tools using Model Context Protocol",
    category: "Figma Features",
    difficulty: "Advanced",
    badge: "Beta",
    icon: "plug",
  },
  {
    id: "3",
    title: "Figma Collections",
    description: "Organize and manage design tokens with the new Collections system",
    category: "Figma Features",
    difficulty: "Beginner",
    badge: "New",
    icon: "database",
  },
  {
    id: "4",
    title: "Plugin Development",
    description: "Build custom Figma plugins with the latest API features",
    category: "Figma Features",
    difficulty: "Advanced",
    badge: null,
    icon: "code",
  },
  {
    id: "5",
    title: "AI UX Designer",
    description: "Emerging role combining UX design with AI product development",
    category: "AI Roles",
    difficulty: "Intermediate",
    badge: "Trending",
    icon: "sparkles",
  },
  {
    id: "6",
    title: "Prompt Engineer",
    description: "Craft effective prompts for AI models and optimize responses",
    category: "AI Roles",
    difficulty: "Intermediate",
    badge: "Hot",
    icon: "brain",
  },
  {
    id: "7",
    title: "React 19 Features",
    description: "Latest React features including Server Components and Actions",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
  },
  {
    id: "8",
    title: "Next.js 16 Guide",
    description: "Turbopack, React Compiler, and new caching APIs",
    category: "Web Development",
    difficulty: "Advanced",
    badge: "Updated",
    icon: "code",
  },
]

export function CheatsheetGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {cheatsheets.map((sheet) => (
        <CheatsheetCard key={sheet.id} {...sheet} />
      ))}
    </div>
  )
}
