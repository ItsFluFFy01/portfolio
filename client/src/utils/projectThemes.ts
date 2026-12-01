import type { Lang } from "../types";

export type ProjectMotif =
  | "waveform"
  | "aura"
  | "hex"
  | "ring"
  | "pipeline"
  | "spark"
  | "warehouse"
  | "chart"
  | "mobile"
  | "cinema"
  | "erp"
  | "book"
  | "bistro"
  | "shield";

export interface ProjectTheme {
  accent: string;
  accent2: string;
  tint: string;
  motif: ProjectMotif;
  badge: { fr: string; en: string };
}

export const PROJECT_THEMES: Record<number, ProjectTheme> = {
  1: {
    accent: "#ff4d79",
    accent2: "#6366f1",
    tint: "rgba(255, 77, 121, 0.14)",
    motif: "waveform",
    badge: { fr: "NLP Temps Réel · Kappa", en: "Real-Time NLP · Kappa" },
  },
  8: {
    accent: "#14b8a6",
    accent2: "#8b5cf6",
    tint: "rgba(20, 184, 166, 0.14)",
    motif: "aura",
    badge: { fr: "Multi-LLM · RAG", en: "Multi-LLM · RAG" },
  },
  4: {
    accent: "#10b981",
    accent2: "#3b82f6",
    tint: "rgba(16, 185, 129, 0.14)",
    motif: "hex",
    badge: { fr: "Blockchain · Sécurité IA", en: "Blockchain · AI Security" },
  },
  5: {
    accent: "#06b6d4",
    accent2: "#8b5cf6",
    tint: "rgba(6, 182, 212, 0.14)",
    motif: "ring",
    badge: { fr: "Système Distribué · SoftwareX", en: "Distributed Systems · SoftwareX" },
  },
  2: {
    accent: "#f97316",
    accent2: "#0ea5e9",
    tint: "rgba(249, 115, 22, 0.14)",
    motif: "pipeline",
    badge: { fr: "IoT · Streaming Big Data", en: "IoT · Big Data Streaming" },
  },
  3: {
    accent: "#f59e0b",
    accent2: "#0d9488",
    tint: "rgba(245, 158, 11, 0.14)",
    motif: "spark",
    badge: { fr: "Benchmark NLP · Transformers", en: "NLP Benchmark · Transformers" },
  },
  6: {
    accent: "#059669",
    accent2: "#0284c7",
    tint: "rgba(5, 150, 105, 0.14)",
    motif: "warehouse",
    badge: { fr: "BI Santé · OLAP & ETL", en: "Healthcare BI · OLAP & ETL" },
  },
  7: {
    accent: "#eab308",
    accent2: "#4f46e5",
    tint: "rgba(234, 179, 8, 0.14)",
    motif: "chart",
    badge: { fr: "DataViz · Power BI", en: "DataViz · Power BI" },
  },
  9: {
    accent: "#22c55e",
    accent2: "#fb7185",
    tint: "rgba(34, 197, 94, 0.14)",
    motif: "mobile",
    badge: { fr: "Android Natif · Kotlin", en: "Native Android · Kotlin" },
  },
  10: {
    accent: "#e11d48",
    accent2: "#f59e0b",
    tint: "rgba(225, 29, 72, 0.14)",
    motif: "cinema",
    badge: { fr: "Billetterie QR · Full-Stack", en: "QR Ticketing · Full-Stack" },
  },
  11: {
    accent: "#9333ea",
    accent2: "#10b981",
    tint: "rgba(147, 51, 234, 0.14)",
    motif: "erp",
    badge: { fr: "ERP · CRM Odoo", en: "ERP · Odoo CRM" },
  },
  12: {
    accent: "#6366f1",
    accent2: "#f43f5e",
    tint: "rgba(99, 102, 241, 0.14)",
    motif: "book",
    badge: { fr: "Mobile · React Native", en: "Mobile · React Native" },
  },
  13: {
    accent: "#ea580c",
    accent2: "#d97706",
    tint: "rgba(234, 88, 12, 0.14)",
    motif: "bistro",
    badge: { fr: "Web · ASP.NET Core", en: "Web · ASP.NET Core" },
  },
  14: {
    accent: "#2563eb",
    accent2: "#10b981",
    tint: "rgba(37, 99, 235, 0.14)",
    motif: "shield",
    badge: { fr: "Signature Électronique · QR", en: "e-Signature · QR" },
  },
};

export function getProjectTheme(id: number, lang: Lang) {
  const theme = PROJECT_THEMES[id] ?? {
    accent: "#818cf8",
    accent2: "#38bdf8",
    tint: "rgba(129, 140, 248, 0.14)",
    motif: "spark" as ProjectMotif,
    badge: { fr: "Projet Ingénierie", en: "Engineering Project" },
  };
  return {
    ...theme,
    badgeLabel: theme.badge[lang],
  };
}
