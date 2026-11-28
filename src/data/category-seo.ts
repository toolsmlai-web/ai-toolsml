export interface CategorySEO {
  title: string;
  description: string;
  keywords: string;
}

export const categorySEOData: Record<string, CategorySEO> = {
  writing: {
    title: "AI Writing & Content Tools | ToolsML",
    description: "Browse AI writing and content tools, with listing details and provider links where available.",
    keywords: "ai writing tools, ai content creation, writing assistant, gpt writing, content ai, blog ai, marketing copy ai, ai copywriting, content generation"
  },
  design: {
    title: "Design & Creative AI Tools | ToolsML",
    description: "Browse AI design and creative tools, with listing details and provider links where available.",
    keywords: "ai design tool, ai image generator, creative ai, design automation, image editing ai, design workflow, art ai, graphic design ai"
  },
  coding: {
    title: "AI Development Tools: Assistants, Automation & Coding Solutions | ToolsML",
    description: "Browse AI development tools for coding, automation, debugging, and documentation.",
    keywords: "ai coding tool, code assistant, ai developer tool, automated coding, ai code reviewer, ai programming, github copilot, code generation"
  },
  marketing: {
    title: "Marketing AI Tools: Campaign Tools & Analytics Platforms | ToolsML",
    description: "Browse marketing AI tools, with listing details and pricing-model information where available.",
    keywords: "ai marketing tool, campaign analytics, marketing automation, ai ad copy, seo ai, competitor analysis ai, marketing optimization"
  },
  productivity: {
    title: "Productivity AI Tools for Workflow Automation and Optimization | ToolsML",
    description: "Browse AI productivity tools for workflows and task automation.",
    keywords: "ai productivity tool, workflow automation, business automation ai, time management ai, ai optimization, task automation"
  },
  video: {
    title: "Video & Media AI Tools - Creation, Editing, and Enhancement | ToolsML",
    description: "Browse AI video tools for creation, editing, effects, and subtitles.",
    keywords: "ai video tool, video editing ai, video enhancement ai, subtitles ai, automated video creation, video production ai"
  },
  research: {
    title: "Research & Analytics AI Tools - Data Analysis & Information Discovery | ToolsML",
    description: "Browse AI tools for research, data analysis, and information discovery.",
    keywords: "ai analytics tool, data analysis ai, ai research tool, information discovery ai, research automation ai, data insights"
  },
  audio: {
    title: "Audio & Music Generation AI Tools - Sound & Voice Creation | ToolsML",
    description: "Browse AI audio and music tools for sound, voice, and podcast workflows.",
    keywords: "ai audio tool, music generation ai, voice cloning ai, sound effects ai, audio synthesis ai, podcast ai, voice ai"
  },
  "image-generation": {
    title: "AI Image Generation Tools - Create Stunning Images from Text | ToolsML",
    description: "Browse AI image generation tools and compare the listing details available in the directory.",
    keywords: "ai image generation, text to image, ai art generator, dall-e, midjourney, stable diffusion, ai artwork, image ai"
  },
  "developer-tools": {
    title: "AI Developer Tools - Code Completion, Testing & Automation | ToolsML",
    description: "Browse AI developer tools for code completion, testing, debugging, and automation.",
    keywords: "ai developer tools, code completion, automated testing, ci cd ai, development automation, code quality ai"
  },
  chatbots: {
    title: "AI Chatbots - Conversational AI & Customer Service Automation | ToolsML",
    description: "Browse AI chatbot platforms for conversational, customer-service, sales, and support workflows.",
    keywords: "ai chatbot, conversational ai, customer service ai, chat automation, support bot, ai assistant, chatgpt alternatives"
  },
  "machine-learning": {
    title: "Machine Learning & AI Models – Tools for Training and Deployment | ToolsML",
    description: "Browse AI tools for machine-learning model training, deployment, and management.",
    keywords: "ai model tool, machine learning platform, ai training tool, ml deployment, ai custom model, model training, ml ops"
  },
  "document-processing": {
    title: "AI Document Processing - OCR, Extraction & Analysis Tools | ToolsML",
    description: "Browse AI tools for document processing, OCR, data extraction, and analysis.",
    keywords: "ai document processing, ocr ai, document extraction, document analysis ai, pdf processing, document automation"
  },
  data: {
    title: "AI Data Tools - Analysis, Visualization & Data Science | ToolsML",
    description: "Browse AI tools for data analysis, visualization, and data-science workflows.",
    keywords: "ai data tools, data analysis ai, data visualization, data science ai, business intelligence ai, data insights"
  },
  automation: {
    title: "AI Automation Tools - Workflow & Business Process Automation | ToolsML",
    description: "Browse AI tools for workflow, business-process, and task automation.",
    keywords: "ai automation, workflow automation, business process automation, rpa ai, task automation, process optimization"
  }
};

export const getCategorySEO = (category: string): CategorySEO => {
  const categoryKey = category.toLowerCase();
  return categorySEOData[categoryKey] || {
    title: `${category.charAt(0).toUpperCase() + category.slice(1)} AI Tools | ToolsML`,
    description: `Browse AI tools for ${category} and compare the listing details available in the directory.`,
    keywords: `${category} ai tools, ${category} artificial intelligence, ${category} automation`
  };
};
