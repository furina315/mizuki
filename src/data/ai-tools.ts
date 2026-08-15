export type AIToolCategory =
  | "chat"
  | "coding"
  | "image"
  | "audio"
  | "video"
  | "writing"
  | "search"
  | "other";

export type AIToolFrequency =
  | "daily"
  | "weekly"
  | "occasional"
  | "experimental";

export type LocaleString = Partial<
  Record<"en" | "zh_CN" | "zh_TW" | "ja", string>
>;

export function getLocaleString(value: LocaleString, lang: string): string {
  return value[lang as keyof LocaleString] ?? value["en"] ?? "";
}

export interface AITool {
  id: string;
  name: string;
  description: LocaleString;
  icon: string;
  category: AIToolCategory;
  frequency: AIToolFrequency;
  url?: string;
  usage?: LocaleString;
  tags?: string[];
  color?: string;
}

// Replace the examples below with your own AI tools
export const aiToolsData: AITool[] = [
  {
    id: "google-gemini",
    name: "Google Gemini",
    description: {
      en: "Multimodal AI model by Google, excelling in reasoning, coding, and context comprehension.",
      zh_CN:
        "由Google开发的多模态大模型，擅长深度逻辑推理、代码构建与多模态分析。",
    },
    icon: "simple-icons:googlegemini",
    category: "chat",
    frequency: "daily",
    url: "https://gemini.google.com",
    usage: {
      en: "Coding assistance, architecture design, technical exploration",
      zh_CN: "代码构建、技术排错、方案构思与日常提效",
    },
    tags: ["Chat", "Coding"],
    color: "#4E82EE",
  },
  {
    id: "claude-opus-5",
    name: "Claude Opus 5",
    description: {
      en: "Anthropic's flagship model designed for complex analysis, nuanced writing, and advanced coding.",
      zh_CN:
        "Anthropic旗下旗舰模型，擅长复杂逻辑攻坚、高难度代码架构与细腻文本表达。",
    },
    icon: "simple-icons:claude",
    category: "coding",
    frequency: "weekly",
    url: "https://claude.ai",
    usage: {
      en: "System architecture, code refactoring, complex reasoning",
      zh_CN: "复杂问题推演、长代码重构与系统架构设计",
    },
    tags: ["Coding"],
    color: "#D97757",
  },
  {
    id: "deepseek-v4-flash",
    name: "DeepSeek V4 Flash",
    description: {
      en: "High-speed reasoning and coding model by DeepSeek, delivering ultra-fast inference with strong logic capabilities.",
      zh_CN:
        "DeepSeek推出的极速推理与代码模型，在保持低延迟高吞吐的同时具备出色的逻辑推理能力。",
    },
    icon: "simple-icons:deepseek",
    category: "coding",
    frequency: "daily",
    url: "https://chat.deepseek.com",
    usage: {
      en: "Rapid code generation, quick script drafting, technical lookups",
      zh_CN: "快速代码生成、自动化脚本草拟与即时技术答疑",
    },
    tags: ["Coding", "Chat"],
    color: "#4D6BFE",
  },
];
