export interface Resource {
  id: string;
  title: string;
  description: string;
  icon: string;
  link: string;
  category: "community" | "learning" | "tools";
}

export const resources: Resource[] = [
  {
    id: "github",
    title: "GitHub",
    description: "Code repositories and projects",
    icon: "📦",
    link: "https://github.com/gdgc-mlrit",
    category: "community",
  },
  {
    id: "discord",
    title: "Discord",
    description: "Join our community chat",
    icon: "💬",
    link: "https://discord.gg/gdgc-mlrit",
    category: "community",
  },
  {
    id: "slides",
    title: "Slides",
    description: "Presentation materials from our events",
    icon: "📊",
    link: "https://drive.google.com/gdg-slides",
    category: "learning",
  },
  {
    id: "recordings",
    title: "Recordings",
    description: "Event recordings and videos",
    icon: "🎥",
    link: "https://youtube.com/@gdg-yourcollege",
    category: "learning",
  },
  {
    id: "documentation",
    title: "Documentation",
    description: "Technical documentation and guides",
    icon: "📚",
    link: "https://docs.gdgc-mlrit.com",
    category: "learning",
  },
  {
    id: "newsletter",
    title: "Newsletter",
    description: "Subscribe to our monthly newsletter",
    icon: "📧",
    link: "https://newsletter.gdgc-mlrit.com",
    category: "community",
  },
];

