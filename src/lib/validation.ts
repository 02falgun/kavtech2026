import type { NextRequest } from "next/server";
import type {
  ExperienceItem,
  PortfolioContent,
  ProjectCategory,
  ProjectItem,
} from "@/data/site";

export const PROJECT_TINT_PRESETS: Record<
  ProjectCategory,
  { tintClass: string; badgeClass: string; accentHex: string }
> = {
  AI: {
    tintClass: "from-[#EFEAFF] via-[#E4E8FF] to-[#D9F0FA]",
    badgeClass: "bg-violet-900/10 text-violet-900",
    accentHex: "#6D28D9",
  },
  Web: {
    tintClass: "from-[#FFF3E0] via-[#FDE6CE] to-[#F7D7C4]",
    badgeClass: "bg-amber-900/10 text-amber-900",
    accentHex: "#D97706",
  },
  Mobile: {
    tintClass: "from-[#E8F6EE] via-[#D9F0E3] to-[#E2EFFA]",
    badgeClass: "bg-emerald-900/10 text-emerald-900",
    accentHex: "#5E9E4A",
  },
};

const VALID_CATEGORIES = new Set<ProjectCategory>(["AI", "Web", "Mobile"]);
const SLUG_RE = /^[a-z0-9][a-z0-9-]{0,63}$/;
const HEX_RE = /^#[0-9A-Fa-f]{6}$/;

/** Allows empty strings, relative paths (/...), or strictly http/https URLs. */
export function isSafeUrl(value: unknown): value is string {
  if (typeof value !== "string") return false;
  const trimmed = value.trim();
  if (trimmed === "") return true;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.replace(/\0/g, "").trim().slice(0, maxLen);
}

export function sanitizeStringList(value: unknown, maxItems: number, maxLen: number): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => sanitizeText(item, maxLen))
    .filter((item) => item.length > 0)
    .slice(0, maxItems);
}

export function sanitizeSlug(value: unknown, fallback: string): string {
  const raw = sanitizeText(value, 64)
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return SLUG_RE.test(raw) ? raw : fallback;
}

const ALLOWED_TINTS = new Set<string>([
  "from-[#EFEAFF] via-[#E4E8FF] to-[#D9F0FA]",
  "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
  "from-[#FFF3E0] via-[#FDE6CE] to-[#F7D7C4]",
  "from-[#E8F6EE] via-[#D9F0E3] to-[#E2EFFA]",
  "from-[#FBEAF2] via-[#F7DCE9] to-[#EAE2F9]",
]);

const ALLOWED_BADGES = new Set<string>([
  "bg-violet-900/10 text-violet-900",
  "bg-blue-900/10 text-blue-900",
  "bg-amber-900/10 text-amber-900",
  "bg-emerald-900/10 text-emerald-900",
  "bg-pink-900/10 text-pink-900",
]);

