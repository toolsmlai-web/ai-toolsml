import {
  Brain,
  Briefcase,
  Code,
  FileText,
  Megaphone,
  MessageSquare,
  Music,
  Palette,
  Pen,
  Search,
  Sparkles,
  TrendingUp,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { getToolsByCategory } from "@/data/tools";
import { CATEGORIES, type CategoryValue } from "./constants";

const presentations: Record<
  CategoryValue,
  { icon: LucideIcon; description: string; color: string }
> = {
  writing: {
    icon: Pen,
    description: "Writing assistants and content creation tools",
    color: "from-violet-500 to-purple-600",
  },
  design: {
    icon: Palette,
    description: "Image generation and creative design tools",
    color: "from-pink-500 to-rose-600",
  },
  coding: {
    icon: Code,
    description: "Coding assistants and software development tools",
    color: "from-cyan-500 to-blue-600",
  },
  marketing: {
    icon: Megaphone,
    description: "Marketing, campaigns, and audience analytics tools",
    color: "from-orange-500 to-amber-600",
  },
  productivity: {
    icon: Zap,
    description: "Tools for personal and team productivity",
    color: "from-emerald-500 to-teal-600",
  },
  audio: {
    icon: Music,
    description: "Audio, voice, and music tools",
    color: "from-sky-500 to-cyan-600",
  },
  video: {
    icon: Video,
    description: "Video creation, editing, and production tools",
    color: "from-red-500 to-pink-600",
  },
  research: {
    icon: Search,
    description: "Research and information discovery tools",
    color: "from-indigo-500 to-violet-600",
  },
  data: {
    icon: Brain,
    description: "Data analysis and intelligence tools",
    color: "from-blue-500 to-indigo-600",
  },
  automation: {
    icon: Sparkles,
    description: "Workflow and task automation tools",
    color: "from-emerald-500 to-teal-600",
  },
  sales: {
    icon: Briefcase,
    description: "Sales and customer relationship tools",
    color: "from-amber-500 to-orange-600",
  },
  social: {
    icon: MessageSquare,
    description: "Social media publishing and management tools",
    color: "from-rose-500 to-pink-600",
  },
  seo: {
    icon: TrendingUp,
    description: "Search optimization and content strategy tools",
    color: "from-blue-500 to-cyan-600",
  },
};

export const getPopulatedCategories = () =>
  CATEGORIES.map((category) => ({
    ...category,
    ...presentations[category.value],
    toolCount: getToolsByCategory(category.value).length,
  })).filter((category) => category.toolCount > 0);
