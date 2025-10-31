export interface Challenge {
  id: string
  title: string
  description: string
  difficulty: "Easy" | "Medium" | "Hard"
  points: number
}

export interface CheatsheetContent {
  sections: {
    title: string
    items: string[]
  }[]
  tips: string[]
  resources: {
    title: string
    url: string
  }[]
}

export interface Cheatsheet {
  id: string
  title: string
  description: string
  category: string
  difficulty: "Beginner" | "Intermediate" | "Advanced" | "Expert"
  badge: string | null
  icon: string
  explain: string // Junior-friendly explanation of what this is
  why: string // Why this is important/useful
  content: CheatsheetContent
  challenges: Challenge[]
}

export const cheatsheets: Cheatsheet[] = [
  {
    id: "figma-slots",
    title: "Figma Slots",
    description: "Master the new Slots feature for component flexibility and reusability",
    category: "Figma Features",
    difficulty: "Intermediate",
    badge: "New",
    icon: "layers",
    explain:
      "Slots are like empty containers in your Figma components where you can drop different content. Imagine a picture frame - the frame stays the same, but you can swap out what picture goes inside. That's exactly what slots do for your design components!",
    why: "Slots save you tons of time by letting you create one flexible component instead of dozens of similar ones. For example, instead of making 20 different card designs, you make one card with slots and just swap the content. This keeps your designs consistent and makes updates super easy - change the card once, and all instances update automatically.",
    content: {
      sections: [
        {
          title: "What are Slots?",
          items: [
            "Slots allow you to create flexible component instances with swappable content",
            "Think of slots as placeholders that can accept any layer or component",
            "Perfect for creating reusable card layouts, modals, and complex UI patterns",
            "Slots maintain design consistency while allowing content flexibility",
          ],
        },
        {
          title: "Creating Slots",
          items: [
            "Select a layer inside your component",
            "Right-click and choose 'Add as slot' or use the properties panel",
            "Name your slot descriptively (e.g., 'icon-slot', 'content-slot')",
            "Set default content that appears when the slot is empty",
          ],
        },
        {
          title: "Using Slots",
          items: [
            "Create an instance of your component with slots",
            "Drag any layer into the slot area to replace the default",
            "Swap between different content options easily",
            "Slots can accept components, frames, or any layer type",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Use clear naming conventions for slots (e.g., 'header-slot', 'footer-slot')",
            "Provide meaningful default content as examples",
            "Document slot purposes in component descriptions",
            "Combine slots with variants for maximum flexibility",
          ],
        },
      ],
      tips: [
        "Slots work great with auto-layout for responsive designs",
        "You can nest components with slots inside other slotted components",
        "Use slots to create design system components that adapt to different contexts",
        "Combine slots with component properties for powerful design patterns",
      ],
      resources: [
        { title: "Figma Slots Documentation", url: "https://help.figma.com/hc/en-us/articles/5579474826519" },
        { title: "Slots Tutorial Video", url: "https://www.youtube.com/figma" },
      ],
    },
    challenges: [
      {
        id: "slots-1",
        title: "Create a Card Component with Slots",
        description: "Build a reusable card component with slots for icon, title, description, and action button",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "slots-2",
        title: "Build a Modal System",
        description: "Design a modal component using slots for header, body, and footer content with multiple variants",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "slots-3",
        title: "Advanced Layout System",
        description: "Create a complex dashboard layout using nested slots and auto-layout for responsive behavior",
        difficulty: "Hard",
        points: 30,
      },
    ],
  },
  {
    id: "figma-auto-layout",
    title: "Figma Auto Layout",
    description: "Master responsive design with Auto Layout for flexible, scalable components",
    category: "Figma Features",
    difficulty: "Intermediate",
    badge: "New",
    icon: "layout",
    explain:
      "Auto Layout is Figma's powerful feature that automatically arranges and resizes frames based on their content. Think of it like CSS Flexbox built directly into your design tool.",
    why: "Auto Layout eliminates manual resizing and repositioning, making your designs responsive and easier to maintain. It's essential for creating design systems and components that adapt to different content and screen sizes.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Direction: Horizontal or vertical stacking - Controls how child elements flow (like flex-direction in CSS)",
            "Spacing: Gap between items - Consistent spacing without manual positioning",
            "Padding: Space inside the frame - Creates breathing room around content",
            "Resizing: How items grow/shrink - Controls flexibility of child elements",
            "Alignment: Positioning within the frame - Aligns items along main and cross axis",
          ],
        },
        {
          title: "Essential Shortcuts",
          items: [
            "Shift + A: Add Auto Layout to selection",
            "Option + drag: Adjust spacing between items",
            "Cmd + Option + G: Remove Auto Layout",
            "Shift + drag: Resize with constraints",
            "Option + click spacing: Adjust individual gaps",
          ],
        },
        {
          title: "Advanced Techniques",
          items: [
            "Nested Auto Layouts: Create complex responsive layouts by nesting frames",
            "Absolute positioning: Break items out of the flow when needed",
            "Min/Max width: Set boundaries for responsive behavior",
            "Hug contents: Frame sizes to fit content automatically",
            "Fill container: Items expand to fill available space",
          ],
        },
        {
          title: "Common Patterns",
          items: [
            "Buttons: Horizontal Auto Layout with padding and hug contents",
            "Cards: Vertical Auto Layout with consistent spacing",
            "Navigation bars: Horizontal with space-between alignment",
            "Forms: Vertical stack with consistent gaps",
            "Responsive grids: Nested Auto Layouts with wrap enabled",
          ],
        },
      ],
      tips: [
        "Use 'Hug contents' for buttons and tags that should size to their text",
        "Use 'Fill container' for inputs and containers that should stretch",
        "Nest Auto Layouts to create complex responsive layouts",
        "Use absolute positioning sparingly for overlays and badges",
        "Set min/max constraints to prevent layouts from breaking",
      ],
      resources: [
        { title: "Figma Auto Layout Guide", url: "https://help.figma.com/hc/en-us/articles/360040451373" },
        { title: "Auto Layout Playground", url: "https://www.figma.com/community/file/784448220678228461" },
      ],
    },
    challenges: [
      {
        id: "auto-layout-1",
        title: "Responsive Button Component",
        description: "Create a button that adapts to different text lengths using Auto Layout",
        difficulty: "Easy",
        points: 10,
        answer: [
          "Create a frame and add Auto Layout (Shift + A)",
          "Set direction to Horizontal",
          "Add padding: 12px vertical, 24px horizontal",
          "Set resizing to 'Hug contents' for both width and height",
          "Add text layer inside - button will automatically resize",
        ],
      },
      {
        id: "auto-layout-2",
        title: "Flexible Card Layout",
        description: "Build a card component with image, title, description, and action buttons",
        difficulty: "Medium",
        points: 20,
        answer: [
          "Create main card frame with vertical Auto Layout",
          "Add image at top (fixed height or aspect ratio)",
          "Create content section with vertical Auto Layout, 16px spacing",
          "Add title (hug contents) and description (fill container)",
          "Create button row with horizontal Auto Layout, space-between",
          "Set overall card padding to 24px",
        ],
      },
      {
        id: "auto-layout-3",
        title: "Responsive Navigation Bar",
        description: "Design a nav bar that works across mobile, tablet, and desktop",
        difficulty: "Hard",
        points: 30,
        answer: [
          "Create horizontal Auto Layout frame for nav container",
          "Add logo section (hug contents) on left",
          "Create nav links group with horizontal Auto Layout, 32px spacing",
          "Add CTA button on right (hug contents)",
          "Use 'Space between' alignment for main container",
          "Create mobile variant with vertical Auto Layout and hamburger menu",
          "Use constraints and min/max width for responsive behavior",
        ],
      },
    ],
  },
  {
    id: "figma-variants",
    title: "Figma Variants",
    description: "Create flexible component systems with variants for different states and styles",
    category: "Figma Features",
    difficulty: "Intermediate",
    badge: "New",
    icon: "component",
    explain:
      "Variants let you combine multiple versions of a component into a single, organized component set. Instead of having separate components for each button state, you can have one button component with variants for default, hover, pressed, and disabled states.",
    why: "Variants dramatically simplify your component library by reducing clutter and making it easier to switch between different states and styles. They're essential for building scalable design systems that are easy to maintain and use.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Component Set: Container for all variants - Groups related components together",
            "Properties: Categories like 'State', 'Size', 'Type' - Define how variants differ",
            "Values: Options within properties like 'Default', 'Hover' - Specific variant options",
            "Combinations: Multiple properties create variant matrix - Mix and match properties",
            "Default variant: The starting state when component is inserted",
          ],
        },
        {
          title: "Creating Variants",
          items: [
            "Select multiple components → Right-click → Combine as variants",
            "Add property: Click '+' in properties panel",
            "Rename properties: Click property name to edit",
            "Add values: Create new variants or duplicate existing ones",
            "Organize: Drag variants to reorder in the component set",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Use consistent naming: State, Size, Type, Style",
            "Start with common properties: State (default, hover, pressed, disabled)",
            "Keep variants focused: Don't combine unrelated components",
            "Use boolean properties: For simple on/off states (hasIcon: true/false)",
            "Document variants: Add descriptions to help team members",
          ],
        },
        {
          title: "Advanced Techniques",
          items: [
            "Interactive components: Add hover/press states with variants",
            "Conditional properties: Show/hide properties based on other selections",
            "Nested variants: Use variant components inside other components",
            "Component properties: Expose variant properties to instances",
            "Variant matching: Swap between similar component sets",
          ],
        },
      ],
      tips: [
        "Start simple with 2-3 properties, add more as needed",
        "Use Auto Layout within variants for consistent sizing",
        "Create a 'Default' or 'Primary' variant as the starting point",
        "Group related properties together for better organization",
        "Test all variant combinations to ensure they work correctly",
      ],
      resources: [
        { title: "Figma Variants Guide", url: "https://help.figma.com/hc/en-us/articles/360056440594" },
        { title: "Component Variants Best Practices", url: "https://www.figma.com/best-practices/component-variants/" },
      ],
    },
    challenges: [
      {
        id: "variants-1",
        title: "Button Variant System",
        description: "Create a button component with Size and State variants",
        difficulty: "Easy",
        points: 15,
        answer: [
          "Create 3 button sizes: Small (32px), Medium (40px), Large (48px)",
          "For each size, create 4 states: Default, Hover, Pressed, Disabled",
          "Select all 12 buttons → Combine as variants",
          "Add 'Size' property with values: Small, Medium, Large",
          "Add 'State' property with values: Default, Hover, Pressed, Disabled",
          "Adjust opacity for disabled state, add subtle effects for hover/pressed",
        ],
      },
      {
        id: "variants-2",
        title: "Icon Button System",
        description: "Build an icon button with Type, Size, and State properties",
        difficulty: "Medium",
        points: 25,
        answer: [
          "Create base icon button with Auto Layout",
          "Add Type property: Primary, Secondary, Ghost",
          "Add Size property: Small (32px), Medium (40px), Large (48px)",
          "Add State property: Default, Hover, Pressed, Disabled",
          "Use boolean property 'hasIcon' to show/hide icon",
          "Create all combinations (3 types × 3 sizes × 4 states = 36 variants)",
          "Use consistent spacing and padding across all variants",
        ],
      },
      {
        id: "variants-3",
        title: "Complex Card Component",
        description: "Design a card with Layout, Image, and Action variants",
        difficulty: "Hard",
        points: 35,
        answer: [
          "Create base card with vertical Auto Layout",
          "Add Layout property: Vertical, Horizontal",
          "Add Image property: None, Top, Left, Background",
          "Add Actions property: None, Single, Multiple",
          "Add State property: Default, Hover, Selected",
          "Use conditional logic to show/hide elements based on properties",
          "Ensure all combinations work correctly (test edge cases)",
          "Add interactive component behaviors for hover/selected states",
        ],
      },
    ],
  },
  {
    id: "figma-variables",
    title: "Figma Variables",
    description: "Use variables for design tokens, theming, and dynamic design systems",
    category: "Figma Features",
    difficulty: "Advanced",
    badge: "New",
    icon: "variable",
    explain:
      "Variables are like reusable values that you can use throughout your design. Think of them as nicknames for colors, spacing, or other values. Instead of using '#3B82F6' everywhere, you create a variable called 'primary-color' and use that. When you need to change the color, you update the variable once and it changes everywhere automatically!",
    why: "Variables are the foundation of scalable design systems and enable powerful features like dark mode, responsive spacing, and brand theming. They ensure consistency across your designs and make updates incredibly fast - change one variable and see it update across hundreds of components instantly. This is essential for maintaining large design systems and supporting multiple themes or brands.",
    content: {
      sections: [
        {
          title: "What are Variables?",
          items: [
            "Reusable values for colors, numbers, strings, and booleans",
            "Create design tokens that can be used across your entire file",
            "Enable theming (light/dark mode) and responsive design",
            "Sync with code through design tokens for developer handoff",
          ],
        },
        {
          title: "Variable Types",
          items: [
            "Color: For fills, strokes, and effects",
            "Number: For spacing, sizing, border radius, opacity",
            "String: For text content and labels",
            "Boolean: For showing/hiding elements or toggling states",
          ],
        },
        {
          title: "Creating Variables",
          items: [
            "Open the Variables panel from the right sidebar",
            "Click '+' to create a new variable collection",
            "Add variables and set their values",
            "Organize variables into collections (e.g., Colors, Spacing, Typography)",
          ],
        },
        {
          title: "Using Variables",
          items: [
            "Select an element and click the variable icon next to any property",
            "Choose a variable from the list or search by name",
            "Variables show a purple icon to indicate they're applied",
            "Update the variable value to see changes across all instances",
          ],
        },
        {
          title: "Modes & Theming",
          items: [
            "Create modes within a collection (e.g., Light and Dark)",
            "Set different values for each mode",
            "Switch modes to preview different themes instantly",
            "Apply modes to frames to test different theme combinations",
          ],
        },
      ],
      tips: [
        "Use semantic naming: 'text-primary' instead of 'gray-900'",
        "Create a spacing scale: 4, 8, 12, 16, 24, 32, 48, 64",
        "Set up color primitives first, then semantic colors",
        "Use number variables for consistent border radius and shadows",
        "Document your variable system for team consistency",
      ],
      resources: [
        { title: "Figma Variables Documentation", url: "https://help.figma.com/hc/en-us/articles/15339657135383" },
        { title: "Design Tokens with Variables", url: "https://www.figma.com/community/file/1253443272748493603" },
      ],
    },
    challenges: [
      {
        id: "variables-1",
        title: "Create a Color System",
        description:
          "Build a color variable collection with primitive colors and semantic tokens (primary, secondary, background, text)",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "variables-2",
        title: "Build a Spacing Scale",
        description:
          "Create a number variable collection for spacing with a consistent scale (4px base) and apply it to components",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "variables-3",
        title: "Implement Dark Mode",
        description:
          "Create a color collection with Light and Dark modes, then build components that adapt to both themes",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "figma-dev-mode",
    title: "Figma Dev Mode",
    description: "Bridge design and development with Dev Mode for seamless handoff",
    category: "Figma Features",
    difficulty: "Intermediate",
    badge: "New",
    icon: "code",
    explain:
      "Dev Mode is a special view in Figma designed specifically for developers. It's like having a translator between design and code - it shows developers exactly what they need to build the design, including measurements, colors, code snippets, and component properties. Think of it as the instruction manual that comes with furniture, but for your designs!",
    why: "Dev Mode eliminates the guesswork and back-and-forth between designers and developers. Developers can inspect designs, copy CSS code, see exact spacing and colors, and understand component structure without constantly asking designers for clarification. This speeds up development, reduces errors, and ensures the final product matches the design perfectly.",
    content: {
      sections: [
        {
          title: "What is Dev Mode?",
          items: [
            "A developer-focused view of Figma designs",
            "Shows code snippets, measurements, and design specs",
            "Provides component documentation and properties",
            "Enables better designer-developer collaboration",
          ],
        },
        {
          title: "Key Features",
          items: [
            "Inspect mode: Click any element to see its properties and code",
            "Code snippets: Copy CSS, iOS, or Android code directly",
            "Measurements: See spacing and sizing between elements",
            "Component info: View component properties and variants",
            "Design tokens: Access variables and styles as code",
          ],
        },
        {
          title: "For Designers",
          items: [
            "Mark designs as 'Ready for dev' to signal completion",
            "Add annotations and notes for developers",
            "Link to related documentation or specs",
            "Use sections to organize screens and flows",
          ],
        },
        {
          title: "For Developers",
          items: [
            "Toggle Dev Mode from the top-right corner",
            "Click elements to inspect properties and copy code",
            "Use the Compare feature to see design changes",
            "Mark designs as 'Complete' when implemented",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Use components and variants for consistent code generation",
            "Apply variables for design tokens that sync with code",
            "Name layers clearly - they become class names in code",
            "Add descriptions to components for developer context",
            "Keep designs organized with clear sections and pages",
          ],
        },
      ],
      tips: [
        "Use auto layout for accurate flexbox code generation",
        "Apply variables to generate design token code",
        "Name layers semantically for better code output",
        "Add component descriptions to explain usage and edge cases",
        "Use the 'Ready for dev' status to manage handoff workflow",
      ],
      resources: [
        { title: "Figma Dev Mode Guide", url: "https://help.figma.com/hc/en-us/articles/15023124644247" },
        { title: "Dev Mode Best Practices", url: "https://www.figma.com/best-practices/dev-mode/" },
      ],
    },
    challenges: [
      {
        id: "dev-mode-1",
        title: "Prepare a Component for Dev",
        description:
          "Create a button component with proper naming, auto layout, and variables, then inspect it in Dev Mode",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "dev-mode-2",
        title: "Document a Design System",
        description: "Add descriptions and annotations to a set of components to help developers understand usage",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "dev-mode-3",
        title: "Design Token Handoff",
        description: "Create a complete design token system with variables and generate code snippets for developers",
        difficulty: "Hard",
        points: 30,
      },
    ],
  },
  {
    id: "mcp-server",
    title: "MCP Server Integration",
    description: "Connect Figma with external tools using Model Context Protocol",
    category: "Figma Features",
    difficulty: "Advanced",
    badge: "Beta",
    icon: "plug",
    explain:
      "MCP (Model Context Protocol) is like a translator that helps Figma talk to other tools and services. Think of it as a bridge that connects your design file to the outside world - whether that's pulling in real data from a database, connecting to AI tools, or syncing with your code.",
    why: "MCP lets you work with real, live data in your designs instead of fake placeholder text. This means you can see how your design actually looks with real user names, product prices, or content. It also enables powerful automation - like automatically updating design tokens in your code when you change colors in Figma, or using AI to generate design variations.",
    content: {
      sections: [
        {
          title: "What is MCP?",
          items: [
            "Model Context Protocol enables Figma to communicate with external AI models and tools",
            "Allows real-time data integration from APIs and databases",
            "Enables AI-powered design automation and intelligent suggestions",
            "Bridge between Figma and your development workflow",
          ],
        },
        {
          title: "Setting Up MCP Server",
          items: [
            "Install the MCP Server plugin from Figma Community",
            "Configure your server endpoint and authentication",
            "Define data schemas for your design tokens and components",
            "Test connection with sample requests",
          ],
        },
        {
          title: "Use Cases",
          items: [
            "Sync design tokens with your codebase automatically",
            "Generate component variations using AI",
            "Pull real data into your designs for realistic prototypes",
            "Automate repetitive design tasks with custom scripts",
          ],
        },
        {
          title: "API Integration",
          items: [
            "Use REST or GraphQL endpoints to fetch data",
            "Transform API responses into Figma-compatible formats",
            "Handle authentication and rate limiting",
            "Implement error handling and fallback states",
          ],
        },
      ],
      tips: [
        "Start with read-only integrations before implementing write operations",
        "Use environment variables for sensitive API keys",
        "Implement caching to reduce API calls and improve performance",
        "Document your MCP setup for team collaboration",
      ],
      resources: [
        { title: "MCP Protocol Specification", url: "https://modelcontextprotocol.io" },
        { title: "Figma Plugin API", url: "https://www.figma.com/plugin-docs/" },
      ],
    },
    challenges: [
      {
        id: "mcp-1",
        title: "Connect to a REST API",
        description: "Set up MCP to fetch user data from a public API and display it in your Figma design",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "mcp-2",
        title: "Design Token Sync",
        description: "Create a bidirectional sync between Figma variables and your design token JSON file",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "mcp-3",
        title: "AI-Powered Component Generator",
        description: "Build an MCP integration that uses AI to generate component variations based on prompts",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "figma-collections",
    title: "Figma Collections",
    description: "Organize and manage design tokens with the new Collections system",
    category: "Figma Features",
    difficulty: "Beginner",
    badge: "New",
    icon: "database",
    explain:
      "Collections in Figma are like organized folders for your design variables, such as colors, numbers, or text styles. They allow you to manage different themes (like light and dark modes) and share them across your design files.",
    why: "Collections bring a much-needed structure to design tokens, making them easier to manage, scale, and use consistently. They enable advanced features like theming and create a single source of truth for design elements, streamlining collaboration between designers and developers.",
    content: {
      sections: [
        {
          title: "Understanding Collections",
          items: [
            "Collections are organized groups of variables (colors, numbers, strings, booleans)",
            "Replace the old styles system with more flexibility and power",
            "Support modes for themes (light/dark), brands, and responsive breakpoints",
            "Can be published and shared across files like components",
          ],
        },
        {
          title: "Creating Collections",
          items: [
            "Open the Variables panel (right sidebar)",
            "Click '+' to create a new collection",
            "Add variables: colors, numbers, strings, or booleans",
            "Organize variables into groups for better structure",
          ],
        },
        {
          title: "Working with Modes",
          items: [
            "Add modes to collections (e.g., Light/Dark, Mobile/Desktop)",
            "Define different values for each mode",
            "Switch between modes to preview designs",
            "Apply modes to frames or entire pages",
          ],
        },
        {
          title: "Publishing Collections",
          items: [
            "Publish collections to make them available across files",
            "Team members can subscribe to published collections",
            "Updates propagate automatically to subscribed files",
            "Version control for design token changes",
          ],
        },
      ],
      tips: [
        "Use semantic naming: primary, secondary, accent instead of blue, red, green",
        "Create separate collections for colors, spacing, typography, and effects",
        "Document your token naming conventions for team consistency",
        "Use aliases to reference other variables for easier maintenance",
      ],
      resources: [
        { title: "Variables and Collections Guide", url: "https://help.figma.com/hc/en-us/articles/15339657135383" },
        { title: "Design Tokens Best Practices", url: "https://www.figma.com/best-practices/" },
      ],
    },
    challenges: [
      {
        id: "collections-1",
        title: "Build a Color System",
        description:
          "Create a comprehensive color collection with light and dark modes including primary, secondary, and semantic colors",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "collections-2",
        title: "Multi-Brand Design System",
        description: "Set up collections with modes for 3 different brand themes that can be switched instantly",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "collections-3",
        title: "Responsive Token System",
        description:
          "Create a complete design token system with responsive modes (mobile, tablet, desktop) for spacing and typography",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "plugin-development",
    title: "Plugin Development",
    description: "Build custom Figma plugins with the latest API features",
    category: "Figma Features",
    difficulty: "Advanced",
    badge: null,
    icon: "code",
    explain:
      "Plugin development in Figma lets you extend its functionality by creating custom tools and features using code. You can build anything from simple text manipulation tools to complex integrations with other services.",
    why: "Plugins can automate repetitive tasks, integrate with external workflows, and add unique features not available in Figma out-of-the-box. This boosts productivity, enables specialized workflows, and allows for deeper customization of the design environment.",
    content: {
      sections: [
        {
          title: "Getting Started",
          items: [
            "Set up development environment with Node.js and TypeScript",
            "Use Figma Plugin API to access design data",
            "Understand the plugin sandbox and security model",
            "Learn the difference between UI and main thread execution",
          ],
        },
        {
          title: "Plugin Architecture",
          items: [
            "Main thread (code.ts): Access to Figma API, no DOM access",
            "UI thread (ui.html): Standard web technologies, no Figma API",
            "Communication via postMessage between threads",
            "Async operations and promise handling",
          ],
        },
        {
          title: "Common Plugin Patterns",
          items: [
            "Reading and modifying layer properties",
            "Creating new nodes and components",
            "Working with selections and user interactions",
            "Implementing settings and persistent storage",
          ],
        },
        {
          title: "Publishing Plugins",
          items: [
            "Test thoroughly with different file types",
            "Create compelling plugin icon and description",
            "Submit to Figma Community for review",
            "Maintain and update based on user feedback",
          ],
        },
      ],
      tips: [
        "Use TypeScript for better type safety and autocomplete",
        "Implement proper error handling for edge cases",
        "Optimize performance for large files with many nodes",
        "Follow Figma's plugin guidelines for better approval chances",
      ],
      resources: [
        { title: "Plugin API Documentation", url: "https://www.figma.com/plugin-docs/" },
        { title: "Plugin Samples", url: "https://github.com/figma/plugin-samples" },
      ],
    },
    challenges: [
      {
        id: "plugin-1",
        title: "Hello World Plugin",
        description: "Create your first plugin that displays selected layer names in a custom UI",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "plugin-2",
        title: "Batch Rename Tool",
        description: "Build a plugin that renames multiple layers based on patterns and rules",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "plugin-3",
        title: "Design Linter",
        description:
          "Create a comprehensive plugin that checks designs for accessibility, consistency, and best practices",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "ai-ux-designer",
    title: "AI UX Designer",
    description: "Emerging role combining UX design with AI product development",
    category: "AI Roles",
    difficulty: "Intermediate",
    badge: "Trending",
    icon: "sparkles",
    explain:
      "An AI UX Designer focuses on creating user-friendly experiences for products powered by artificial intelligence. They bridge the gap between complex AI capabilities and how people naturally interact with technology.",
    why: "As AI becomes more integrated into products, ensuring intuitive and ethical user experiences is crucial. AI UX Designers help users understand and trust AI, manage expectations, and benefit from its capabilities without being overwhelmed or misled.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Design user experiences for AI-powered products and features",
            "Understand AI capabilities and limitations to set user expectations",
            "Create interfaces for complex AI interactions (chat, generation, recommendations)",
            "Balance automation with user control and transparency",
          ],
        },
        {
          title: "Key Skills",
          items: [
            "Traditional UX design principles and methodologies",
            "Understanding of machine learning and AI concepts",
            "Prompt design and conversation flow design",
            "Data visualization for AI insights and explanations",
          ],
        },
        {
          title: "Design Patterns",
          items: [
            "Progressive disclosure for AI suggestions",
            "Feedback loops for model improvement",
            "Confidence indicators and uncertainty communication",
            "Fallback states and error handling for AI failures",
          ],
        },
        {
          title: "Ethical Considerations",
          items: [
            "Transparency about AI usage and limitations",
            "Bias detection and mitigation in AI outputs",
            "Privacy and data usage communication",
            "Accessibility for AI-powered features",
          ],
        },
      ],
      tips: [
        "Always provide manual overrides for AI decisions",
        "Show confidence levels to help users trust AI outputs",
        "Design for AI failures gracefully with helpful fallbacks",
        "Test with diverse user groups to identify bias issues",
      ],
      resources: [
        { title: "AI Design Patterns", url: "https://pair.withgoogle.com/" },
        {
          title: "Human-AI Interaction Guidelines",
          url: "https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/",
        },
      ],
    },
    challenges: [
      {
        id: "ai-ux-1",
        title: "Design an AI Chat Interface",
        description: "Create a conversational UI with proper loading states, error handling, and suggestion chips",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "ai-ux-2",
        title: "AI Recommendation System",
        description: "Design a product recommendation interface that explains AI reasoning and allows user feedback",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "ai-ux-3",
        title: "Ethical AI Dashboard",
        description: "Create a comprehensive dashboard showing AI model performance, bias metrics, and user feedback",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "ai-experience-designer",
    title: "AI Experience Designer (AIXD)",
    description: "Design the relationship between humans and AI systems",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Emerging",
    icon: "sparkles",
    explain:
      "An AI Experience Designer focuses on designing how humans and AI interact and collaborate. They think about the personality, tone, and behavior of AI systems - making sure AI feels helpful and trustworthy, not manipulative or confusing. It's like being a relationship counselor between people and technology.",
    why: "As AI becomes more prevalent, we need designers who understand both human psychology and AI capabilities. AIXD ensures AI systems feel natural, build trust, and enhance human abilities rather than replace them. They prevent AI from feeling creepy, unpredictable, or untrustworthy - critical for user adoption and satisfaction.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Design the relationship and interaction patterns between humans and AI",
            "Define AI personality, tone, and behavioral patterns",
            "Balance AI initiative with user control and agency",
            "Create trust through transparency and predictability",
          ],
        },
        {
          title: "Key Responsibilities",
          items: [
            "How does the AI respond to user tone or emotion?",
            "When should the AI take initiative vs. wait for input?",
            "How do we make users feel they're collaborating, not being manipulated?",
            "Design for personality, trust, and transparency in AI interactions",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Psychology and behavioral science understanding",
            "AI capabilities and limitations knowledge",
            "Conversation design and dialogue systems",
            "Emotional intelligence and empathy mapping",
            "Trust and transparency design patterns",
          ],
        },
        {
          title: "Design Considerations",
          items: [
            "AI personality: Helpful, professional, friendly, or neutral?",
            "Proactivity: When should AI suggest vs. wait for requests?",
            "Transparency: How to explain AI reasoning and confidence?",
            "Control: Ensuring users feel in charge, not controlled",
            "Error recovery: How AI handles mistakes gracefully",
          ],
        },
      ],
      tips: [
        "Always give users control to override AI decisions",
        "Design AI personality to match brand and user expectations",
        "Show AI confidence levels to build appropriate trust",
        "Provide clear explanations for AI recommendations",
        "Test with diverse users to identify trust and comfort issues",
      ],
      resources: [
        { title: "AI Design Patterns", url: "https://pair.withgoogle.com/" },
        { title: "Designing Human-AI Experiences", url: "https://www.nngroup.com/articles/ai-ux/" },
      ],
    },
    challenges: [
      {
        id: "aixd-1",
        title: "Design AI Personality",
        description:
          "Create a personality guide for an AI assistant including tone, language style, and behavioral rules",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "aixd-2",
        title: "Trust-Building Interface",
        description: "Design an interface that shows AI reasoning, confidence levels, and allows user feedback",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "aixd-3",
        title: "Proactive AI System",
        description: "Design when and how an AI should proactively offer help without being intrusive",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "conversational-ux-architect",
    title: "Conversational UX Architect",
    description: "Design multimodal conversational interfaces with emotional intelligence",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Emerging",
    icon: "message-square",
    explain:
      "A Conversational UX Architect designs how AI systems communicate through voice, chat, and gestures. They go beyond simple chatbot flows to create natural, context-aware conversations that feel human. Think of them as scriptwriters and directors for AI conversations, making sure every interaction feels smooth and natural.",
    why: "As voice assistants and chatbots become mainstream, we need experts who can design conversations that feel natural and helpful. Poor conversational design leads to frustration and abandonment. Conversational UX Architects ensure AI understands context, responds appropriately to emotions, and handles complex multi-turn conversations gracefully.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Design natural language interfaces across voice, chat, and AR gestures",
            "Create dialogue flows that feel human and contextually aware",
            "Tune AI for tone, context awareness, and emotional intelligence",
            "Bridge writing, psychology, and design disciplines",
          ],
        },
        {
          title: "Key Responsibilities",
          items: [
            "Shape multimodal system conversations (voice, chat, gestures)",
            "Design dialogue models for tone and emotional intelligence",
            "Create conversation flows that handle context and interruptions",
            "Write prompts and responses that feel natural and helpful",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Conversation design and dialogue systems",
            "Natural language processing (NLP) understanding",
            "UX writing and microcopy expertise",
            "Voice user interface (VUI) design",
            "Context modeling and state management",
          ],
        },
        {
          title: "Design Patterns",
          items: [
            "Greeting and onboarding flows",
            "Context switching and conversation repair",
            "Confirmation and disambiguation strategies",
            "Error handling and fallback responses",
            "Multi-turn conversation management",
          ],
        },
      ],
      tips: [
        "Design for conversation repair - users will go off-script",
        "Use progressive disclosure to avoid overwhelming users",
        "Provide quick reply options to guide conversations",
        "Test with real users speaking naturally, not reading scripts",
        "Design for different contexts: hands-free, noisy environments, etc.",
      ],
      resources: [
        { title: "Conversation Design Guide", url: "https://designguidelines.withgoogle.com/conversation/" },
        { title: "Voice User Interface Design", url: "https://www.nngroup.com/articles/voice-first/" },
      ],
    },
    challenges: [
      {
        id: "conv-ux-1",
        title: "Design a Voice Onboarding",
        description: "Create a voice-first onboarding flow for a smart home device with error handling",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "conv-ux-2",
        title: "Multi-Turn Conversation",
        description: "Design a complex conversation flow for booking a flight with context switching and confirmations",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "conv-ux-3",
        title: "Emotional Intelligence System",
        description:
          "Create conversation patterns that detect and respond appropriately to user frustration or confusion",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "ai-interaction-pattern-curator",
    title: "AI Interaction Pattern Curator",
    description: "Document and standardize best practices for AI-driven interfaces",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Emerging",
    icon: "library",
    explain:
      "An AI Interaction Pattern Curator is like a librarian for AI design patterns. They collect, test, and document the best ways to design AI interfaces - creating a playbook that teams can follow. They answer questions like 'How should AI explain its reasoning?' or 'What's the best way to show uncertainty?' so designers don't have to reinvent the wheel.",
    why: "AI interfaces are new territory, and teams are making the same mistakes repeatedly. Pattern Curators save time and improve quality by documenting proven solutions to common AI UX challenges. They create consistency across products and help teams avoid known pitfalls, making AI interfaces more predictable and user-friendly.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Train and standardize best practices for AI-driven interfaces",
            "Document and test interaction patterns for AI systems",
            "Create design system guidelines for adaptive interfaces",
            "Maintain pattern libraries for AI UX",
          ],
        },
        {
          title: "Key Questions They Answer",
          items: [
            "How should an AI explain its reasoning?",
            "What's a good fallback when AI doesn't know something?",
            "How do you visually show uncertainty or confidence?",
            "When should AI ask for clarification vs. make assumptions?",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Design systems and pattern library management",
            "AI/ML understanding for pattern applicability",
            "User research and usability testing",
            "Documentation and technical writing",
            "Cross-functional collaboration",
          ],
        },
        {
          title: "Pattern Categories",
          items: [
            "Explainability: How AI shows its reasoning",
            "Uncertainty: Displaying confidence and doubt",
            "Feedback: Collecting user corrections and preferences",
            "Control: User overrides and customization",
            "Errors: Graceful degradation and recovery",
          ],
        },
      ],
      tips: [
        "Test patterns with real users before documenting",
        "Include code examples and Figma components for patterns",
        "Document when to use each pattern and when not to",
        "Keep patterns updated as AI capabilities evolve",
        "Collaborate with engineers to ensure patterns are feasible",
      ],
      resources: [
        { title: "AI Design Patterns", url: "https://pair.withgoogle.com/guidebook/" },
        {
          title: "Human-AI Guidelines",
          url: "https://www.microsoft.com/en-us/research/project/guidelines-for-human-ai-interaction/",
        },
      ],
    },
    challenges: [
      {
        id: "pattern-curator-1",
        title: "Document Confidence Patterns",
        description: "Create a pattern library showing 5 different ways to display AI confidence levels with examples",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "pattern-curator-2",
        title: "Build an Explainability System",
        description: "Design and document patterns for explaining AI decisions at different complexity levels",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "pattern-curator-3",
        title: "Create an AI Design System",
        description: "Build a comprehensive pattern library for AI interfaces including components and guidelines",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "data-driven-ux-strategist",
    title: "Data-Driven UX Strategist",
    description: "Translate behavioral data and AI insights into human-centered product decisions",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Emerging",
    icon: "trending-up",
    explain:
      "A Data-Driven UX Strategist combines user research with data science to make smarter product decisions. They use AI analytics tools to understand not just what users do, but why they do it. Think of them as detectives who use data clues to solve user experience mysteries and predict what users will need next.",
    why: "Traditional UX relies on intuition and small user studies. Data-Driven UX Strategists use AI to analyze millions of interactions, finding patterns humans would miss. They can predict user needs, identify friction points automatically, and measure the real impact of design changes - making product decisions faster and more accurate.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Translate behavioral data and model outputs into UX decisions",
            "Use AI analytics to understand user motivations and patterns",
            "Combine quantitative data with qualitative insights",
            "Drive product strategy with real-time predictive modeling",
          ],
        },
        {
          title: "Key Responsibilities",
          items: [
            "Analyze user behavior data to identify patterns and opportunities",
            "Use AI tools to predict user needs and preferences",
            "Run A/B tests and interpret results for design decisions",
            "Create data-informed user personas and journey maps",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Data analysis and statistical thinking",
            "UX research methodologies",
            "AI/ML analytics tools (Amplitude, Mixpanel, etc.)",
            "A/B testing and experimentation",
            "Data visualization and storytelling",
          ],
        },
        {
          title: "Tools & Techniques",
          items: [
            "Behavioral analytics platforms",
            "Predictive modeling and forecasting",
            "Cohort analysis and segmentation",
            "Funnel analysis and conversion optimization",
            "Heatmaps and session recordings",
          ],
        },
      ],
      tips: [
        "Combine quantitative data with qualitative research for full picture",
        "Look for patterns across segments, not just averages",
        "Use predictive models to test hypotheses before building",
        "Visualize data in ways non-technical stakeholders understand",
        "Always validate data insights with real user feedback",
      ],
      resources: [
        { title: "Data-Driven UX", url: "https://www.nngroup.com/articles/analytics-user-experience/" },
        { title: "UX Metrics", url: "https://www.uxmetrics.com/" },
      ],
    },
    challenges: [
      {
        id: "data-ux-1",
        title: "Analyze User Behavior",
        description: "Use analytics data to identify drop-off points in a user flow and propose solutions",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "data-ux-2",
        title: "Build Predictive Personas",
        description: "Create data-driven personas using clustering analysis and behavioral patterns",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "data-ux-3",
        title: "Design an Experiment",
        description: "Plan and analyze an A/B test to optimize a key conversion metric",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "generative-design-technologist",
    title: "Generative Design Technologist",
    description: "Blend AI tools with design intuition to generate and refine UI variations",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Emerging",
    icon: "wand",
    explain:
      "A Generative Design Technologist uses AI tools like Midjourney and code to generate hundreds of design variations automatically, then uses human creativity to refine the best ones. They're part creative director, part prompt engineer, part developer - using AI as a creative partner to explore design possibilities faster than ever before.",
    why: "Generative AI can create design variations in seconds that would take humans days. Generative Design Technologists harness this power while applying human judgment to select and refine the best options. This speeds up exploration, helps teams consider more possibilities, and frees designers to focus on strategy and refinement rather than repetitive tasks.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Use AI tools to generate design variations at scale",
            "Blend Figma, Midjourney, and code for rapid prototyping",
            "Apply human intuition to refine AI-generated designs",
            "Part creative director, part prompt engineer, part developer",
          ],
        },
        {
          title: "Key Responsibilities",
          items: [
            "Generate hundreds of layout and component variations with AI",
            "Write effective prompts for design generation tools",
            "Evaluate and refine AI outputs with design principles",
            "Integrate AI-generated assets into design systems",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Prompt engineering for visual generation",
            "Design fundamentals and visual critique",
            "Front-end development (HTML, CSS, React)",
            "AI image generation tools (Midjourney, DALL-E, Stable Diffusion)",
            "Design tools (Figma, Sketch, Adobe Creative Suite)",
          ],
        },
        {
          title: "Tools & Workflow",
          items: [
            "Midjourney/DALL-E for image and UI generation",
            "ChatGPT/Claude for code and layout generation",
            "Figma plugins for AI-assisted design",
            "Version control for managing design variations",
            "A/B testing to validate generated designs",
          ],
        },
      ],
      tips: [
        "Start with clear design briefs before generating variations",
        "Use AI for exploration, human judgment for selection",
        "Iterate on prompts to get closer to desired outcomes",
        "Combine multiple AI tools for best results",
        "Always refine AI outputs - they're starting points, not final designs",
      ],
      resources: [
        { title: "Prompt Engineering for Designers", url: "https://www.learnprompting.org/" },
        { title: "AI Design Tools", url: "https://www.futuretools.io/categories/design-assistant" },
      ],
    },
    challenges: [
      {
        id: "gen-design-1",
        title: "Generate UI Variations",
        description: "Use AI to generate 10 different hero section layouts, then refine the best one",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "gen-design-2",
        title: "AI-Assisted Component Library",
        description: "Create a button component system using AI generation and manual refinement",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "gen-design-3",
        title: "Generative Design System",
        description: "Build a complete design system using AI generation for initial concepts and human curation",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "ethical-ux-designer",
    title: "Ethical UX Designer / AI Behavior Specialist",
    description: "Ensure AI systems behave responsibly, fairly, and transparently",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Critical",
    icon: "shield",
    explain:
      "An Ethical UX Designer makes sure AI systems are fair, safe, and respectful of users. They're like the conscience of AI products, asking tough questions: 'Is this AI biased?', 'Are we being transparent about data use?', 'Could this harm vulnerable users?' They design safeguards and ensure AI behaves responsibly.",
    why: "AI can perpetuate biases, invade privacy, and make decisions that affect people's lives. Ethical UX Designers prevent these harms by designing for fairness, transparency, and user safety from the start. They're essential for building trust, avoiding legal issues, and ensuring AI benefits everyone - not just some people.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Ensure AI systems behave responsibly and ethically",
            "Design for fairness, interpretability, consent, and safety",
            "Identify and mitigate bias in AI systems",
            "Collaborate with legal and data ethics teams",
          ],
        },
        {
          title: "Key Responsibilities",
          items: [
            "Audit AI systems for bias and fairness issues",
            "Design transparent interfaces that explain AI decisions",
            "Ensure informed consent for data collection and AI use",
            "Create safeguards for vulnerable users and edge cases",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "AI ethics and responsible AI principles",
            "Bias detection and mitigation strategies",
            "Privacy and data protection (GDPR, CCPA)",
            "Accessibility and inclusive design",
            "Risk assessment and safety design",
          ],
        },
        {
          title: "Ethical Principles",
          items: [
            "Fairness: AI treats all users equitably",
            "Transparency: Users understand how AI works",
            "Privacy: User data is protected and used responsibly",
            "Safety: AI prevents harm and has appropriate safeguards",
            "Accountability: Clear responsibility for AI decisions",
          ],
        },
      ],
      tips: [
        "Test AI with diverse user groups to identify bias",
        "Always provide opt-out options for AI features",
        "Explain data usage in clear, simple language",
        "Design for worst-case scenarios and edge cases",
        "Collaborate with ethicists, lawyers, and diverse stakeholders",
      ],
      resources: [
        { title: "Responsible AI Practices", url: "https://ai.google/responsibility/responsible-ai-practices/" },
        {
          title: "Ethics Guidelines for Trustworthy AI",
          url: "https://digital-strategy.ec.europa.eu/en/library/ethics-guidelines-trustworthy-ai",
        },
      ],
    },
    challenges: [
      {
        id: "ethical-ux-1",
        title: "Bias Audit",
        description: "Audit an AI recommendation system for potential biases and propose mitigation strategies",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "ethical-ux-2",
        title: "Transparent AI Interface",
        description:
          "Design an interface that clearly explains AI decisions and allows users to understand and challenge them",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "ethical-ux-3",
        title: "Privacy-First AI System",
        description: "Design an AI feature with privacy by design, including consent flows and data controls",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "adaptive-interface-orchestrator",
    title: "Adaptive Interface Orchestrator",
    description: "Design interfaces that dynamically adapt to user context and state",
    category: "AI Roles",
    difficulty: "Expert",
    badge: "Emerging",
    icon: "zap",
    explain:
      "An Adaptive Interface Orchestrator designs interfaces that change based on who you are and what you're doing. Like a smart thermostat that adjusts temperature based on your preferences and the weather, these interfaces adapt to your attention level, stress, device, and context. They make experiences feel personalized without being creepy.",
    why: "One-size-fits-all interfaces don't work for everyone. Adaptive interfaces can simplify for beginners, provide shortcuts for experts, adjust for accessibility needs, and respond to user state (focused, distracted, stressed). This creates more efficient, comfortable, and personalized experiences - but requires careful design to avoid feeling invasive or unpredictable.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Design interfaces that change dynamically based on user context",
            "Orchestrate adaptive experiences using attention, emotion, biometrics",
            "Balance personalization with predictability and user control",
            "Create systems that feel personal without being creepy",
          ],
        },
        {
          title: "Key Questions",
          items: [
            "How should the dashboard look when a user's focus drops?",
            "What if the user's stress level spikes?",
            "How do we adapt for different devices and contexts?",
            "When should the interface simplify vs. show more options?",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Context-aware design and personalization",
            "Behavioral psychology and cognitive load",
            "Machine learning for user modeling",
            "Accessibility and inclusive design",
            "Privacy and ethical personalization",
          ],
        },
        {
          title: "Adaptation Triggers",
          items: [
            "User expertise level (beginner, intermediate, expert)",
            "Attention and focus (distracted, focused, multitasking)",
            "Emotional state (calm, stressed, frustrated)",
            "Device and environment (mobile, desktop, noisy, quiet)",
            "Time and usage patterns (morning, evening, frequent, rare)",
          ],
        },
      ],
      tips: [
        "Always provide manual controls to override adaptive behavior",
        "Make adaptations gradual and predictable, not jarring",
        "Explain why the interface adapted to build user trust",
        "Test with diverse users in different contexts and states",
        "Design fallbacks for when context detection fails",
      ],
      resources: [
        { title: "Adaptive Interfaces", url: "https://www.nngroup.com/articles/adaptive-interfaces/" },
        { title: "Context-Aware Design", url: "https://www.smashingmagazine.com/2021/03/context-aware-design/" },
      ],
    },
    challenges: [
      {
        id: "adaptive-1",
        title: "Expertise-Based Adaptation",
        description: "Design an interface that simplifies for beginners and provides advanced options for experts",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "adaptive-2",
        title: "Attention-Aware Dashboard",
        description: "Create a dashboard that adapts its information density based on user focus and attention",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "adaptive-3",
        title: "Context-Aware Mobile App",
        description: "Design an app that adapts to location, time of day, and user activity patterns",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "prompt-interaction-designer",
    title: "Prompt Interaction Designer",
    description: "Design meta-interfaces where users co-create with AI through prompts",
    category: "AI Roles",
    difficulty: "Advanced",
    badge: "Emerging",
    icon: "edit",
    explain:
      "A Prompt Interaction Designer creates interfaces where users work with AI through natural language prompts. They design how users ask AI for help, how AI responds, and how the conversation flows. Think of them as designing the collaboration space between humans and AI - making it easy for anyone to harness AI power without being a prompt engineering expert.",
    why: "Prompt-based AI tools like ChatGPT and Notion AI are powerful but can be intimidating. Prompt Interaction Designers make these tools accessible by designing helpful interfaces, suggesting good prompts, and making AI outputs predictable and useful. They bridge the gap between AI capabilities and everyday users who just want to get things done.",
    content: {
      sections: [
        {
          title: "Role Overview",
          items: [
            "Bridge between design and LLM-based AI tools",
            "Design meta-interfaces for AI co-creation",
            "Make AI outputs predictable, useful, and on-brand",
            "Create prompt libraries and suggestion systems",
          ],
        },
        {
          title: "Key Responsibilities",
          items: [
            "Design prompt input interfaces and suggestion systems",
            "Create prompt templates for common use cases",
            "Ensure AI outputs match brand voice and quality standards",
            "Design iteration and refinement flows for AI outputs",
          ],
        },
        {
          title: "Core Skills",
          items: [
            "Prompt engineering and LLM understanding",
            "UX writing and content design",
            "Interaction design and user flows",
            "AI capabilities and limitations knowledge",
            "Brand voice and content strategy",
          ],
        },
        {
          title: "Design Patterns",
          items: [
            "Prompt suggestions and templates",
            "Progressive refinement (start simple, add details)",
            "Example-based prompting (show, don't tell)",
            "Output controls (length, tone, format)",
            "Iteration and regeneration flows",
          ],
        },
      ],
      tips: [
        "Provide prompt examples and templates for common tasks",
        "Use progressive disclosure - start simple, offer advanced options",
        "Show users how to refine prompts for better results",
        "Design for iteration - users rarely get it right first time",
        "Make AI outputs editable and refinable",
      ],
      resources: [
        { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/" },
        { title: "Designing AI Interfaces", url: "https://www.nngroup.com/articles/ai-interfaces/" },
      ],
    },
    challenges: [
      {
        id: "prompt-design-1",
        title: "Design a Prompt Library",
        description: "Create a library of prompt templates for common writing tasks with examples",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "prompt-design-2",
        title: "Build a Refinement Flow",
        description: "Design an interface for iteratively refining AI outputs through follow-up prompts",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "prompt-design-3",
        title: "AI Co-Creation Tool",
        description:
          "Design a complete interface for co-creating content with AI, including prompts, outputs, and editing",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "prompt-engineer",
    title: "Prompt Engineer",
    description: "Craft effective prompts for AI models and optimize responses",
    category: "AI Roles",
    difficulty: "Intermediate",
    badge: "Hot",
    icon: "brain",
    explain:
      "A Prompt Engineer is someone who specializes in crafting effective instructions (prompts) for AI models, like ChatGPT, to get the best possible results. They understand how AI interprets language and how to guide it.",
    why: "The quality of an AI's output is directly tied to the quality of the prompt. Prompt Engineers ensure that AI tools can be used effectively for tasks like writing, coding, data analysis, and more, by making the AI understand complex instructions and constraints.",
    content: {
      sections: [
        {
          title: "Fundamentals",
          items: [
            "Understand how language models process and generate text",
            "Learn prompt structure: context, instruction, examples, constraints",
            "Master few-shot learning and in-context examples",
            "Recognize model capabilities and limitations",
          ],
        },
        {
          title: "Prompt Techniques",
          items: [
            "Zero-shot: Direct instructions without examples",
            "Few-shot: Provide examples to guide model behavior",
            "Chain-of-thought: Break complex tasks into reasoning steps",
            "Role-playing: Assign personas for specific expertise",
          ],
        },
        {
          title: "Optimization Strategies",
          items: [
            "Iterate and test prompts with diverse inputs",
            "Use clear, specific language and avoid ambiguity",
            "Add constraints to prevent unwanted outputs",
            "Balance prompt length with model context limits",
          ],
        },
        {
          title: "Advanced Patterns",
          items: [
            "Prompt chaining for multi-step workflows",
            "Self-consistency for improved accuracy",
            "Retrieval-augmented generation (RAG) integration",
            "Fine-tuning vs prompt engineering trade-offs",
          ],
        },
      ],
      tips: [
        "Start simple and add complexity only when needed",
        "Test prompts with edge cases and unexpected inputs",
        "Document successful prompt patterns for reuse",
        "Monitor and analyze prompt performance metrics",
      ],
      resources: [
        { title: "Prompt Engineering Guide", url: "https://www.promptingguide.ai/" },
        { title: "OpenAI Best Practices", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
      ],
    },
    challenges: [
      {
        id: "prompt-1",
        title: "Classification Prompt",
        description: "Create a prompt that accurately classifies customer support tickets into categories",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "prompt-2",
        title: "Code Generation Prompt",
        description: "Design a prompt that generates production-ready React components with proper TypeScript types",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "prompt-3",
        title: "Multi-Step Reasoning",
        description: "Build a chain-of-thought prompt system that solves complex math word problems step-by-step",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "react-19",
    title: "React 19 Features",
    description: "Latest React features including Server Components and Actions",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "React 19 introduces significant new features like Server Components and Server Actions that allow for more efficient rendering and data handling directly on the server, reducing client-side JavaScript and improving performance.",
    why: "These features enable building faster, more performant React applications by shifting computation to the server. Server Components reduce bundle sizes, Server Actions simplify mutations, and new hooks enhance UI responsiveness, leading to better user experiences and developer productivity.",
    content: {
      sections: [
        {
          title: "Server Components",
          items: [
            "Components that render on the server and send HTML to client",
            "Zero JavaScript bundle size for server components",
            "Direct database access without API routes",
            "Automatic code splitting and lazy loading",
          ],
        },
        {
          title: "Server Actions",
          items: [
            "Functions that run on the server, called from client components",
            "Use 'use server' directive to mark server functions",
            "Automatic serialization of arguments and return values",
            "Built-in form handling with progressive enhancement",
          ],
        },
        {
          title: "New Hooks",
          items: [
            "useFormStatus: Track form submission state",
            "useFormState: Manage form state with server actions",
            "useOptimistic: Optimistic UI updates",
            "use: Unwrap promises and context in render",
          ],
        },
        {
          title: "Improvements",
          items: [
            "Automatic batching for all updates",
            "Improved Suspense with streaming SSR",
            "Better error boundaries and error handling",
            "Enhanced TypeScript support",
          ],
        },
      ],
      tips: [
        "Use Server Components by default, Client Components when needed",
        "Keep client components small and focused on interactivity",
        "Leverage Server Actions for mutations instead of API routes",
        "Use Suspense boundaries for better loading states",
      ],
      resources: [
        { title: "React 19 Documentation", url: "https://react.dev/" },
        { title: "Server Components RFC", url: "https://github.com/reactjs/rfcs" },
      ],
    },
    challenges: [
      {
        id: "react-1",
        title: "Server Component Data Fetching",
        description: "Build a blog post list using Server Components with direct database queries",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "react-2",
        title: "Form with Server Actions",
        description: "Create a contact form using Server Actions with validation and error handling",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "react-3",
        title: "Optimistic UI Updates",
        description: "Implement a todo app with optimistic updates using useOptimistic hook",
        difficulty: "Medium",
        points: 25,
      },
    ],
  },
  {
    id: "nextjs-16",
    title: "Next.js 16 Guide",
    description: "Turbopack, React Compiler, and new caching APIs",
    category: "Web Development",
    difficulty: "Advanced",
    badge: "Updated",
    icon: "code",
    explain:
      "Next.js 16 is a major release that brings a new Rust-based bundler called Turbopack, the React Compiler for automatic optimization, and powerful new caching APIs to enhance performance and developer experience.",
    why: "Turbopack promises significantly faster build times. The React Compiler optimizes components automatically, reducing manual effort and improving runtime performance. New caching APIs provide more control over data fetching and caching strategies, leading to more efficient and scalable applications.",
    content: {
      sections: [
        {
          title: "Turbopack",
          items: [
            "Rust-based bundler, 700x faster than Webpack",
            "Incremental compilation for instant updates",
            "Built-in support for TypeScript, JSX, and CSS",
            "Now stable and default in Next.js 16",
          ],
        },
        {
          title: "React Compiler",
          items: [
            "Automatic memoization without useMemo/useCallback",
            "Optimizes component re-renders automatically",
            "Enable with reactCompiler: true in next.config.js",
            "Reduces boilerplate and improves performance",
          ],
        },
        {
          title: "New Caching APIs",
          items: [
            "use cache directive for component and function caching",
            "revalidateTag with cacheLife profiles for SWR behavior",
            "updateTag for read-your-writes semantics in Server Actions",
            "refresh() for uncached data updates",
          ],
        },
        {
          title: "Breaking Changes",
          items: [
            "params, searchParams, headers, cookies must be awaited",
            "middleware.ts renamed to proxy.js (backwards compatible)",
            "Improved error messages and debugging",
            "Better TypeScript inference",
          ],
        },
      ],
      tips: [
        "Enable Turbopack for faster development builds",
        "Use React Compiler to eliminate manual memoization",
        "Leverage use cache for expensive computations",
        "Update async APIs (params, searchParams) with await",
      ],
      resources: [
        { title: "Next.js 16 Release Notes", url: "https://nextjs.org/blog/next-16" },
        { title: "Turbopack Documentation", url: "https://turbo.build/pack" },
      ],
    },
    challenges: [
      {
        id: "nextjs-1",
        title: "Migrate to Turbopack",
        description: "Convert an existing Next.js project to use Turbopack and measure performance improvements",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "nextjs-2",
        title: "Implement use cache",
        description: "Add caching to expensive server components with proper revalidation strategies",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "nextjs-3",
        title: "Advanced Caching System",
        description: "Build a multi-tier caching system using use cache, revalidateTag, and updateTag",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "typescript-essentials",
    title: "TypeScript Essentials",
    description: "Master TypeScript types, interfaces, and advanced patterns",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "TypeScript is a superset of JavaScript that adds static typing, helping you catch errors early and write more robust, maintainable code. This cheatsheet covers essential type concepts.",
    why: "Using TypeScript significantly reduces runtime errors, improves code readability, and enhances developer productivity through features like autocompletion and type checking. It's become a standard for modern web development.",
    content: {
      sections: [
        {
          title: "Basic Types",
          items: [
            "Primitive types: string, number, boolean, null, undefined",
            "Array types: string[], Array<number>",
            "Tuple types: [string, number]",
            "Enum types for named constants",
            "Any, unknown, never, and void types",
          ],
        },
        {
          title: "Interfaces & Types",
          items: [
            "Interface declarations for object shapes",
            "Type aliases for complex types",
            "Extending interfaces and intersection types",
            "Optional and readonly properties",
            "Index signatures for dynamic keys",
          ],
        },
        {
          title: "Advanced Patterns",
          items: [
            "Generic types for reusable components",
            "Conditional types with extends keyword",
            "Mapped types for transformations",
            "Utility types: Partial, Pick, Omit, Record",
            "Template literal types",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Enable strict mode in tsconfig.json",
            "Use type inference when possible",
            "Prefer interfaces for object types",
            "Use const assertions for literal types",
            "Avoid any, use unknown instead",
          ],
        },
      ],
      tips: [
        "Use TypeScript's built-in utility types before creating custom ones",
        "Leverage type guards for runtime type checking",
        "Use discriminated unions for complex state management",
        "Enable noUncheckedIndexedAccess for safer array access",
      ],
      resources: [
        { title: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/" },
        { title: "Type Challenges", url: "https://github.com/type-challenges/type-challenges" },
      ],
    },
    challenges: [
      {
        id: "ts-1",
        title: "Type a Form Component",
        description: "Create proper TypeScript types for a complex form with validation",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "ts-2",
        title: "Generic API Client",
        description: "Build a type-safe API client using generics and conditional types",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "ts-3",
        title: "Advanced Type System",
        description: "Create a type-safe state machine using template literal types and mapped types",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "tailwind-mastery",
    title: "Tailwind CSS Mastery",
    description: "Build beautiful, responsive designs with utility-first CSS",
    category: "Web Development",
    difficulty: "Beginner",
    badge: null,
    icon: "code",
    explain:
      "Tailwind CSS is a utility-first CSS framework that allows you to build designs directly in your HTML using pre-defined classes. It's highly customizable and promotes rapid development.",
    why: "Tailwind CSS helps you create consistent, responsive, and maintainable UIs quickly without writing custom CSS. By composing designs from small, reusable utility classes, you reduce CSS bloat and speed up development cycles.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Utility-first approach: compose designs from small utilities",
            "Responsive design with breakpoint prefixes (sm:, md:, lg:)",
            "State variants: hover:, focus:, active:, disabled:",
            "Dark mode with dark: prefix",
            "Custom values with arbitrary properties [value]",
          ],
        },
        {
          title: "Layout Utilities",
          items: [
            "Flexbox: flex, items-center, justify-between, gap-4",
            "Grid: grid, grid-cols-3, gap-6",
            "Spacing: p-4, m-2, space-x-4",
            "Sizing: w-full, h-screen, max-w-lg",
            "Position: relative, absolute, fixed, sticky",
          ],
        },
        {
          title: "Design Tokens",
          items: [
            "Colors: bg-blue-500, text-gray-900",
            "Typography: text-xl, font-bold, leading-relaxed",
            "Shadows: shadow-md, shadow-lg",
            "Borders: border, border-gray-200, rounded-lg",
            "Effects: opacity-50, blur-sm, transition-all",
          ],
        },
        {
          title: "Customization",
          items: [
            "Extend theme in tailwind.config.js",
            "Create custom utilities with @layer",
            "Use CSS variables for dynamic theming",
            "Configure plugins for additional utilities",
          ],
        },
      ],
      tips: [
        "Use @apply sparingly, prefer utility classes in HTML",
        "Leverage the Tailwind CSS IntelliSense extension",
        "Use arbitrary values [value] for one-off designs",
        "Combine with CSS Grid for complex layouts",
      ],
      resources: [
        { title: "Tailwind Documentation", url: "https://tailwindcss.com/docs" },
        { title: "Tailwind UI Components", url: "https://tailwindui.com/" },
      ],
    },
    challenges: [
      {
        id: "tw-1",
        title: "Responsive Card Layout",
        description: "Create a responsive card grid that adapts from 1 to 4 columns",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "tw-2",
        title: "Dark Mode Theme",
        description: "Implement a complete dark mode theme with smooth transitions",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "tw-3",
        title: "Custom Design System",
        description: "Build a custom design system with extended colors, spacing, and components",
        difficulty: "Hard",
        points: 30,
      },
    ],
  },
  {
    id: "chatgpt-mastery",
    title: "ChatGPT Mastery",
    description: "Advanced techniques for getting the best results from ChatGPT",
    category: "AI Tools",
    difficulty: "Beginner",
    badge: "Popular",
    icon: "sparkles",
    explain:
      "This cheatsheet covers advanced techniques for prompting ChatGPT to get more accurate, creative, and useful responses. It focuses on how to communicate effectively with the AI.",
    why: "Mastering ChatGPT can significantly boost productivity in various tasks like writing, coding, and research. Understanding effective prompting unlocks the full potential of this powerful AI tool.",
    content: {
      sections: [
        {
          title: "Effective Prompting",
          items: [
            "Be specific and clear about what you want",
            "Provide context and background information",
            "Use examples to guide the desired output format",
            "Break complex tasks into smaller steps",
            "Specify constraints and requirements upfront",
          ],
        },
        {
          title: "Advanced Techniques",
          items: [
            "Role assignment: 'Act as a senior developer...'",
            "Chain-of-thought: 'Think step by step...'",
            "Output formatting: 'Respond in JSON format...'",
            "Iterative refinement: Build on previous responses",
            "Custom instructions for consistent behavior",
          ],
        },
        {
          title: "Use Cases",
          items: [
            "Code generation and debugging",
            "Content writing and editing",
            "Data analysis and visualization",
            "Learning and tutoring",
            "Brainstorming and ideation",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Verify factual information from reliable sources",
            "Review and edit generated code before using",
            "Use GPT-4 for complex reasoning tasks",
            "Leverage plugins for real-time data",
            "Save effective prompts for reuse",
          ],
        },
      ],
      tips: [
        "Start conversations with clear goals and success criteria",
        "Use markdown formatting in prompts for better structure",
        "Ask ChatGPT to explain its reasoning for better understanding",
        "Combine with other tools for enhanced workflows",
      ],
      resources: [
        { title: "OpenAI Prompt Engineering", url: "https://platform.openai.com/docs/guides/prompt-engineering" },
        { title: "ChatGPT Best Practices", url: "https://help.openai.com/" },
      ],
    },
    challenges: [
      {
        id: "chatgpt-1",
        title: "Code Review Assistant",
        description: "Create a prompt that performs thorough code reviews with actionable feedback",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "chatgpt-2",
        title: "Content Generator",
        description: "Build a multi-step prompt for generating SEO-optimized blog posts",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "chatgpt-3",
        title: "Custom GPT",
        description: "Design a custom GPT with specific instructions and knowledge base",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "midjourney-guide",
    title: "Midjourney Guide",
    description: "Create stunning AI-generated images with advanced prompting",
    category: "AI Tools",
    difficulty: "Intermediate",
    badge: "Creative",
    icon: "image",
    explain:
      "This guide covers how to craft effective prompts for Midjourney to generate high-quality, creative images. It focuses on understanding Midjourney's parameters and stylistic nuances.",
    why: "Midjourney is a powerful tool for visual creation. Mastering its prompting techniques allows artists, designers, and content creators to bring their ideas to life visually, quickly and efficiently, enabling new forms of creative expression.",
    content: {
      sections: [
        {
          title: "Prompt Structure",
          items: [
            "Subject: Main focus of the image",
            "Style: Art style, medium, or artist reference",
            "Lighting: Natural, dramatic, soft, etc.",
            "Composition: Camera angle, framing, perspective",
            "Parameters: --ar, --v, --style, --quality",
          ],
        },
        {
          title: "Key Parameters",
          items: [
            "--ar 16:9: Aspect ratio (default 1:1)",
            "--v 6: Version (latest is v6)",
            "--style raw: More photographic results",
            "--quality 2: Higher quality (uses more GPU)",
            "--chaos 50: Variation level (0-100)",
          ],
        },
        {
          title: "Advanced Techniques",
          items: [
            "Multi-prompts with :: separator for weighted concepts",
            "Image prompts: Upload reference images",
            "Negative prompts: --no to exclude elements",
            "Remix mode: Iterate on existing images",
            "Blend: Combine multiple images",
          ],
        },
        {
          title: "Style References",
          items: [
            "Photography: 'shot on Canon EOS R5, 85mm f/1.4'",
            "Art styles: 'in the style of Studio Ghibli'",
            "Lighting: 'golden hour, rim lighting, volumetric'",
            "Mood: 'cinematic, dramatic, ethereal, whimsical'",
          ],
        },
      ],
      tips: [
        "Be specific about what you want, but leave room for AI creativity",
        "Use --style raw for more realistic, less artistic results",
        "Experiment with different aspect ratios for different use cases",
        "Save successful prompts and iterate on them",
      ],
      resources: [
        { title: "Midjourney Documentation", url: "https://docs.midjourney.com/" },
        { title: "Prompt Craft", url: "https://promptcraft.io/" },
      ],
    },
    challenges: [
      {
        id: "mj-1",
        title: "Product Photography",
        description: "Generate professional product photos with proper lighting and composition",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "mj-2",
        title: "Character Design",
        description: "Create consistent character designs from multiple angles",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "mj-3",
        title: "Architectural Visualization",
        description: "Generate photorealistic architectural renders with specific style requirements",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "python-data-science",
    title: "Python for Data Science",
    description: "Essential Python libraries and techniques for data analysis",
    category: "Data Science",
    difficulty: "Intermediate",
    badge: null,
    icon: "chart",
    explain:
      "This cheatsheet covers the foundational Python libraries like NumPy and Pandas, along with visualization tools like Matplotlib and Seaborn, essential for data manipulation, analysis, and exploration.",
    why: "Python is the dominant language for data science due to its extensive libraries and ease of use. Mastering these tools allows you to process, analyze, and visualize data effectively, enabling data-driven decision-making.",
    content: {
      sections: [
        {
          title: "NumPy Basics",
          items: [
            "Array creation: np.array(), np.zeros(), np.ones()",
            "Array operations: broadcasting, vectorization",
            "Indexing and slicing: arr[0:5], arr[:, 1]",
            "Mathematical functions: np.sum(), np.mean(), np.std()",
            "Linear algebra: np.dot(), np.linalg.inv()",
          ],
        },
        {
          title: "Pandas Essentials",
          items: [
            "DataFrames: pd.DataFrame(), pd.read_csv()",
            "Data selection: df['column'], df.loc[], df.iloc[]",
            "Data cleaning: dropna(), fillna(), drop_duplicates()",
            "Grouping and aggregation: groupby(), agg()",
            "Merging and joining: merge(), concat(), join()",
          ],
        },
        {
          title: "Data Visualization",
          items: [
            "Matplotlib: plt.plot(), plt.scatter(), plt.bar()",
            "Seaborn: sns.heatmap(), sns.pairplot(), sns.boxplot()",
            "Customization: labels, titles, legends, colors",
            "Subplots: plt.subplot(), fig.add_subplot()",
            "Saving figures: plt.savefig()",
          ],
        },
        {
          title: "Data Processing",
          items: [
            "Feature engineering: creating new features",
            "Handling missing data: imputation strategies",
            "Encoding categorical variables: one-hot, label encoding",
            "Scaling and normalization: StandardScaler, MinMaxScaler",
            "Train-test split: train_test_split()",
          ],
        },
      ],
      tips: [
        "Use vectorized operations instead of loops for better performance",
        "Chain pandas operations for cleaner code",
        "Always explore data with .head(), .info(), .describe()",
        "Use Jupyter notebooks for interactive data exploration",
      ],
      resources: [
        { title: "Pandas Documentation", url: "https://pandas.pydata.org/docs/" },
        { title: "NumPy User Guide", url: "https://numpy.org/doc/stable/user/" },
      ],
    },
    challenges: [
      {
        id: "ds-1",
        title: "Data Cleaning Pipeline",
        description: "Build a complete data cleaning pipeline for a messy dataset",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "ds-2",
        title: "Exploratory Data Analysis",
        description: "Perform comprehensive EDA with visualizations and statistical insights",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "ds-3",
        title: "Feature Engineering",
        description: "Create advanced features from raw data to improve model performance",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "machine-learning-basics",
    title: "Machine Learning Basics",
    description: "Fundamental ML concepts and scikit-learn implementation",
    category: "Data Science",
    difficulty: "Advanced",
    badge: null,
    icon: "brain",
    explain:
      "This cheatsheet introduces core machine learning concepts, covering supervised and unsupervised learning algorithms, model evaluation, and the typical ML workflow using scikit-learn.",
    why: "Machine learning is transforming industries. Understanding its fundamentals and common algorithms is essential for building predictive models, automating tasks, and deriving insights from data.",
    content: {
      sections: [
        {
          title: "Supervised Learning",
          items: [
            "Classification: Logistic Regression, Decision Trees, Random Forest",
            "Regression: Linear Regression, Ridge, Lasso",
            "Model evaluation: accuracy, precision, recall, F1-score",
            "Cross-validation: k-fold, stratified k-fold",
            "Hyperparameter tuning: GridSearchCV, RandomizedSearchCV",
          ],
        },
        {
          title: "Unsupervised Learning",
          items: [
            "Clustering: K-Means, DBSCAN, Hierarchical",
            "Dimensionality reduction: PCA, t-SNE, UMAP",
            "Anomaly detection: Isolation Forest, One-Class SVM",
            "Association rules: Apriori algorithm",
          ],
        },
        {
          title: "Model Pipeline",
          items: [
            "Data preprocessing: scaling, encoding, imputation",
            "Feature selection: SelectKBest, RFE",
            "Model training: fit(), predict()",
            "Pipeline creation: Pipeline(), ColumnTransformer()",
            "Model persistence: joblib.dump(), pickle",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Always split data before any preprocessing",
            "Use pipelines to prevent data leakage",
            "Monitor for overfitting with validation curves",
            "Document model assumptions and limitations",
            "Version control for models and data",
          ],
        },
      ],
      tips: [
        "Start with simple models before trying complex ones",
        "Use cross-validation for reliable performance estimates",
        "Feature engineering often beats algorithm selection",
        "Always establish a baseline model first",
      ],
      resources: [
        { title: "Scikit-learn Documentation", url: "https://scikit-learn.org/stable/" },
        { title: "ML Course by Andrew Ng", url: "https://www.coursera.org/learn/machine-learning" },
      ],
    },
    challenges: [
      {
        id: "ml-1",
        title: "Classification Model",
        description: "Build and evaluate a classification model with proper validation",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "ml-2",
        title: "Complete ML Pipeline",
        description: "Create an end-to-end ML pipeline with preprocessing and model selection",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "ml-3",
        title: "Model Optimization",
        description: "Optimize a model using advanced techniques like ensemble methods and stacking",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "docker-fundamentals",
    title: "Docker Fundamentals",
    description: "Containerize applications with Docker for consistent deployments",
    category: "DevOps",
    difficulty: "Intermediate",
    badge: null,
    icon: "box",
    explain:
      "Docker is a platform that allows you to package applications and their dependencies into portable containers. This cheatsheet covers the core concepts and commands for using Docker.",
    why: "Docker containers ensure your applications run consistently across different environments, from your laptop to production servers. This solves the 'it works on my machine' problem and simplifies deployment, scaling, and collaboration.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Images: Read-only templates for containers",
            "Containers: Running instances of images",
            "Dockerfile: Instructions to build images",
            "Volumes: Persistent data storage",
            "Networks: Container communication",
          ],
        },
        {
          title: "Essential Commands",
          items: [
            "docker build -t name:tag .: Build image",
            "docker run -p 3000:3000 name: Run container",
            "docker ps: List running containers",
            "docker exec -it container bash: Access container",
            "docker logs container: View container logs",
          ],
        },
        {
          title: "Dockerfile Best Practices",
          items: [
            "Use official base images",
            "Minimize layers with multi-line RUN commands",
            "Use .dockerignore to exclude files",
            "Multi-stage builds for smaller images",
            "Don't run as root user",
          ],
        },
        {
          title: "Docker Compose",
          items: [
            "Define multi-container apps in docker-compose.yml",
            "Services: Define containers and their configuration",
            "Networks: Connect services together",
            "Volumes: Share data between containers",
            "docker-compose up: Start all services",
          ],
        },
      ],
      tips: [
        "Use Alpine-based images for smaller size",
        "Cache dependencies by copying package files first",
        "Use health checks for production containers",
        "Tag images with version numbers, not just 'latest'",
      ],
      resources: [
        { title: "Docker Documentation", url: "https://docs.docker.com/" },
        { title: "Docker Best Practices", url: "https://docs.docker.com/develop/dev-best-practices/" },
      ],
    },
    challenges: [
      {
        id: "docker-1",
        title: "Containerize a Node App",
        description: "Create a Dockerfile for a Node.js application with proper optimization",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "docker-2",
        title: "Multi-Container Setup",
        description: "Use Docker Compose to set up an app with database and cache",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "docker-3",
        title: "Production-Ready Images",
        description: "Build optimized, secure Docker images with multi-stage builds",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "kubernetes-basics",
    title: "Kubernetes Basics",
    description: "Orchestrate containers at scale with Kubernetes",
    category: "DevOps",
    difficulty: "Advanced",
    badge: null,
    icon: "server",
    explain:
      "Kubernetes is a container orchestration system for automating application deployment, scaling, and management. This cheatsheet covers its fundamental concepts and commands.",
    why: "Kubernetes is essential for managing complex containerized applications at scale. It automates deployment, ensures high availability, and provides efficient resource utilization, crucial for modern cloud-native architectures.",
    content: {
      sections: [
        {
          title: "Core Components",
          items: [
            "Pods: Smallest deployable units",
            "Deployments: Manage pod replicas",
            "Services: Expose pods to network",
            "ConfigMaps: Configuration data",
            "Secrets: Sensitive information",
          ],
        },
        {
          title: "kubectl Commands",
          items: [
            "kubectl get pods: List pods",
            "kubectl apply -f file.yaml: Create resources",
            "kubectl describe pod name: Get details",
            "kubectl logs pod-name: View logs",
            "kubectl exec -it pod bash: Access pod",
          ],
        },
        {
          title: "Deployment Strategies",
          items: [
            "Rolling updates: Gradual replacement",
            "Blue-green: Switch between versions",
            "Canary: Test with subset of users",
            "Rollback: Revert to previous version",
            "Health checks: Liveness and readiness probes",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Use namespaces for organization",
            "Set resource limits and requests",
            "Implement health checks",
            "Use labels for organization",
            "Store configs in ConfigMaps/Secrets",
          ],
        },
      ],
      tips: [
        "Start with managed Kubernetes services (GKE, EKS, AKS)",
        "Use Helm charts for complex applications",
        "Monitor with Prometheus and Grafana",
        "Implement proper RBAC for security",
      ],
      resources: [
        { title: "Kubernetes Documentation", url: "https://kubernetes.io/docs/" },
        { title: "Kubernetes Patterns", url: "https://k8spatterns.io/" },
      ],
    },
    challenges: [
      {
        id: "k8s-1",
        title: "Deploy an Application",
        description: "Deploy a containerized app to Kubernetes with proper configuration",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "k8s-2",
        title: "Implement Auto-Scaling",
        description: "Set up horizontal pod autoscaling based on CPU/memory usage",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "k8s-3",
        title: "Production Cluster",
        description: "Configure a production-ready cluster with monitoring, logging, and security",
        difficulty: "Hard",
        points: 45,
      },
    ],
  },
  {
    id: "data-structures-algorithms",
    title: "Data Structures & Algorithms",
    description: "Essential DS&A concepts for technical interviews and problem-solving",
    category: "Web Development",
    difficulty: "Advanced",
    badge: "Essential",
    icon: "code",
    explain:
      "This cheatsheet covers fundamental data structures and algorithms, crucial for efficient problem-solving and common in technical interviews. It focuses on common patterns and complexity analysis.",
    why: "A strong understanding of data structures and algorithms is key to writing efficient and scalable code. It enables you to solve complex problems effectively and is a core requirement for many software engineering roles.",
    content: {
      sections: [
        {
          title: "Arrays & Strings",
          items: [
            "Two pointers technique for array problems",
            "Sliding window for substring problems",
            "Prefix sum for range queries",
            "String manipulation: reverse, palindrome, anagram",
            "Time complexity: O(n) for most operations",
          ],
        },
        {
          title: "Linked Lists",
          items: [
            "Fast and slow pointer for cycle detection",
            "Reverse linked list iteratively and recursively",
            "Merge two sorted lists",
            "Find middle element with two pointers",
            "Time: O(n), Space: O(1) for most operations",
          ],
        },
        {
          title: "Trees & Graphs",
          items: [
            "DFS (Depth-First Search): preorder, inorder, postorder",
            "BFS (Breadth-First Search) with queue",
            "Binary search tree operations",
            "Graph traversal: adjacency list vs matrix",
            "Shortest path: Dijkstra's, BFS for unweighted",
          ],
        },
        {
          title: "Dynamic Programming",
          items: [
            "Identify overlapping subproblems",
            "Memoization (top-down) vs tabulation (bottom-up)",
            "Common patterns: Fibonacci, knapsack, LCS",
            "State definition and transition",
            "Optimize space complexity",
          ],
        },
      ],
      tips: [
        "Practice on LeetCode, HackerRank, or CodeSignal daily",
        "Understand time and space complexity for every solution",
        "Draw diagrams to visualize data structures",
        "Start with brute force, then optimize",
      ],
      resources: [
        { title: "NeetCode Roadmap", url: "https://neetcode.io/roadmap" },
        { title: "Visualgo Visualizations", url: "https://visualgo.net/" },
      ],
    },
    challenges: [
      {
        id: "dsa-1",
        title: "Two Sum Problem",
        description: "Find two numbers in array that add up to target using hash map",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "dsa-2",
        title: "Binary Tree Level Order",
        description: "Traverse binary tree level by level using BFS",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "dsa-3",
        title: "Longest Increasing Subsequence",
        description: "Solve using dynamic programming with O(n log n) optimization",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "cicd-pipelines",
    title: "CI/CD Pipelines",
    description: "Automate testing, building, and deployment workflows",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "CI/CD (Continuous Integration/Continuous Deployment) pipelines automate the process of building, testing, and deploying code changes. This cheatsheet covers the fundamentals and common tools.",
    why: "Automating your software delivery process with CI/CD pipelines leads to faster releases, improved code quality through consistent testing, and reduced manual errors. It's a cornerstone of modern agile development practices.",
    content: {
      sections: [
        {
          title: "CI/CD Fundamentals",
          items: [
            "Continuous Integration: Automated testing on every commit",
            "Continuous Deployment: Automated releases to production",
            "Pipeline stages: build, test, deploy",
            "Version control triggers: push, pull request, tag",
            "Environment management: dev, staging, production",
          ],
        },
        {
          title: "GitHub Actions",
          items: [
            "Workflows defined in .github/workflows/*.yml",
            "Triggers: on push, pull_request, schedule, workflow_dispatch",
            "Jobs run in parallel or sequentially",
            "Actions marketplace for reusable steps",
            "Secrets management for sensitive data",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Run tests before deployment",
            "Use caching to speed up builds",
            "Implement rollback strategies",
            "Monitor deployment metrics",
            "Use feature flags for gradual rollouts",
          ],
        },
        {
          title: "Common Tools",
          items: [
            "GitHub Actions, GitLab CI, CircleCI",
            "Jenkins for self-hosted pipelines",
            "Docker for consistent environments",
            "Terraform for infrastructure as code",
            "Monitoring: Datadog, New Relic, Sentry",
          ],
        },
      ],
      tips: [
        "Start with simple workflows and add complexity gradually",
        "Use matrix builds to test multiple versions",
        "Cache dependencies to reduce build time",
        "Set up notifications for failed builds",
      ],
      resources: [
        { title: "GitHub Actions Docs", url: "https://docs.github.com/en/actions" },
        { title: "CI/CD Best Practices", url: "https://www.atlassian.com/continuous-delivery" },
      ],
    },
    challenges: [
      {
        id: "cicd-1",
        title: "Basic CI Pipeline",
        description: "Set up GitHub Actions to run tests on every push",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "cicd-2",
        title: "Deploy to Vercel",
        description: "Create a pipeline that deploys to Vercel on merge to main",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "cicd-3",
        title: "Multi-Environment Pipeline",
        description: "Build a complete pipeline with dev, staging, and production deployments",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "cybersecurity-basics",
    title: "Cybersecurity Essentials",
    description: "Protect your applications from common security vulnerabilities",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: "Critical",
    icon: "code",
    explain:
      "This cheatsheet outlines common web security vulnerabilities, focusing on the OWASP Top 10, and provides practical advice on how to protect your applications.",
    why: "Security is paramount for any web application. Understanding and mitigating common vulnerabilities prevents data breaches, protects user privacy, and maintains trust and credibility for your application.",
    content: {
      sections: [
        {
          title: "OWASP Top 10",
          items: [
            "Injection: SQL, NoSQL, command injection",
            "Broken authentication: weak passwords, session management",
            "Sensitive data exposure: encryption, HTTPS",
            "XML external entities (XXE)",
            "Broken access control: authorization checks",
            "Security misconfiguration: default settings",
            "Cross-site scripting (XSS): sanitize user input",
            "Insecure deserialization",
            "Using components with known vulnerabilities",
            "Insufficient logging and monitoring",
          ],
        },
        {
          title: "Authentication & Authorization",
          items: [
            "Use strong password hashing: bcrypt, Argon2",
            "Implement multi-factor authentication (MFA)",
            "JWT tokens: secure storage, expiration, refresh",
            "OAuth 2.0 for third-party authentication",
            "Role-based access control (RBAC)",
          ],
        },
        {
          title: "Data Protection",
          items: [
            "Encrypt data at rest and in transit",
            "Use HTTPS everywhere with valid certificates",
            "Implement Content Security Policy (CSP)",
            "Sanitize and validate all user inputs",
            "Use parameterized queries to prevent SQL injection",
          ],
        },
        {
          title: "Security Headers",
          items: [
            "X-Frame-Options: prevent clickjacking",
            "X-Content-Type-Options: prevent MIME sniffing",
            "Strict-Transport-Security: enforce HTTPS",
            "Content-Security-Policy: prevent XSS",
            "X-XSS-Protection: legacy XSS protection",
          ],
        },
      ],
      tips: [
        "Never trust user input - always validate and sanitize",
        "Keep dependencies updated to patch vulnerabilities",
        "Use security scanning tools in CI/CD pipeline",
        "Implement rate limiting to prevent abuse",
      ],
      resources: [
        { title: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/" },
        { title: "Web Security Academy", url: "https://portswigger.net/web-security" },
      ],
    },
    challenges: [
      {
        id: "security-1",
        title: "Implement Input Validation",
        description: "Add comprehensive input validation and sanitization to a form",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "security-2",
        title: "Secure Authentication",
        description: "Build a secure auth system with password hashing and JWT",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "security-3",
        title: "Security Audit",
        description: "Perform a complete security audit and fix all OWASP Top 10 vulnerabilities",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "mobile-app-development",
    title: "Mobile App Development",
    description: "Build cross-platform mobile apps with React Native and Flutter",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "This cheatsheet provides an overview of building cross-platform mobile applications using popular frameworks like React Native and Flutter, covering development, best practices, and deployment.",
    why: "Mobile apps are essential for user engagement. Cross-platform development allows you to reach a wider audience with a single codebase, saving time and resources while delivering native-like experiences.",
    content: {
      sections: [
        {
          title: "React Native",
          items: [
            "Use React knowledge to build native mobile apps",
            "Core components: View, Text, Image, ScrollView",
            "Navigation: React Navigation for routing",
            "State management: Redux, Context API, Zustand",
            "Native modules for platform-specific features",
          ],
        },
        {
          title: "Flutter",
          items: [
            "Dart language: strongly typed, compiled to native",
            "Widget-based UI: everything is a widget",
            "Hot reload for fast development",
            "Material Design and Cupertino widgets",
            "State management: Provider, Riverpod, Bloc",
          ],
        },
        {
          title: "Mobile Best Practices",
          items: [
            "Responsive design for different screen sizes",
            "Optimize images and assets for mobile",
            "Handle offline functionality gracefully",
            "Implement proper error handling",
            "Test on real devices, not just simulators",
          ],
        },
        {
          title: "Deployment",
          items: [
            "iOS: App Store Connect, TestFlight for beta",
            "Android: Google Play Console, internal testing",
            "Code signing and certificates",
            "App store optimization (ASO)",
            "Over-the-air updates: CodePush, Expo Updates",
          ],
        },
      ],
      tips: [
        "Start with Expo for React Native to simplify setup",
        "Use platform-specific code sparingly",
        "Implement proper loading and error states",
        "Test on both iOS and Android throughout development",
      ],
      resources: [
        { title: "React Native Docs", url: "https://reactnative.dev/" },
        { title: "Flutter Documentation", url: "https://flutter.dev/docs" },
      ],
    },
    challenges: [
      {
        id: "mobile-1",
        title: "Todo App",
        description: "Build a cross-platform todo app with local storage",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "mobile-2",
        title: "Weather App",
        description: "Create a weather app with API integration and geolocation",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "mobile-3",
        title: "Social Media App",
        description: "Build a full-featured social app with auth, posts, and real-time updates",
        difficulty: "Hard",
        points: 45,
      },
    ],
  },
  {
    id: "angular-essentials",
    title: "Angular Essentials",
    description: "Build enterprise applications with Angular framework",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "This cheatsheet covers the fundamental concepts of Angular, including components, services, routing, and RxJS, essential for building modern, single-page applications.",
    why: "Angular is a powerful, opinionated framework for building large-scale enterprise applications. Its comprehensive structure, dependency injection, and RxJS integration enable robust and maintainable front-end development.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Components: building blocks of Angular apps",
            "Templates: HTML with Angular directives",
            "Services: shared business logic and data",
            "Dependency injection: provide and inject services",
            "Modules: organize code into cohesive blocks",
          ],
        },
        {
          title: "Data Binding",
          items: [
            "Interpolation: {{ value }}",
            "Property binding: [property]='value'",
            "Event binding: (event)='handler()'",
            "Two-way binding: [(ngModel)]='property'",
            "Template reference variables: #variable",
          ],
        },
        {
          title: "Routing",
          items: [
            "RouterModule for navigation",
            "Route configuration with path and component",
            "Route parameters: /user/:id",
            "Lazy loading modules for performance",
            "Route guards for authentication",
          ],
        },
        {
          title: "RxJS & Observables",
          items: [
            "Observables for async data streams",
            "Operators: map, filter, switchMap, debounceTime",
            "Subscribe to observables in components",
            "Unsubscribe to prevent memory leaks",
            "HttpClient returns observables",
          ],
        },
      ],
      tips: [
        "Use Angular CLI for generating components and services",
        "Follow the style guide for consistent code",
        "Use OnPush change detection for performance",
        "Leverage TypeScript for type safety",
      ],
      resources: [
        { title: "Angular Documentation", url: "https://angular.io/docs" },
        { title: "Angular University", url: "https://angular-university.io/" },
      ],
    },
    challenges: [
      {
        id: "angular-1",
        title: "Component Communication",
        description: "Build parent-child components with @Input and @Output",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "angular-2",
        title: "HTTP Service",
        description: "Create a service that fetches data from an API with error handling",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "angular-3",
        title: "Enterprise Dashboard",
        description: "Build a complete dashboard with routing, guards, and state management",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "html-fundamentals",
    title: "HTML Fundamentals",
    description: "Master semantic HTML and accessibility best practices",
    category: "Web Development",
    difficulty: "Beginner",
    badge: null,
    icon: "code",
    explain:
      "This cheatsheet covers the foundational elements of HTML, emphasizing semantic markup and accessibility best practices to build well-structured and inclusive web pages.",
    why: "HTML is the backbone of the web. Understanding semantic HTML ensures your content is accessible to users with disabilities and beneficial for SEO. Proper structure makes websites more maintainable and understandable.",
    content: {
      sections: [
        {
          title: "Semantic HTML",
          items: [
            "<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>",
            "<h1>-<h6> for heading hierarchy",
            "<p> for paragraphs, <ul>/<ol> for lists",
            "<figure> and <figcaption> for images with captions",
            "<time> for dates, <address> for contact info",
          ],
        },
        {
          title: "Forms & Input",
          items: [
            "<form> with action and method attributes",
            "Input types: text, email, password, number, date, file",
            "<label> for accessibility with for attribute",
            "<select> and <option> for dropdowns",
            "<textarea> for multi-line text",
            "Form validation with required, pattern, min, max",
          ],
        },
        {
          title: "Accessibility (a11y)",
          items: [
            "Use semantic elements instead of divs",
            "Alt text for all images",
            "ARIA labels when semantic HTML isn't enough",
            "Keyboard navigation: tabindex, focus states",
            "Color contrast ratios: WCAG AA (4.5:1)",
          ],
        },
        {
          title: "Meta Tags & SEO",
          items: [
            "<title> for page title (50-60 characters)",
            "<meta name='description'> for search results",
            "Open Graph tags for social media sharing",
            "<link rel='canonical'> for duplicate content",
            "Structured data with JSON-LD",
          ],
        },
      ],
      tips: [
        "Always use semantic HTML before reaching for divs",
        "Test with screen readers to ensure accessibility",
        "Validate HTML with W3C validator",
        "Use proper heading hierarchy (don't skip levels)",
      ],
      resources: [
        { title: "MDN HTML Reference", url: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
        { title: "HTML5 Doctor", url: "http://html5doctor.com/" },
      ],
    },
    challenges: [
      {
        id: "html-1",
        title: "Semantic Blog Post",
        description: "Create a blog post layout using only semantic HTML",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "html-2",
        title: "Accessible Form",
        description: "Build a complex form with proper labels, validation, and error messages",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "html-3",
        title: "SEO-Optimized Page",
        description: "Create a landing page with complete meta tags and structured data",
        difficulty: "Medium",
        points: 25,
      },
    ],
  },
  {
    id: "css-mastery",
    title: "CSS Mastery",
    description: "Advanced CSS techniques for modern web design",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "This cheatsheet explores advanced CSS techniques, including modern layout systems like Flexbox and Grid, responsive design strategies, and cutting-edge features for creating dynamic and visually appealing web interfaces.",
    why: "Mastering CSS is essential for creating responsive, accessible, and aesthetically pleasing web designs. Advanced techniques allow for complex layouts, fluid typography, and engaging animations, leading to superior user experiences.",
    content: {
      sections: [
        {
          title: "Layout Systems",
          items: [
            "Flexbox: flex-direction, justify-content, align-items, gap",
            "CSS Grid: grid-template-columns, grid-template-areas, gap",
            "Position: static, relative, absolute, fixed, sticky",
            "Float (legacy): float, clear",
            "Multi-column layout: column-count, column-gap",
          ],
        },
        {
          title: "Responsive Design",
          items: [
            "Media queries: @media (min-width: 768px)",
            "Mobile-first approach: start with mobile styles",
            "Fluid typography: clamp(1rem, 2vw, 2rem)",
            "Container queries: @container (min-width: 400px)",
            "Responsive images: srcset, sizes attributes",
          ],
        },
        {
          title: "Modern CSS Features",
          items: [
            "CSS Variables: --color-primary, var(--color-primary)",
            "CSS Grid subgrid for nested grids",
            "aspect-ratio for maintaining proportions",
            ":has() selector for parent selection",
            "Logical properties: margin-inline, padding-block",
          ],
        },
        {
          title: "Animations & Transitions",
          items: [
            "Transitions: transition: property duration easing",
            "Keyframe animations: @keyframes, animation",
            "Transform: translate, rotate, scale, skew",
            "Performance: use transform and opacity",
            "Reduced motion: @media (prefers-reduced-motion)",
          ],
        },
      ],
      tips: [
        "Use CSS Grid for 2D layouts, Flexbox for 1D",
        "Avoid !important, use specificity correctly",
        "Use CSS custom properties for theming",
        "Test in multiple browsers and devices",
      ],
      resources: [
        { title: "CSS Tricks", url: "https://css-tricks.com/" },
        { title: "MDN CSS Reference", url: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
      ],
    },
    challenges: [
      {
        id: "css-1",
        title: "Responsive Navigation",
        description: "Build a responsive navbar that collapses on mobile",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "css-2",
        title: "CSS Grid Gallery",
        description: "Create a responsive image gallery using CSS Grid",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "css-3",
        title: "Complex Animation",
        description: "Build a multi-step animation with keyframes and transforms",
        difficulty: "Hard",
        points: 30,
      },
    ],
  },
  {
    id: "ux-research-fundamentals",
    title: "UX Research Fundamentals",
    description: "Essential methods and frameworks for user research",
    category: "UX Research",
    difficulty: "Beginner",
    badge: "Essential",
    icon: "search",
    explain:
      "This cheatsheet introduces the core concepts and methods of UX research, covering how to plan, conduct, and analyze research to understand user needs and validate design solutions.",
    why: "Effective UX research is the foundation of user-centered design. It helps ensure that products meet user needs, solve real problems, and provide satisfying experiences, ultimately leading to greater product success.",
    content: {
      sections: [
        {
          title: "Research Methods",
          items: [
            "Qualitative: interviews, observations, diary studies",
            "Quantitative: surveys, analytics, A/B testing",
            "Generative: discover user needs and problems",
            "Evaluative: test and validate solutions",
            "Mixed methods: combine qual and quant for depth",
          ],
        },
        {
          title: "Research Planning",
          items: [
            "Define research questions and objectives",
            "Choose appropriate methods for your goals",
            "Recruit representative participants",
            "Create discussion guides and protocols",
            "Plan for analysis and synthesis",
          ],
        },
        {
          title: "Data Collection",
          items: [
            "Take detailed notes during sessions",
            "Record sessions with consent",
            "Use templates for consistency",
            "Capture quotes and observations",
            "Document context and environment",
          ],
        },
        {
          title: "Analysis & Synthesis",
          items: [
            "Affinity mapping to find patterns",
            "Thematic analysis for qualitative data",
            "Statistical analysis for quantitative data",
            "Create personas and journey maps",
            "Prioritize insights by impact",
          ],
        },
      ],
      tips: [
        "Always start with clear research questions",
        "Recruit more participants than you think you need",
        "Avoid leading questions in interviews",
        "Triangulate findings with multiple methods",
      ],
      resources: [
        { title: "Nielsen Norman Group", url: "https://www.nngroup.com/" },
        { title: "UX Research Methods", url: "https://www.uxmatters.com/" },
      ],
    },
    challenges: [
      {
        id: "uxr-1",
        title: "User Interview",
        description: "Conduct and analyze 5 user interviews with proper methodology",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "uxr-2",
        title: "Usability Test",
        description: "Plan and execute a moderated usability test with 8 participants",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "uxr-3",
        title: "Research Study",
        description: "Design and conduct a complete mixed-methods research study",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "qualitative-research",
    title: "Qualitative Research Methods",
    description: "Deep dive into qualitative research techniques and analysis",
    category: "UX Research",
    difficulty: "Intermediate",
    badge: null,
    icon: "search",
    explain:
      "This cheatsheet focuses on qualitative research methods, exploring techniques like interviews and observations to uncover deep user insights, and how to analyze and synthesize this data.",
    why: "Qualitative research provides rich, in-depth understanding of user motivations, behaviors, and experiences. It's crucial for identifying underlying needs and validating design concepts before building solutions.",
    content: {
      sections: [
        {
          title: "Interview Techniques",
          items: [
            "Semi-structured interviews for flexibility",
            "Open-ended questions to explore deeply",
            "Active listening and follow-up probes",
            "Avoid yes/no questions",
            "Create psychological safety for honest feedback",
          ],
        },
        {
          title: "Observation Methods",
          items: [
            "Contextual inquiry: observe in natural environment",
            "Think-aloud protocol: users verbalize thoughts",
            "Ethnographic research: immersive observation",
            "Diary studies: longitudinal self-reporting",
            "Field notes: document behavior and context",
          ],
        },
        {
          title: "Analysis Techniques",
          items: [
            "Thematic analysis: identify recurring themes",
            "Affinity diagramming: group related insights",
            "Coding: tag data with categories",
            "Pattern recognition across participants",
            "Quote extraction for storytelling",
          ],
        },
        {
          title: "Deliverables",
          items: [
            "Research reports with key findings",
            "Personas based on user archetypes",
            "Journey maps showing user experience",
            "Empathy maps for stakeholder alignment",
            "Highlight reels from research sessions",
          ],
        },
      ],
      tips: [
        "Record sessions for accurate analysis",
        "Involve stakeholders in synthesis workshops",
        "Use participant quotes to tell stories",
        "Look for both patterns and outliers",
      ],
      resources: [
        {
          title: "Qualitative Research Guide",
          url: "https://www.interaction-design.org/literature/topics/qualitative-research",
        },
        { title: "Interview Best Practices", url: "https://www.nngroup.com/articles/user-interviews/" },
      ],
    },
    challenges: [
      {
        id: "qual-1",
        title: "Contextual Inquiry",
        description: "Conduct contextual inquiry sessions and create affinity diagram",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "qual-2",
        title: "Thematic Analysis",
        description: "Analyze 10 interview transcripts and identify key themes",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "qual-3",
        title: "Ethnographic Study",
        description: "Conduct a week-long ethnographic study with comprehensive analysis",
        difficulty: "Hard",
        points: 45,
      },
    ],
  },
  {
    id: "quantitative-research",
    title: "Quantitative Research Methods",
    description: "Statistical analysis and data-driven UX research",
    category: "UX Research",
    difficulty: "Intermediate",
    badge: null,
    icon: "search",
    explain:
      "This cheatsheet covers quantitative research methods, focusing on designing surveys, conducting A/B tests, analyzing metrics, and interpreting data for UX decision-making.",
    why: "Quantitative research provides measurable insights into user behavior and product performance. It helps validate hypotheses, prioritize design decisions, and track improvements objectively.",
    content: {
      sections: [
        {
          title: "Survey Design",
          items: [
            "Clear, unbiased question wording",
            "Appropriate scale types: Likert, semantic differential",
            "Avoid double-barreled questions",
            "Randomize answer order to reduce bias",
            "Pilot test before full deployment",
          ],
        },
        {
          title: "Analytics & Metrics",
          items: [
            "Task success rate and completion time",
            "Error rate and recovery time",
            "System Usability Scale (SUS)",
            "Net Promoter Score (NPS)",
            "Conversion rates and funnel analysis",
          ],
        },
        {
          title: "A/B Testing",
          items: [
            "Hypothesis-driven experimentation",
            "Statistical significance: p-value < 0.05",
            "Sample size calculation for power",
            "Control for confounding variables",
            "Measure primary and secondary metrics",
          ],
        },
        {
          title: "Data Analysis",
          items: [
            "Descriptive statistics: mean, median, mode",
            "Inferential statistics: t-tests, ANOVA",
            "Correlation vs causation",
            "Data visualization: charts, graphs, dashboards",
            "Report confidence intervals",
          ],
        },
      ],
      tips: [
        "Ensure adequate sample size for statistical power",
        "Use validated scales when possible (SUS, NPS)",
        "Combine with qualitative data for context",
        "Visualize data to communicate findings",
      ],
      resources: [
        {
          title: "Quantitative UX Research",
          url: "https://www.nngroup.com/articles/quantitative-user-research-methods/",
        },
        { title: "A/B Testing Guide", url: "https://www.optimizely.com/optimization-glossary/ab-testing/" },
      ],
    },
    challenges: [
      {
        id: "quant-1",
        title: "Survey Design",
        description: "Create and deploy a survey with 100+ responses and analyze results",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "quant-2",
        title: "A/B Test",
        description: "Design and run an A/B test with statistical analysis",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "quant-3",
        title: "Analytics Dashboard",
        description: "Build a comprehensive UX metrics dashboard with insights",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "ui-design-principles",
    title: "UI Design Principles",
    description: "Fundamental principles for creating effective user interfaces",
    category: "UI Design",
    difficulty: "Beginner",
    badge: "Essential",
    icon: "palette",
    explain:
      "This cheatsheet covers the fundamental principles of UI design, including visual hierarchy, Gestalt principles, consistency, and accessibility, to create intuitive and user-friendly interfaces.",
    why: "Effective UI design is crucial for user engagement and product success. Applying these principles leads to interfaces that are easy to understand, navigate, and use, enhancing the overall user experience.",
    content: {
      sections: [
        {
          title: "Visual Hierarchy",
          items: [
            "Size: larger elements draw more attention",
            "Color: contrast and saturation guide focus",
            "Position: top-left gets noticed first (F-pattern)",
            "Spacing: whitespace creates grouping",
            "Typography: weight and style indicate importance",
          ],
        },
        {
          title: "Gestalt Principles",
          items: [
            "Proximity: close elements are perceived as related",
            "Similarity: similar elements are grouped together",
            "Continuity: eyes follow lines and curves",
            "Closure: mind completes incomplete shapes",
            "Figure-ground: distinguish object from background",
          ],
        },
        {
          title: "Consistency",
          items: [
            "Visual consistency: colors, typography, spacing",
            "Functional consistency: similar actions work the same",
            "External consistency: follow platform conventions",
            "Design systems: reusable components and patterns",
            "Style guides: document design decisions",
          ],
        },
        {
          title: "Accessibility",
          items: [
            "Color contrast: WCAG AA (4.5:1) or AAA (7:1)",
            "Touch targets: minimum 44x44px",
            "Focus indicators: visible keyboard navigation",
            "Alt text: describe images for screen readers",
            "Responsive text: readable at different sizes",
          ],
        },
      ],
      tips: [
        "Use a 8px grid system for consistent spacing",
        "Limit to 2-3 fonts and 3-5 colors",
        "Test designs with real content, not lorem ipsum",
        "Get feedback early and often",
      ],
      resources: [
        { title: "Refactoring UI", url: "https://www.refactoringui.com/" },
        { title: "Laws of UX", url: "https://lawsofux.com/" },
      ],
    },
    challenges: [
      {
        id: "ui-1",
        title: "Visual Hierarchy",
        description: "Redesign a cluttered interface with clear visual hierarchy",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "ui-2",
        title: "Design System",
        description: "Create a component library with consistent styles",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "ui-3",
        title: "Accessible Interface",
        description: "Design and validate an interface meeting WCAG AAA standards",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "design-systems",
    title: "Design Systems",
    description: "Build scalable, consistent design systems for products",
    category: "UI Design",
    difficulty: "Advanced",
    badge: "Trending",
    icon: "palette",
    explain:
      "This cheatsheet covers the principles and implementation of design systems, focusing on creating reusable components, tokens, and patterns for scalable and consistent product design.",
    why: "Design systems streamline design and development processes, ensure brand consistency, improve collaboration, and accelerate product creation. They serve as a single source of truth for UI elements and principles.",
    content: {
      sections: [
        {
          title: "Foundation",
          items: [
            "Color palette: primary, secondary, semantic colors",
            "Typography scale: headings, body, captions",
            "Spacing system: 4px or 8px base unit",
            "Grid system: columns, gutters, margins",
            "Elevation: shadows and layers",
          ],
        },
        {
          title: "Components",
          items: [
            "Atomic design: atoms, molecules, organisms",
            "Component states: default, hover, active, disabled",
            "Variants: sizes, colors, styles",
            "Documentation: usage guidelines and examples",
            "Accessibility: ARIA labels, keyboard navigation",
          ],
        },
        {
          title: "Patterns",
          items: [
            "Navigation: headers, sidebars, breadcrumbs",
            "Forms: inputs, validation, error messages",
            "Feedback: toasts, modals, alerts",
            "Data display: tables, cards, lists",
            "Empty states and loading indicators",
          ],
        },
        {
          title: "Implementation",
          items: [
            "Design tokens: JSON for cross-platform consistency",
            "Component libraries: React, Vue, Web Components",
            "Version control: track changes and updates",
            "Governance: contribution guidelines",
            "Adoption: training and support",
          ],
        },
      ],
      tips: [
        "Start small and grow organically",
        "Involve developers early in the process",
        "Document everything with examples",
        "Use design tokens for consistency across platforms",
      ],
      resources: [
        { title: "Design Systems Repo", url: "https://designsystemsrepo.com/" },
        { title: "Material Design", url: "https://material.io/design" },
      ],
    },
    challenges: [
      {
        id: "ds-1",
        title: "Design Tokens",
        description: "Create a complete set of design tokens for a brand",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "ds-2",
        title: "Component Library",
        description: "Build a React component library with Storybook documentation",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "ds-3",
        title: "Multi-Platform System",
        description: "Create a design system that works across web, iOS, and Android",
        difficulty: "Expert",
        points: 50,
      },
    ],
  },
  {
    id: "accessibility",
    title: "Web Accessibility (a11y)",
    description: "Create inclusive experiences for all users including screen readers, keyboard, and voice navigation",
    category: "UI Design",
    difficulty: "Intermediate",
    badge: "Essential",
    icon: "accessibility",
    explain:
      "This cheatsheet covers essential web accessibility (a11y) principles and practices, ensuring your websites and applications are usable by everyone, including people with disabilities.",
    why: "Accessibility is not just a compliance issue; it's about creating inclusive experiences. Making your web content accessible benefits all users, improves SEO, and is often a legal requirement.",
    content: {
      sections: [
        {
          title: "Screen Readers",
          items: [
            "Semantic HTML: use proper elements (nav, main, article, aside)",
            "ARIA labels: aria-label, aria-labelledby, aria-describedby",
            "ARIA roles: role='navigation', role='banner', role='contentinfo'",
            "Alt text: descriptive for images, empty for decorative",
            "Skip links: allow users to skip to main content",
            "Landmarks: identify page regions for easy navigation",
            "Live regions: aria-live for dynamic content updates",
            "Hidden content: aria-hidden='true' for decorative elements",
          ],
        },
        {
          title: "Keyboard Navigation",
          items: [
            "Tab order: logical flow with tabindex (0 for custom, -1 to remove)",
            "Focus indicators: visible outline or ring on focused elements",
            "Keyboard shortcuts: Enter/Space for buttons, Arrow keys for menus",
            "Focus management: trap focus in modals, restore after close",
            "Skip navigation: Ctrl+Home, Ctrl+End for page navigation",
            "Custom controls: implement keyboard support for interactive elements",
            "Focus visible: :focus-visible for keyboard-only indicators",
          ],
        },
        {
          title: "Voice Navigation",
          items: [
            "Voice commands: 'Click [button name]', 'Navigate to [section]'",
            "Clear labels: descriptive text for voice recognition",
            "Unique names: avoid duplicate button/link text",
            "Voice Control (iOS): full app navigation via voice",
            "Voice Access (Android): hands-free interaction",
            "Dragon NaturallySpeaking: desktop voice control",
          ],
        },
        {
          title: "Visual Accessibility",
          items: [
            "Color contrast: WCAG AA (4.5:1 text, 3:1 UI), AAA (7:1 text, 4.5:1 UI)",
            "Don't rely on color alone: use icons, patterns, text",
            "Text sizing: support browser zoom up to 200%",
            "Focus indicators: 3:1 contrast ratio minimum",
            "Motion: respect prefers-reduced-motion",
            "Font size: minimum 16px for body text",
          ],
        },
        {
          title: "Forms & Inputs",
          items: [
            "Labels: associate with inputs using for/id or aria-labelledby",
            "Error messages: aria-invalid and aria-describedby",
            "Required fields: aria-required='true' or required attribute",
            "Autocomplete: use autocomplete attribute for common fields",
            "Field instructions: provide before the input, not just placeholder",
            "Error prevention: confirm before destructive actions",
          ],
        },
        {
          title: "Testing Tools",
          items: [
            "Screen readers: NVDA (Windows), JAWS (Windows), VoiceOver (Mac/iOS)",
            "Browser extensions: axe DevTools, WAVE, Lighthouse",
            "Keyboard testing: unplug mouse and navigate with Tab/Enter/Space",
            "Color contrast: WebAIM Contrast Checker, Stark plugin",
            "Automated testing: jest-axe, pa11y, axe-core",
          ],
        },
      ],
      tips: [
        "Test with actual assistive technologies, not just automated tools",
        "Include people with disabilities in user testing",
        "Accessibility is not optional - it's a legal requirement in many places",
        "Start with semantic HTML before adding ARIA",
        "Use aria-label only when visible text isn't sufficient",
      ],
      resources: [
        { title: "WCAG Guidelines", url: "https://www.w3.org/WAI/WCAG21/quickref/" },
        { title: "WebAIM", url: "https://webaim.org/" },
        { title: "A11y Project", url: "https://www.a11yproject.com/" },
        { title: "Inclusive Components", url: "https://inclusive-components.design/" },
      ],
    },
    challenges: [
      {
        id: "a11y-1",
        title: "Screen Reader Navigation",
        description: "Navigate a complex website using only a screen reader",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "a11y-2",
        title: "Keyboard-Only Interface",
        description: "Build a modal dialog with proper focus management and keyboard trapping",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "a11y-3",
        title: "WCAG AAA Compliance",
        description: "Audit and fix a website to meet WCAG AAA standards",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "devtools",
    title: "Browser DevTools",
    description: "Master Chrome/Firefox DevTools for debugging, performance, and development",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: "Essential",
    icon: "code",
    explain:
      "This cheatsheet dives into the powerful features of browser developer tools (like Chrome DevTools), covering debugging, performance analysis, network inspection, and DOM manipulation.",
    why: "Developer tools are indispensable for modern web development. Mastering them allows for efficient debugging, performance optimization, and a deeper understanding of how web pages function, dramatically speeding up the development workflow.",
    content: {
      sections: [
        {
          title: "Elements/Inspector Panel",
          items: [
            "Inspect element: Right-click > Inspect or Cmd/Ctrl+Shift+C",
            "Edit HTML: Double-click to edit, right-click for options",
            "Edit CSS: Click values to edit, add new properties",
            "Computed styles: see final CSS after cascade",
            "Box model: visualize padding, border, margin",
            "Force state: :hover, :active, :focus for testing",
            "Screenshot node: Capture specific element as image",
            "Copy styles: Copy computed styles or CSS rules",
          ],
        },
        {
          title: "Console",
          items: [
            "console.log(): basic output, supports multiple arguments",
            "console.table(): display arrays/objects as tables",
            "console.group(): organize logs into collapsible groups",
            "console.time(): measure execution time",
            "console.assert(): log only if condition is false",
            "$0: reference last inspected element",
            "$$('selector'): querySelectorAll shorthand",
            "copy(): copy value to clipboard",
            "Clear console: Cmd/Ctrl+K or console.clear()",
          ],
        },
        {
          title: "Network Panel",
          items: [
            "Filter requests: by type (XHR, JS, CSS, Img)",
            "Throttling: simulate slow 3G, fast 3G, offline",
            "Waterfall: visualize request timing and dependencies",
            "Headers: inspect request/response headers",
            "Preview/Response: view response data",
            "Timing: see DNS, connection, SSL, TTFB times",
            "Block requests: test how app handles failures",
            "Export HAR: save network activity for analysis",
          ],
        },
        {
          title: "Performance/Profiler",
          items: [
            "Record: capture performance during interaction",
            "Screenshots: see visual progress during load",
            "FPS meter: identify frame rate drops",
            "Main thread: see JavaScript execution",
            "Network: requests during recording",
            "Frames: identify long frames (>16ms)",
            "Memory: heap snapshots and allocation timeline",
            "Coverage: find unused CSS/JS code",
          ],
        },
        {
          title: "Debugger/Sources",
          items: [
            "Breakpoints: click line number to pause execution",
            "Conditional breakpoints: right-click line, add condition",
            "Step over: F10, execute current line",
            "Step into: F11, enter function call",
            "Step out: Shift+F11, exit current function",
            "Watch expressions: monitor variable values",
            "Call stack: see function execution path",
            "Scope: inspect local, closure, global variables",
            "Blackbox scripts: skip library code when debugging",
          ],
        },
        {
          title: "Application/Storage",
          items: [
            "Local Storage: view/edit key-value pairs",
            "Session Storage: temporary storage for session",
            "Cookies: inspect, edit, delete cookies",
            "IndexedDB: view database structure and data",
            "Cache Storage: inspect service worker caches",
            "Service Workers: debug and update workers",
            "Manifest: PWA manifest and icons",
            "Clear storage: wipe all data for origin",
          ],
        },
        {
          title: "Shortcuts (Chrome/Firefox)",
          items: [
            "Open DevTools: F12 or Cmd/Ctrl+Shift+I",
            "Inspect element: Cmd/Ctrl+Shift+C",
            "Console: Cmd/Ctrl+Shift+J",
            "Command palette: Cmd/Ctrl+Shift+P",
            "Search files: Cmd/Ctrl+P",
            "Search in file: Cmd/Ctrl+F",
            "Search all files: Cmd/Ctrl+Shift+F",
            "Toggle device mode: Cmd/Ctrl+Shift+M",
          ],
        },
      ],
      tips: [
        "Use Command Palette (Cmd/Ctrl+Shift+P) to discover features",
        "Enable 'Preserve log' in Network to keep logs across page loads",
        "Use Lighthouse for automated performance and accessibility audits",
        "Learn to read the Performance flame chart for bottlenecks",
        "Use Snippets to save and run reusable code",
      ],
      resources: [
        { title: "Chrome DevTools Docs", url: "https://developer.chrome.com/docs/devtools/" },
        { title: "Firefox DevTools", url: "https://firefox-source-docs.mozilla.org/devtools-user/" },
        { title: "DevTools Tips", url: "https://devtoolstips.org/" },
      ],
    },
    challenges: [
      {
        id: "devtools-1",
        title: "Debug JavaScript",
        description: "Use breakpoints and step debugging to fix a broken function",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "devtools-2",
        title: "Performance Audit",
        description: "Record and analyze a page load, identify and fix performance bottlenecks",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "devtools-3",
        title: "Network Optimization",
        description: "Use Network panel to reduce page load time by 50%",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "transformers-architecture",
    title: "Transformer Architecture",
    description: "Understanding the foundation of modern AI models",
    category: "AI Tools",
    difficulty: "Advanced",
    badge: "Technical",
    icon: "brain",
    explain:
      "This cheatsheet breaks down the Transformer architecture, the core innovation behind many modern AI models like GPT and BERT. It covers its key components and mechanisms like self-attention.",
    why: "The Transformer architecture revolutionized natural language processing and is the backbone of most state-of-the-art AI models. Understanding its inner workings is crucial for anyone working with advanced AI.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Self-attention mechanism: relate different positions in sequence",
            "Multi-head attention: parallel attention layers",
            "Positional encoding: inject sequence order information",
            "Feed-forward networks: process attention outputs",
            "Layer normalization and residual connections",
          ],
        },
        {
          title: "Architecture Components",
          items: [
            "Encoder: processes input sequence (BERT)",
            "Decoder: generates output sequence (GPT)",
            "Encoder-decoder: translation tasks (T5)",
            "Attention masks: control what model can see",
            "Token embeddings: convert text to vectors",
          ],
        },
        {
          title: "Training & Fine-tuning",
          items: [
            "Pre-training: learn from large unlabeled data",
            "Fine-tuning: adapt to specific tasks",
            "Transfer learning: leverage pre-trained models",
            "LoRA: efficient fine-tuning with low-rank adaptation",
            "PEFT: parameter-efficient fine-tuning methods",
          ],
        },
        {
          title: "Applications",
          items: [
            "Language models: GPT, BERT, T5",
            "Vision transformers: ViT for image classification",
            "Multimodal: CLIP, DALL-E for text-image",
            "Code generation: Codex, CodeLlama",
            "Speech recognition: Whisper",
          ],
        },
      ],
      tips: [
        "Start with pre-trained models before training from scratch",
        "Use attention visualization to understand model behavior",
        "Consider computational costs for large models",
        "Fine-tune on domain-specific data for better results",
      ],
      resources: [
        { title: "Attention Is All You Need", url: "https://arxiv.org/abs/1706.03762" },
        { title: "Hugging Face Transformers", url: "https://huggingface.co/docs/transformers/" },
      ],
    },
    challenges: [
      {
        id: "transformer-1",
        title: "Fine-tune BERT",
        description: "Fine-tune BERT for text classification task",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "transformer-2",
        title: "Attention Visualization",
        description: "Visualize and interpret attention patterns in a transformer",
        difficulty: "Hard",
        points: 30,
      },
      {
        id: "transformer-3",
        title: "Custom Transformer",
        description: "Implement a transformer from scratch for sequence-to-sequence task",
        difficulty: "Hard",
        points: 45,
      },
    ],
  },
  {
    id: "ai-confidence-levels",
    title: "AI Confidence & Uncertainty",
    description: "Measure and communicate AI model confidence",
    category: "AI Tools",
    difficulty: "Intermediate",
    badge: null,
    icon: "brain",
    explain:
      "This cheatsheet explores how AI models express confidence and uncertainty, covering metrics, UX patterns for communicating this to users, and best practices for reliable AI systems.",
    why: "Understanding an AI's confidence is critical for users to trust its outputs and for developers to identify areas for improvement. Effectively communicating uncertainty prevents over-reliance on AI and supports informed decision-making.",
    content: {
      sections: [
        {
          title: "Confidence Metrics",
          items: [
            "Softmax probabilities: model's output confidence",
            "Calibration: align confidence with accuracy",
            "Temperature scaling: adjust confidence distribution",
            "Ensemble methods: aggregate multiple model predictions",
            "Bayesian approaches: model uncertainty",
          ],
        },
        {
          title: "Uncertainty Types",
          items: [
            "Aleatoric: inherent data noise",
            "Epistemic: model uncertainty from limited data",
            "Prediction intervals: range of likely values",
            "Confidence intervals: statistical uncertainty",
            "Out-of-distribution detection: identify unusual inputs",
          ],
        },
        {
          title: "UX Patterns",
          items: [
            "Show confidence scores to users",
            "Visual indicators: color, icons, progress bars",
            "Threshold-based actions: auto-approve high confidence",
            "Human-in-the-loop: review low confidence predictions",
            "Explain uncertainty sources to users",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Never hide uncertainty from users",
            "Calibrate models on validation data",
            "Test with edge cases and adversarial examples",
            "Monitor confidence distribution in production",
            "Provide fallback options for low confidence",
          ],
        },
      ],
      tips: [
        "High confidence doesn't always mean correct",
        "Calibrate models to align confidence with accuracy",
        "Use ensemble methods for more reliable confidence",
        "Design UX that gracefully handles uncertainty",
      ],
      resources: [
        { title: "Uncertainty in Deep Learning", url: "http://mlg.eng.cam.ac.uk/yarin/thesis/thesis.pdf" },
        { title: "Model Calibration", url: "https://arxiv.org/abs/1706.04599" },
      ],
    },
    challenges: [
      {
        id: "confidence-1",
        title: "Confidence UI",
        description: "Design an interface that displays AI confidence effectively",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "confidence-2",
        title: "Model Calibration",
        description: "Calibrate a classifier and measure improvement",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "confidence-3",
        title: "Uncertainty Quantification",
        description: "Implement Bayesian neural network for uncertainty estimation",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "agentic-ai",
    title: "Agentic AI Systems",
    description: "Build autonomous AI agents that take actions",
    category: "AI Tools",
    difficulty: "Advanced",
    badge: "Cutting Edge",
    icon: "brain",
    explain:
      "This cheatsheet introduces Agentic AI systems, which are AI agents capable of perceiving their environment, reasoning, and taking actions to achieve goals using tools and memory.",
    why: "Agentic AI represents the next frontier in AI, enabling systems to operate autonomously and perform complex tasks. Understanding their architecture and capabilities is key to developing advanced AI applications.",
    content: {
      sections: [
        {
          title: "Agent Architecture",
          items: [
            "Perception: understand environment and context",
            "Reasoning: plan actions to achieve goals",
            "Action: execute tasks via tools and APIs",
            "Memory: maintain state and conversation history",
            "Reflection: learn from outcomes and improve",
          ],
        },
        {
          title: "Tool Use",
          items: [
            "Function calling: structured API interactions",
            "Tool selection: choose appropriate tool for task",
            "Parameter extraction: parse user intent to API params",
            "Error handling: retry and fallback strategies",
            "Tool chaining: combine multiple tools for complex tasks",
          ],
        },
        {
          title: "Planning & Reasoning",
          items: [
            "Chain-of-thought: break down complex problems",
            "ReAct: reasoning and acting in interleaved manner",
            "Tree of thoughts: explore multiple reasoning paths",
            "Self-reflection: critique and improve own outputs",
            "Goal decomposition: split tasks into subtasks",
          ],
        },
        {
          title: "Safety & Control",
          items: [
            "Action confirmation: ask before critical actions",
            "Sandboxing: limit agent capabilities",
            "Monitoring: track agent behavior and decisions",
            "Human oversight: escalate important decisions",
            "Rollback mechanisms: undo problematic actions",
          ],
        },
      ],
      tips: [
        "Start with simple, well-defined tasks",
        "Implement robust error handling and retries",
        "Log all agent actions for debugging and auditing",
        "Use human-in-the-loop for high-stakes decisions",
      ],
      resources: [
        { title: "LangChain Agents", url: "https://python.langchain.com/docs/modules/agents/" },
        { title: "ReAct Paper", url: "https://arxiv.org/abs/2210.03629" },
      ],
    },
    challenges: [
      {
        id: "agent-1",
        title: "Simple Agent",
        description: "Build an agent that uses 3 tools to complete tasks",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "agent-2",
        title: "Multi-Step Agent",
        description: "Create an agent that plans and executes multi-step workflows",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "agent-3",
        title: "Autonomous System",
        description: "Build a fully autonomous agent with safety controls and monitoring",
        difficulty: "Hard",
        points: 50,
      },
    ],
  },
  {
    id: "rag-systems",
    title: "RAG (Retrieval Augmented Generation)",
    description: "Enhance AI with external knowledge retrieval",
    category: "AI Tools",
    difficulty: "Advanced",
    badge: "Popular",
    icon: "brain",
    explain:
      "Retrieval Augmented Generation (RAG) is a technique that enhances Large Language Models (LLMs) by retrieving relevant information from external knowledge bases before generating a response.",
    why: "RAG systems overcome LLM limitations like outdated knowledge and hallucinations by grounding responses in factual, up-to-date information. This leads to more accurate, reliable, and context-aware AI applications.",
    content: {
      sections: [
        {
          title: "RAG Pipeline",
          items: [
            "Indexing: chunk and embed documents",
            "Retrieval: find relevant context for query",
            "Augmentation: add context to prompt",
            "Generation: LLM generates response with context",
            "Post-processing: format and validate output",
          ],
        },
        {
          title: "Embedding & Indexing",
          items: [
            "Text embeddings: convert text to vectors",
            "Chunking strategies: size, overlap, semantic",
            "Vector databases: Pinecone, Weaviate, Chroma",
            "Metadata filtering: narrow search by attributes",
            "Hybrid search: combine vector and keyword search",
          ],
        },
        {
          title: "Retrieval Strategies",
          items: [
            "Semantic search: find similar meaning",
            "Top-k retrieval: return k most relevant chunks",
            "Re-ranking: improve relevance with second model",
            "Query expansion: rephrase for better results",
            "Contextual compression: remove irrelevant parts",
          ],
        },
        {
          title: "Optimization",
          items: [
            "Chunk size: balance context and relevance",
            "Embedding model: choose for domain and speed",
            "Retrieval count: more context vs token limits",
            "Caching: store frequent queries",
            "Evaluation: measure retrieval quality",
          ],
        },
      ],
      tips: [
        "Experiment with chunk sizes for your use case",
        "Use metadata to improve retrieval accuracy",
        "Implement fallbacks when no relevant context found",
        "Monitor and log retrieval quality in production",
      ],
      resources: [
        { title: "LangChain RAG", url: "https://python.langchain.com/docs/use_cases/question_answering/" },
        { title: "RAG Paper", url: "https://arxiv.org/abs/2005.11401" },
      ],
    },
    challenges: [
      {
        id: "rag-1",
        title: "Document Q&A",
        description: "Build a RAG system that answers questions from documents",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "rag-2",
        title: "Advanced Retrieval",
        description: "Implement hybrid search with re-ranking and compression",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "rag-3",
        title: "Production RAG",
        description: "Build a scalable RAG system with monitoring and optimization",
        difficulty: "Hard",
        points: 45,
      },
    ],
  },
  {
    id: "vector-databases",
    title: "Vector Databases",
    description: "Store and search high-dimensional embeddings efficiently",
    category: "AI Tools",
    difficulty: "Intermediate",
    badge: null,
    icon: "brain",
    explain:
      "This cheatsheet introduces vector databases, specialized databases designed to store and efficiently search high-dimensional vector embeddings, which are crucial for AI applications like semantic search and recommendations.",
    why: "Vector databases enable powerful AI functionalities by allowing fast similarity searches on embeddings. They are essential for building applications that understand meaning, context, and relationships within data, going beyond traditional keyword searches.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Embeddings: dense vector representations of data",
            "Similarity search: find nearest neighbors",
            "Distance metrics: cosine, euclidean, dot product",
            "Indexing: HNSW, IVF for fast search",
            "Metadata filtering: combine vector and attribute search",
          ],
        },
        {
          title: "Popular Vector DBs",
          items: [
            "Pinecone: managed, serverless vector database",
            "Weaviate: open-source with GraphQL API",
            "Chroma: lightweight, embedded database",
            "Qdrant: high-performance with filtering",
            "Milvus: scalable for large datasets",
          ],
        },
        {
          title: "Operations",
          items: [
            "Insert: add vectors with metadata",
            "Query: search by vector similarity",
            "Update: modify vectors or metadata",
            "Delete: remove vectors by ID or filter",
            "Batch operations: process multiple vectors",
          ],
        },
        {
          title: "Use Cases",
          items: [
            "Semantic search: find similar documents",
            "Recommendation systems: suggest similar items",
            "RAG: retrieve relevant context for LLMs",
            "Image search: find visually similar images",
            "Anomaly detection: identify outliers",
          ],
        },
      ],
      tips: [
        "Choose vector DB based on scale and features needed",
        "Use metadata filtering to improve search relevance",
        "Monitor query latency and optimize indexes",
        "Batch operations for better performance",
      ],
      resources: [
        { title: "Pinecone Docs", url: "https://docs.pinecone.io/" },
        { title: "Vector Database Comparison", url: "https://github.com/erikbern/ann-benchmarks" },
      ],
    },
    challenges: [
      {
        id: "vector-1",
        title: "Semantic Search",
        description: "Build a semantic search engine using vector database",
        difficulty: "Easy",
        points: 20,
      },
      {
        id: "vector-2",
        title: "Recommendation System",
        description: "Create a recommendation engine with vector similarity",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "vector-3",
        title: "Hybrid Search",
        description: "Implement hybrid search combining vectors and metadata",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
  {
    id: "ai-ethics",
    title: "AI Ethics & Responsible AI",
    description: "Build AI systems that are fair, transparent, and accountable",
    category: "AI Tools",
    difficulty: "Intermediate",
    badge: "Critical",
    icon: "brain",
    explain:
      "This cheatsheet delves into AI ethics and responsible AI development, covering principles of fairness, transparency, accountability, and best practices for mitigating bias and ensuring safety.",
    why: "As AI systems become more pervasive, ethical considerations are paramount. Developing AI responsibly ensures fairness, builds trust, and prevents harmful societal impacts, leading to AI that benefits everyone.",
    content: {
      sections: [
        {
          title: "Ethical Principles",
          items: [
            "Fairness: avoid bias and discrimination",
            "Transparency: explain AI decisions",
            "Accountability: clear responsibility for outcomes",
            "Privacy: protect user data",
            "Safety: prevent misuse",
          ],
        },
        {
          title: "Bias & Fairness",
          items: [
            "Data bias: unrepresentative training data",
            "Algorithmic bias: model amplifies existing bias",
            "Measurement bias: flawed evaluation metrics",
            "Fairness metrics: demographic parity, equal opportunity",
            "Bias mitigation: pre-processing, in-processing, post-processing",
          ],
        },
        {
          title: "Transparency & Explainability",
          items: [
            "Model interpretability: understand how models work",
            "Feature importance: which inputs matter most",
            "LIME/SHAP: explain individual predictions",
            "Attention visualization: see what model focuses on",
            "Documentation: model cards, datasheets",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Diverse training data and evaluation",
            "Regular bias audits and testing",
            "Human oversight for high-stakes decisions",
            "Clear communication about AI limitations",
            "Feedback mechanisms for users to report issues",
          ],
        },
      ],
      tips: [
        "Test models on diverse demographic groups",
        "Document data sources and model limitations",
        "Involve ethicists and domain experts in design",
        "Provide opt-out options for AI features",
      ],
      resources: [
        { title: "Google AI Principles", url: "https://ai.google/responsibility/responsible-ai-practices/" },
        { title: "Fairness Indicators", url: "https://www.tensorflow.org/responsible_ai/fairness_indicators/guide" },
      ],
    },
    challenges: [
      {
        id: "ethics-1",
        title: "Bias Audit",
        description: "Audit a model for bias across demographic groups",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "ethics-2",
        title: "Model Card",
        description: "Create comprehensive documentation for an AI model",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "ethics-3",
        title: "Fair AI System",
        description: "Build an AI system with fairness constraints and monitoring",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "chatbot-patterns",
    title: "Chatbot Design Patterns",
    description: "Best practices for conversational AI interfaces",
    category: "AI Tools",
    difficulty: "Intermediate",
    badge: null,
    icon: "brain",
    explain:
      "This cheatsheet outlines effective chatbot design patterns, focusing on conversation design, UI elements, intent recognition, and advanced features for creating engaging and useful conversational AI.",
    why: "Well-designed chatbots enhance user experience by providing quick, convenient access to information and services. Applying established design patterns ensures chatbots are helpful, intuitive, and efficient.",
    content: {
      sections: [
        {
          title: "Conversation Design",
          items: [
            "Clear purpose: define what chatbot can and can't do",
            "Natural language: conversational, not robotic",
            "Turn-taking: appropriate response timing",
            "Context awareness: remember conversation history",
            "Graceful degradation: handle misunderstandings",
          ],
        },
        {
          title: "UI Patterns",
          items: [
            "Typing indicators: show bot is processing",
            "Suggested responses: guide user with quick replies",
            "Rich media: images, cards, buttons",
            "Error messages: helpful, not frustrating",
            "Conversation history: scrollable chat log",
          ],
        },
        {
          title: "Intent & Entity Recognition",
          items: [
            "Intent classification: understand user goal",
            "Entity extraction: identify key information",
            "Slot filling: collect required parameters",
            "Confirmation: verify understanding before action",
            "Disambiguation: clarify ambiguous requests",
          ],
        },
        {
          title: "Advanced Features",
          items: [
            "Multi-turn conversations: maintain context",
            "Proactive suggestions: anticipate user needs",
            "Personalization: adapt to user preferences",
            "Handoff to human: escalate when needed",
            "Analytics: track conversation success",
          ],
        },
      ],
      tips: [
        "Set clear expectations about capabilities upfront",
        "Provide easy way to reach human support",
        "Use personality consistently but don't overdo it",
        "Test with real users and iterate based on feedback",
      ],
      resources: [
        { title: "Conversation Design", url: "https://developers.google.com/assistant/conversation-design" },
        { title: "Chatbot UX", url: "https://www.nngroup.com/articles/chatbots/" },
      ],
    },
    challenges: [
      {
        id: "chatbot-1",
        title: "FAQ Bot",
        description: "Build a chatbot that answers common questions with intent recognition",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "chatbot-2",
        title: "Task-Oriented Bot",
        description: "Create a bot that completes multi-step tasks with slot filling",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "chatbot-3",
        title: "Advanced Conversational AI",
        description: "Build a sophisticated bot with context, personalization, and handoff",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "human-in-the-loop",
    title: "Human-in-the-Loop AI",
    description: "Combine human judgment with AI automation",
    category: "AI Tools",
    difficulty: "Intermediate",
    badge: null,
    icon: "brain",
    explain:
      "Human-in-the-Loop (HITL) AI systems leverage human expertise to improve AI performance, especially for complex tasks or low-confidence predictions. This cheatsheet covers HITL patterns and implementation.",
    why: "HITL is essential for building robust and reliable AI systems, particularly in critical domains. It allows AI to learn from human feedback, handle edge cases, and ensure accuracy and safety, while also enabling human oversight.",
    content: {
      sections: [
        {
          title: "HITL Patterns",
          items: [
            "Review and approve: human validates AI decisions",
            "Active learning: human labels uncertain examples",
            "Correction: human fixes AI mistakes",
            "Escalation: AI defers to human for complex cases",
            "Collaboration: human and AI work together",
          ],
        },
        {
          title: "When to Use HITL",
          items: [
            "High-stakes decisions: medical, legal, financial",
            "Low confidence predictions: uncertain AI outputs",
            "Edge cases: unusual or rare scenarios",
            "Continuous improvement: collect training data",
            "Regulatory requirements: human oversight mandated",
          ],
        },
        {
          title: "UX Design",
          items: [
            "Clear confidence indicators for AI predictions",
            "Easy review interface for human validators",
            "Batch review for efficiency",
            "Feedback mechanisms to improve AI",
            "Analytics on human vs AI performance",
          ],
        },
        {
          title: "Implementation",
          items: [
            "Confidence thresholds: auto-approve high confidence",
            "Queue management: prioritize items for review",
            "Reviewer assignment: route to appropriate expert",
            "Audit trail: log all decisions and changes",
            "Model retraining: incorporate human feedback",
          ],
        },
      ],
      tips: [
        "Start with more human oversight, reduce as AI improves",
        "Make review process fast and intuitive",
        "Track agreement between human and AI decisions",
        "Use human feedback to continuously improve AI",
      ],
      resources: [
        { title: "Human-in-the-Loop ML", url: "https://www.manning.com/books/human-in-the-loop-machine-learning" },
        { title: "Active Learning", url: "https://modal-python.readthedocs.io/en/latest/" },
      ],
    },
    challenges: [
      {
        id: "hitl-1",
        title: "Review Interface",
        description: "Design a UI for humans to review and approve AI predictions",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "hitl-2",
        title: "Active Learning System",
        description: "Build a system that identifies uncertain examples for human labeling",
        difficulty: "Medium",
        points: 30,
      },
      {
        id: "hitl-3",
        title: "Hybrid AI System",
        description: "Create a complete HITL system with escalation and feedback loops",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "markdown-with-ai",
    title: "Markdown for AI Applications",
    description: "Use markdown for structured AI inputs and outputs",
    category: "AI Tools",
    difficulty: "Beginner",
    badge: null,
    icon: "brain",
    explain:
      "This cheatsheet demonstrates how to effectively use Markdown for structuring prompts given to AI models and for formatting AI-generated responses, enhancing clarity and usability.",
    why: "Markdown provides a simple yet powerful way to format text, making it ideal for creating structured AI prompts and rendering AI outputs. It improves readability and allows for rich formatting like code blocks and lists, crucial for complex AI interactions.",
    content: {
      sections: [
        {
          title: "Markdown Basics",
          items: [
            "Headers: # H1, ## H2, ### H3",
            "Emphasis: *italic*, **bold**, ***bold italic***",
            "Lists: - unordered, 1. ordered",
            "Links: [text](url)",
            "Code: `inline` and ```language blocks```",
          ],
        },
        {
          title: "AI Prompt Formatting",
          items: [
            "Use headers to structure complex prompts",
            "Code blocks for examples and templates",
            "Lists for step-by-step instructions",
            "Bold for emphasis on key requirements",
            "Separators (---) to divide sections",
          ],
        },
        {
          title: "AI Output Formatting",
          items: [
            "Request markdown in system prompt",
            "Structured responses with headers",
            "Code blocks for generated code",
            "Tables for data presentation",
            "Lists for step-by-step explanations",
          ],
        },
        {
          title: "Rendering Markdown",
          items: [
            "React: react-markdown library",
            "Syntax highlighting: prism.js, highlight.js",
            "Custom components for special elements",
            "Sanitization: prevent XSS attacks",
            "Styling: CSS for markdown elements",
          ],
        },
      ],
      tips: [
        "Use markdown to make prompts more readable",
        "Request specific markdown formatting in prompts",
        "Sanitize markdown before rendering to prevent XSS",
        "Use syntax highlighting for code blocks",
      ],
      resources: [
        { title: "Markdown Guide", url: "https://www.markdownguide.org/" },
        { title: "react-markdown", url: "https://github.com/remarkjs/react-markdown" },
      ],
    },
    challenges: [
      {
        id: "markdown-1",
        title: "Markdown Renderer",
        description: "Build a React component that renders markdown with syntax highlighting",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "markdown-2",
        title: "AI Chat with Markdown",
        description: "Create a chat interface that renders AI responses as formatted markdown",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "markdown-3",
        title: "Markdown Editor",
        description: "Build a live markdown editor with preview for AI prompts",
        difficulty: "Medium",
        points: 25,
      },
    ],
  },
  {
    id: "storybook",
    title: "Storybook for Component Development",
    description: "Build and document UI components in isolation with Storybook",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "book",
    explain:
      "Storybook is a development environment for UI components. It lets you build components in isolation, test different states, and create living documentation. Think of it as a workshop where you can craft and perfect each component before integrating it into your app.",
    why: "Storybook speeds up development by letting you work on components without running your entire app. It helps catch bugs early, makes testing easier, and creates automatic documentation that keeps your team aligned. It's essential for building robust design systems.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Stories: Examples of component states - Each story shows one variation",
            "Args: Component props that can be controlled - Interactive controls in UI",
            "Decorators: Wrappers that add context - Providers, themes, layouts",
            "Addons: Extend functionality - Accessibility, interactions, docs",
            "CSF: Component Story Format - Standard way to write stories",
          ],
        },
        {
          title: "Getting Started",
          items: [
            "Install: npx storybook@latest init",
            "Run: npm run storybook",
            "Create story: ComponentName.stories.tsx",
            "Export default: Component metadata",
            "Export stories: Different component states",
          ],
        },
        {
          title: "Writing Stories",
          items: [
            "Default export: Define component metadata and args",
            "Named exports: Each export is a story",
            "Args: Define props with controls",
            "ArgTypes: Customize control types",
            "Play function: Simulate user interactions",
          ],
        },
        {
          title: "Essential Addons",
          items: [
            "Controls: Interactive prop editing",
            "Actions: Log event handlers",
            "Docs: Auto-generated documentation",
            "Accessibility: a11y testing",
            "Interactions: Test user flows",
            "Viewport: Test responsive designs",
          ],
        },
      ],
      tips: [
        "Start with basic stories, add complexity gradually",
        "Use args for all component props to enable controls",
        "Create stories for edge cases (empty states, errors, loading)",
        "Use decorators for global providers (theme, router, etc.)",
        "Leverage play functions to test interactions automatically",
      ],
      resources: [
        { title: "Storybook Documentation", url: "https://storybook.js.org/docs" },
        { title: "Component Story Format", url: "https://storybook.js.org/docs/api/csf" },
      ],
    },
    challenges: [
      {
        id: "storybook-1",
        title: "Create Basic Button Stories",
        description: "Set up Storybook and create stories for a button component",
        difficulty: "Easy",
        points: 15,
        answer: [
          "Install Storybook: npx storybook@latest init",
          "Create Button.stories.tsx in same folder as Button component",
          "Add default export with component metadata",
          "Create Primary story with default props",
          "Create Secondary, Large, Small stories for variants",
          "Add args for label, onClick, disabled props",
          "Run storybook and verify all stories render correctly",
        ],
      },
      {
        id: "storybook-2",
        title: "Interactive Form Component",
        description: "Build stories for a form with validation and different states",
        difficulty: "Medium",
        points: 25,
        answer: [
          "Create Form.stories.tsx with metadata",
          "Add decorators for form providers if needed",
          "Create stories: Empty, Filled, Validating, Error, Success",
          "Use args to control form values and validation state",
          "Add play function to simulate user input",
          "Use @storybook/addon-interactions to test form submission",
          "Document validation rules in story descriptions",
        ],
      },
      {
        id: "storybook-3",
        title: "Complete Design System Documentation",
        description: "Set up comprehensive Storybook for entire component library",
        difficulty: "Hard",
        points: 40,
        answer: [
          "Organize stories by category (Forms, Layout, Navigation, etc.)",
          "Create MDX docs pages for design principles and guidelines",
          "Set up global decorators for theme provider",
          "Add accessibility addon and test all components",
          "Create interaction tests for complex components",
          "Set up Chromatic for visual regression testing",
          "Configure viewport addon for responsive testing",
          "Add custom toolbar for theme switching",
          "Deploy Storybook to hosting for team access",
        ],
      },
    ],
  },
  {
    id: "playwright",
    title: "Playwright E2E Testing",
    description: "Write reliable end-to-end tests with Playwright for web applications",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "test-tube",
    explain:
      "Playwright is a testing framework that lets you automate browser interactions to test your web app like a real user would. It can test across Chrome, Firefox, and Safari, and even test mobile viewports.",
    why: "E2E tests catch bugs that unit tests miss by testing the entire user journey. Playwright is fast, reliable, and has great developer experience with auto-waiting, screenshots, and video recording. It gives you confidence that your app works correctly before deploying.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Browser context: Isolated browser session - Like incognito mode",
            "Page: Single browser tab - Where tests interact with your app",
            "Locators: Find elements on page - CSS, text, role-based selectors",
            "Actions: Interact with elements - Click, type, select, etc.",
            "Assertions: Verify expected behavior - Check text, visibility, values",
          ],
        },
        {
          title: "Getting Started",
          items: [
            "Install: npm init playwright@latest",
            "Run tests: npx playwright test",
            "Debug: npx playwright test --debug",
            "UI mode: npx playwright test --ui",
            "Codegen: npx playwright codegen [url]",
          ],
        },
        {
          title: "Writing Tests",
          items: [
            "test('description', async ({ page }) => {}): Basic test structure",
            "await page.goto('url'): Navigate to page",
            "await page.locator('selector').click(): Interact with elements",
            "await expect(locator).toBeVisible(): Assert expectations",
            "await page.screenshot(): Capture visual state",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Use role-based locators: getByRole('button', { name: 'Submit' })",
            "Avoid brittle selectors: Don't rely on CSS classes or IDs",
            "Use test fixtures: Share setup code across tests",
            "Parallel execution: Run tests concurrently for speed",
            "Visual regression: Compare screenshots to catch UI bugs",
          ],
        },
      ],
      tips: [
        "Use Playwright's codegen to generate test code by recording interactions",
        "Prefer user-facing locators (role, label, text) over CSS selectors",
        "Use page.waitForLoadState() for dynamic content",
        "Take screenshots on failure for easier debugging",
        "Run tests in headed mode during development to see what's happening",
      ],
      resources: [
        { title: "Playwright Documentation", url: "https://playwright.dev/" },
        { title: "Best Practices Guide", url: "https://playwright.dev/docs/best-practices" },
      ],
    },
    challenges: [
      {
        id: "playwright-1",
        title: "Login Flow Test",
        description: "Write a test that logs in a user and verifies dashboard access",
        difficulty: "Easy",
        points: 15,
        answer: [
          "Install Playwright: npm init playwright@latest",
          "Create tests/login.spec.ts file",
          "Write test: Navigate to login page",
          "Fill email and password fields using getByLabel()",
          "Click submit button using getByRole('button')",
          "Assert redirect to dashboard with expect(page).toHaveURL()",
          "Verify user name appears using expect(page.getByText())",
        ],
      },
      {
        id: "playwright-2",
        title: "Form Validation Testing",
        description: "Test form validation with multiple error scenarios",
        difficulty: "Medium",
        points: 25,
        answer: [
          "Create test file for form component",
          "Test empty submission: Click submit, verify error messages appear",
          "Test invalid email: Enter bad email, verify specific error message",
          "Test password requirements: Test too short, no special chars, etc.",
          "Test successful submission: Fill valid data, verify success message",
          "Use test.describe() to group related tests",
          "Add beforeEach() to navigate to form page",
          "Use custom fixtures for test data",
        ],
      },
      {
        id: "playwright-3",
        title: "Complete E2E User Journey",
        description: "Test full user flow from signup to completing a task",
        difficulty: "Hard",
        points: 35,
        answer: [
          "Create multi-step test: Signup → Login → Create item → Edit → Delete",
          "Use test.step() to organize test into logical sections",
          "Set up test fixtures for user data and cleanup",
          "Add authentication state persistence to skip login in subsequent tests",
          "Test error handling: Network failures, validation errors",
          "Add visual regression tests with screenshots",
          "Test across multiple browsers (Chromium, Firefox, WebKit)",
          "Set up CI/CD integration to run tests on every PR",
        ],
      },
    ],
  },
  {
    id: "jest",
    title: "Jest Unit Testing",
    description: "Write fast, reliable unit tests for JavaScript and TypeScript with Jest",
    category: "Web Development",
    difficulty: "Beginner",
    badge: null,
    icon: "check-circle",
    explain:
      "Jest is a testing framework that makes it easy to write unit tests for your code. It comes with everything you need: test runner, assertion library, mocking, and coverage reporting all in one package.",
    why: "Unit tests catch bugs early, make refactoring safer, and serve as living documentation for your code. Jest is fast, has great error messages, and works seamlessly with React, TypeScript, and modern JavaScript. It's the industry standard for testing JavaScript applications.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Test suites: describe() blocks that group related tests",
            "Test cases: test() or it() functions that test one thing",
            "Assertions: expect() statements that verify behavior",
            "Matchers: Methods like toBe(), toEqual(), toContain()",
            "Mocks: Fake functions and modules for isolated testing",
          ],
        },
        {
          title: "Getting Started",
          items: [
            "Install: npm install --save-dev jest",
            "Add script: 'test': 'jest' in package.json",
            "Run tests: npm test",
            "Watch mode: npm test -- --watch",
            "Coverage: npm test -- --coverage",
          ],
        },
        {
          title: "Writing Tests",
          items: [
            "describe('Component', () => {}): Group related tests",
            "test('does something', () => {}): Individual test case",
            "expect(value).toBe(expected): Assert exact equality",
            "expect(value).toEqual(expected): Assert deep equality",
            "beforeEach(() => {}): Setup before each test",
          ],
        },
        {
          title: "Common Matchers",
          items: [
            "toBe(): Exact equality (===)",
            "toEqual(): Deep equality for objects/arrays",
            "toBeTruthy() / toBeFalsy(): Boolean checks",
            "toContain(): Array or string contains value",
            "toThrow(): Function throws error",
            "toHaveBeenCalled(): Mock function was called",
          ],
        },
      ],
      tips: [
        "Write tests before fixing bugs to prevent regressions",
        "Test behavior, not implementation details",
        "Use descriptive test names that explain what's being tested",
        "Keep tests simple and focused on one thing",
        "Use test.only() to run a single test during development",
      ],
      resources: [
        { title: "Jest Documentation", url: "https://jestjs.io/docs/getting-started" },
        { title: "Testing Best Practices", url: "https://jestjs.io/docs/testing-best-practices" },
      ],
    },
    challenges: [
      {
        id: "jest-1",
        title: "Test Utility Functions",
        description: "Write unit tests for common utility functions",
        difficulty: "Easy",
        points: 10,
        answer: [
          "Create utils.test.ts file next to utils.ts",
          "Import functions to test",
          "Write describe block: describe('formatCurrency', () => {})",
          "Add test cases for different inputs: positive, negative, zero",
          "Use expect().toBe() for exact matches",
          "Test edge cases: null, undefined, very large numbers",
          "Run tests with npm test",
        ],
      },
      {
        id: "jest-2",
        title: "Test React Component",
        description: "Write tests for a React component with user interactions",
        difficulty: "Medium",
        points: 20,
        answer: [
          "Install React Testing Library: npm install --save-dev @testing-library/react",
          "Create Component.test.tsx file",
          "Import render, screen, fireEvent from testing library",
          "Test initial render: expect(screen.getByText('...')).toBeInTheDocument()",
          "Test user interaction: fireEvent.click(screen.getByRole('button'))",
          "Test state changes: Verify UI updates after interaction",
          "Test props: Render with different props and verify behavior",
          "Mock external dependencies with jest.mock()",
        ],
      },
      {
        id: "jest-3",
        title: "Test Async Operations",
        description: "Write tests for async functions and API calls",
        difficulty: "Hard",
        points: 30,
        answer: [
          "Create async test: test('fetches data', async () => {})",
          "Mock fetch API: jest.spyOn(global, 'fetch').mockResolvedValue()",
          "Use await for async operations",
          "Test success case: Verify data is returned correctly",
          "Test error case: Mock rejected promise, verify error handling",
          "Test loading states: Verify loading indicator appears/disappears",
          "Use waitFor() for async state updates",
          "Clean up mocks: afterEach(() => jest.restoreAllMocks())",
          "Test retry logic and timeout scenarios",
        ],
      },
    ],
  },
  {
    id: "remote-observer",
    title: "Remote Observer",
    description: "Real-time collaboration and feedback for remote teams",
    category: "Collaboration Tools",
    difficulty: "Intermediate",
    badge: "New",
    icon: "users",
    explain:
      "Remote Observer is a tool that helps remote teams collaborate more effectively by providing real-time feedback and visibility into each other's work. Think of it like a shared whiteboard where everyone can see and comment on progress simultaneously, making it easier to stay in sync.",
    why: "In remote work, it's easy to lose context and feel disconnected. Remote Observer fosters transparency and shared understanding by allowing teams to see what others are working on, provide instant feedback, and resolve issues quickly, leading to smoother workflows and better team cohesion.",
    content: {
      sections: [
        {
          title: "What is Remote Observer?",
          items: [
            "Real-time collaboration platform for distributed teams",
            "Enables shared visibility and instant feedback loops",
            "Reduces communication friction and misunderstandings",
            "Supports various workflows: design reviews, code syncs, project planning",
          ],
        },
        {
          title: "Key Features",
          items: [
            "Shared screen/canvas: real-time view of collaborators' work",
            "Annotation tools: draw, comment, and highlight directly on shared content",
            "Live chat and presence indicators: see who's online and active",
            "Session recording: capture collaborative sessions for later review",
            "Integration with project management tools",
          ],
        },
        {
          title: "Use Cases",
          items: [
            "Remote design reviews: get instant feedback on mockups",
            "Pair programming: collaborate on code in real-time",
            "Virtual workshops: conduct interactive sessions",
            "Project status updates: share progress visually",
            "Onboarding new team members: walkthroughs and introductions",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Define clear goals for each collaborative session",
            "Use annotation tools effectively for specific feedback",
            "Encourage active participation from all team members",
            "Follow up on feedback and action items promptly",
            "Establish norms for using the tool to avoid distraction",
          ],
        },
      ],
      tips: [
        "Use it for quick sync-ups, not lengthy meetings",
        "Keep annotations concise and actionable",
        "Ensure good audio/video quality for clear communication",
        "Leverage session recordings for asynchronous follow-ups",
        "Integrate with your existing communication tools",
      ],
      resources: [
        { title: "Remote Observer Documentation", url: "https://docs.remoteobserver.example.com" },
        { title: "Remote Collaboration Best Practices", url: "https://www.atlassian.com/remote-work" },
      ],
    },
    challenges: [
      {
        id: "remote-observer-1",
        title: "Design Feedback Session",
        description: "Conduct a remote design review session using Remote Observer for instant feedback",
        difficulty: "Easy",
        points: 10,
      },
      {
        id: "remote-observer-2",
        title: "Collaborative Problem Solving",
        description: "Use Remote Observer to brainstorm and solve a complex technical challenge with your team",
        difficulty: "Medium",
        points: 20,
      },
      {
        id: "remote-observer-3",
        title: "Remote Workshop Facilitation",
        description: "Facilitate an interactive remote workshop using Remote Observer's collaboration features",
        difficulty: "Hard",
        points: 30,
      },
    ],
  },
  {
    id: "cloud-architecture-patterns",
    title: "Cloud Architecture Patterns",
    description: "Design scalable, resilient, and cost-effective cloud solutions",
    category: "DevOps",
    difficulty: "Advanced",
    badge: null,
    icon: "cloud",
    explain:
      "This cheatsheet covers common architectural patterns for building robust applications in the cloud. It focuses on principles for scalability, reliability, security, and cost-optimization, applicable across major cloud providers.",
    why: "Effective cloud architecture is crucial for building modern applications that can handle fluctuating demand, remain available, and operate efficiently. Understanding these patterns ensures your cloud solutions are robust, maintainable, and cost-effective.",
    content: {
      sections: [
        {
          title: "Scalability Patterns",
          items: [
            "Horizontal scaling: Add more instances",
            "Vertical scaling: Increase instance size",
            "Load balancing: Distribute traffic across instances",
            "Auto-scaling: Automatically adjust capacity",
            "Caching: Reduce load on backend services",
          ],
        },
        {
          title: "Reliability Patterns",
          items: [
            "Redundancy: Multiple instances/regions for fault tolerance",
            "Failover: Automatic switching to backup systems",
            "Circuit breaker: Prevent cascading failures",
            "Retries and idempotency: Handle transient errors",
            "Disaster recovery: Plan for major outages",
          ],
        },
        {
          title: "Security Patterns",
          items: [
            "Principle of least privilege: Grant minimal necessary permissions",
            "Network segmentation: Isolate sensitive resources",
            "Encryption: Data at rest and in transit",
            "Identity and Access Management (IAM): Secure authentication and authorization",
            "Security monitoring and logging",
          ],
        },
        {
          title: "Cost Optimization Patterns",
          items: [
            "Right-sizing instances: Choose appropriate compute resources",
            "Serverless computing: Pay-per-use model",
            "Spot instances: Use discounted, interruptible compute",
            "Data lifecycle management: Archive or delete old data",
            "Optimize storage costs: Choose appropriate storage tiers",
          ],
        },
        {
          title: "Common Architectures",
          items: [
            "Microservices: Small, independent services",
            "Event-driven architecture: React to events",
            "Serverless architecture: Managed infrastructure",
            "Containerization: Docker & Kubernetes",
            "Multi-region and multi-cloud deployments",
          ],
        },
      ],
      tips: [
        "Design for failure: Assume components will fail",
        "Automate everything: deployments, scaling, monitoring",
        "Monitor costs proactively",
        "Start simple and iterate on your architecture",
        "Choose patterns appropriate for your workload",
      ],
      resources: [
        { title: "AWS Well-Architected Framework", url: "https://aws.amazon.com/architecture-whitepapers/" },
        {
          title: "Azure Well-Architected Framework",
          url: "https://docs.microsoft.com/en-us/azure/architecture/framework/",
        },
        { title: "Google Cloud Architecture Center", url: "https://cloud.google.com/architecture/framework" },
      ],
    },
    challenges: [
      {
        id: "cloud-arch-1",
        title: "Scalable Web Application",
        description: "Design a web application architecture that can scale to handle millions of users",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "cloud-arch-2",
        title: "Resilient Microservices",
        description: "Design a microservices architecture with high availability and fault tolerance",
        difficulty: "Hard",
        points: 35,
      },
      {
        id: "cloud-arch-3",
        title: "Cost-Optimized Serverless",
        description: "Design a serverless solution optimized for cost-efficiency and performance",
        difficulty: "Hard",
        points: 40,
      },
    ],
  },
  {
    id: "graphql-apis",
    title: "GraphQL APIs",
    description: "Build efficient and flexible data APIs with GraphQL",
    category: "Web Development",
    difficulty: "Intermediate",
    badge: null,
    icon: "code",
    explain:
      "GraphQL is a query language for APIs that allows clients to request exactly the data they need, and nothing more. This makes APIs more efficient and flexible compared to traditional REST APIs, reducing over-fetching and under-fetching of data.",
    why: "GraphQL empowers clients by letting them specify their data requirements precisely. This leads to faster data loading, reduced network traffic, and more efficient development as clients and servers can evolve independently. It's ideal for complex applications with varied data needs.",
    content: {
      sections: [
        {
          title: "Core Concepts",
          items: [
            "Schema Definition Language (SDL): Define types, queries, mutations, subscriptions",
            "Queries: Fetching data (like GET requests)",
            "Mutations: Modifying data (like POST, PUT, DELETE requests)",
            "Resolvers: Functions that fetch data for each field",
            "Type system: Strongly typed schema",
          ],
        },
        {
          title: "Schema Design",
          items: [
            "Define clear types for your data",
            "Use queries for read operations",
            "Use mutations for write operations",
            "Implement relationships between types",
            "Add descriptions for schema clarity",
          ],
        },
        {
          title: "Implementing a GraphQL Server",
          items: [
            "Choose a framework: Apollo Server, Express-GraphQL",
            "Define your schema using SDL",
            "Implement resolvers to fetch data",
            "Connect to databases or other data sources",
            "Handle errors gracefully",
          ],
        },
        {
          title: "Client-Side Usage",
          items: [
            "Use clients like Apollo Client, Relay, or URQL",
            "Write GraphQL queries and mutations",
            "Cache data and manage state",
            "Handle loading and error states",
          ],
        },
        {
          title: "Best Practices",
          items: [
            "Keep schemas organized and well-documented",
            "Implement pagination for large datasets",
            "Use DataLoader for efficient batching of requests",
            "Implement proper error handling and logging",
            "Consider security: authentication, authorization, rate limiting",
          ],
        },
      ],
      tips: [
        "Start with a clear understanding of your data graph",
        "Use introspection for schema exploration",
        "Implement caching to improve performance",
        "Batch N+1 queries using DataLoader",
        "Provide clear error messages in responses",
      ],
      resources: [
        { title: "GraphQL Official Documentation", url: "https://graphql.org/learn/" },
        { title: "Apollo GraphQL", url: "https://www.apollographql.com/docs/" },
      ],
    },
    challenges: [
      {
        id: "graphql-1",
        title: "Build a Simple API",
        description: "Create a GraphQL API with basic queries and mutations",
        difficulty: "Easy",
        points: 15,
      },
      {
        id: "graphql-2",
        title: "Complex Data Fetching",
        description: "Implement an API with nested queries and relationships, using DataLoader",
        difficulty: "Medium",
        points: 25,
      },
      {
        id: "graphql-3",
        title: "Real-time Updates",
        description: "Add GraphQL subscriptions for real-time data updates",
        difficulty: "Hard",
        points: 35,
      },
    ],
  },
]

export function getCheatsheetById(id: string): Cheatsheet | undefined {
  return cheatsheets.find((sheet) => sheet.id === id)
}

export function getCheatsheetsByCategory(category: string): Cheatsheet[] {
  if (category === "All") return cheatsheets
  return cheatsheets.filter((sheet) => sheet.category === category)
}

export function searchCheatsheets(query: string): Cheatsheet[] {
  const lowercaseQuery = query.toLowerCase()
  return cheatsheets.filter(
    (sheet) =>
      sheet.title.toLowerCase().includes(lowercaseQuery) ||
      sheet.description.toLowerCase().includes(lowercaseQuery) ||
      sheet.category.toLowerCase().includes(lowercaseQuery),
  )
}