export function validatePortfolioContent(
  input: unknown
): { ok: true; data: PortfolioContent } | { ok: false; error: string } {
  if (!input || typeof input !== "object") {
    return { ok: false, error: "Invalid payload format." };
  }

  const raw = input as Record<string, unknown>;
  if (!Array.isArray(raw.projects) || !Array.isArray(raw.experience)) {
    return { ok: false, error: "Both projects and experience arrays are required." };
  }

  if (raw.projects.length > 40) {
    return { ok: false, error: "Maximum 40 projects allowed." };
  }
  if (raw.experience.length > 30) {
    return { ok: false, error: "Maximum 30 experience entries allowed." };
  }

  const seenProjectIds = new Set<string>();
  const projects: ProjectItem[] = [];

  for (let i = 0; i < raw.projects.length; i++) {
    const p = raw.projects[i] as Record<string, unknown>;
    if (!p || typeof p !== "object") {
      return { ok: false, error: `Project at index ${i} is invalid.` };
    }

    const title = sanitizeText(p.title, 100);
    if (!title) {
      return { ok: false, error: `Project #${i + 1} requires a title.` };
    }

    const category: ProjectCategory =
      typeof p.category === "string" && VALID_CATEGORIES.has(p.category as ProjectCategory)
        ? (p.category as ProjectCategory)
        : "Web";

    const preset = PROJECT_TINT_PRESETS[category];
    const baseId = sanitizeSlug(p.id || title, `project-${i + 1}`);
    const id = seenProjectIds.has(baseId) ? `${baseId}-${i + 1}` : baseId;
    seenProjectIds.add(id);

    const liveUrl = sanitizeText(p.liveUrl, 300);
    const codeUrl = sanitizeText(p.codeUrl, 300);
    if (!isSafeUrl(liveUrl)) {
      return { ok: false, error: `Project "${title}" has an invalid Live URL.` };
    }
    if (!isSafeUrl(codeUrl)) {
      return { ok: false, error: `Project "${title}" has an invalid Code URL.` };
    }

    const tintClass =
      typeof p.tintClass === "string" && ALLOWED_TINTS.has(p.tintClass)
        ? p.tintClass
        : preset.tintClass;
    const badgeClass =
      typeof p.badgeClass === "string" && ALLOWED_BADGES.has(p.badgeClass)
        ? p.badgeClass
        : preset.badgeClass;
    const accentHex =
      typeof p.accentHex === "string" && HEX_RE.test(p.accentHex)
        ? p.accentHex
        : preset.accentHex;

    projects.push({
      id,
      title,
      category,
      roleLabel: sanitizeText(p.roleLabel, 80) || `${category} Project`,
      summary: sanitizeText(p.summary, 600),
      highlights: sanitizeStringList(p.highlights, 10, 260),
      stack: sanitizeStringList(p.stack, 14, 40),
      year: sanitizeText(p.year, 16) || String(new Date().getFullYear()),
      liveUrl,
      codeUrl,
      featured: Boolean(p.featured),
      tintClass,
      badgeClass,
      accentHex,
    });
  }

  const seenExpIds = new Set<string>();
  const experience: ExperienceItem[] = [];

  for (let i = 0; i < raw.experience.length; i++) {
    const e = raw.experience[i] as Record<string, unknown>;
    if (!e || typeof e !== "object") {
      return { ok: false, error: `Experience entry at index ${i} is invalid.` };
    }

    const role = sanitizeText(e.role, 120);
    const company = sanitizeText(e.company, 120);
    if (!role || !company) {
      return { ok: false, error: `Experience #${i + 1} requires both role and company.` };
    }

    const baseId = sanitizeSlug(e.id || `${company}-${role}`, `exp-${i + 1}`);
    const id = seenExpIds.has(baseId) ? `${baseId}-${i + 1}` : baseId;
    seenExpIds.add(id);

    experience.push({
      id,
      role,
      company,
      period: sanitizeText(e.period, 60) || "Present",
      isCurrent: Boolean(e.isCurrent),
      projectLabel: sanitizeText(e.projectLabel, 100),
      focusLine: sanitizeText(e.focusLine, 240),
      bullets: sanitizeStringList(e.bullets, 12, 300),
      tech: sanitizeStringList(e.tech, 14, 40),
    });
  }

  return {
    ok: true,
    data: {
      projects,
      experience,
      updatedAt: new Date().toISOString(),
    },
  };
}

/** Strict same-origin CSRF validation for mutating API routes. */
export function isSameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");

  if (!host) return false;
  if (!origin) {
    // Allow same-origin requests without Origin header only if Sec-Fetch-Site says same-origin
    const fetchSite = request.headers.get("sec-fetch-site");
    return fetchSite === "same-origin" || fetchSite === "none";
  }

  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host.toLowerCase() === host.toLowerCase();
  } catch {
    return false;
  }
}

export function getClientIp(request: NextRequest): string {
  const cfIp = request.headers.get("cf-connecting-ip");
  if (cfIp && /^[0-9a-fA-F.:]+$/.test(cfIp.trim())) return cfIp.trim();

  const realIp = request.headers.get("x-real-ip");
  if (realIp && /^[0-9a-fA-F.:]+$/.test(realIp.trim())) return realIp.trim();

  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first && /^[0-9a-fA-F.:]+$/.test(first)) return first;
  }

  return "unknown";
}
