"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import {
  FiArrowDown,
  FiArrowUp,
  FiCheckCircle,
  FiCopy,
  FiDownload,
  FiExternalLink,
  FiEye,
  FiLoader,
  FiLogOut,
  FiMonitor,
  FiPlus,
  FiSave,
  FiShield,
  FiSmartphone,
  FiTrash2,
  FiUpload,
  FiX,
} from "react-icons/fi";
import BrandMark from "./BrandMark";
import ExperienceCard from "./ExperienceCard";
import ProjectCard from "./ProjectCard";
import {
  DEFAULT_PORTFOLIO_CONTENT,
  type ExperienceItem,
  type PortfolioContent,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/site";

const TINT_OPTIONS = [
  {
    label: "Violet Sky",
    tintClass: "from-[#EFEAFF] via-[#E4E8FF] to-[#D9F0FA]",
    badgeClass: "bg-violet-900/10 text-violet-900",
    accentHex: "#6D28D9",
  },
  {
    label: "Ocean Blue",
    tintClass: "from-[#E6F1FF] via-[#D6E7FF] to-[#DFDCFF]",
    badgeClass: "bg-blue-900/10 text-blue-900",
    accentHex: "#2563EB",
  },
  {
    label: "Warm Amber",
    tintClass: "from-[#FFF3E0] via-[#FDE6CE] to-[#F7D7C4]",
    badgeClass: "bg-amber-900/10 text-amber-900",
    accentHex: "#D97706",
  },
  {
    label: "Fresh Mint",
    tintClass: "from-[#E8F6EE] via-[#D9F0E3] to-[#E2EFFA]",
    badgeClass: "bg-emerald-900/10 text-emerald-900",
    accentHex: "#5E9E4A",
  },
  {
    label: "Soft Rose",
    tintClass: "from-[#FBEAF2] via-[#F7DCE9] to-[#EAE2F9]",
    badgeClass: "bg-pink-900/10 text-pink-900",
    accentHex: "#DB2777",
  },
] as const;

function makeId(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function StringChipsEditor({
  label,
  values,
  placeholder,
  onChange,
}: {
  label: string;
  values: string[];
  placeholder: string;
  onChange: (next: string[]) => void;
}) {
  const [draft, setDraft] = useState("");

  const addDraft = () => {
    const parts = draft
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parts.length === 0) return;
    const unique = Array.from(new Set([...values, ...parts]));
    onChange(unique);
    setDraft("");
  };

  return (
    <div>
      <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4D585F]">
        {label}
      </label>
      <div className="flex flex-wrap gap-1.5 rounded-2xl border border-[#E1E7EF] bg-[#F4F8FC] p-2.5">
        {values.map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-xs font-semibold text-[#0F1B2D] shadow-xs"
          >
            {tag}
            <button
              type="button"
              onClick={() => onChange(values.filter((v) => v !== tag))}
              aria-label={`Remove ${tag}`}
              className="cursor-pointer text-[#6B7A8C] hover:text-rose-600"
            >
              <FiX size={12} />
            </button>
          </span>
        ))}
        <div className="flex min-w-[140px] flex-1 items-center gap-1.5">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === ",") {
                e.preventDefault();
                addDraft();
              }
            }}
            placeholder={placeholder}
            className="w-full border-0 bg-transparent px-1 py-0.5 text-xs text-[#0F1B2D] focus:ring-0"
          />
          <button
            type="button"
            onClick={addDraft}
            className="shrink-0 cursor-pointer rounded-full bg-[#0F1B2D] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#2563EB]"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

function BulletListEditor({
  label,
  bullets,
  placeholder,
  onChange,
}: {
  label: string;
  bullets: string[];
  placeholder: string;
  onChange: (next: string[]) => void;
}) {
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between">
        <label className="text-xs font-bold uppercase tracking-wider text-[#4D585F]">
          {label}
        </label>
        <button
          type="button"
          onClick={() => onChange([...bullets, ""])}
          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#EEF5FF] px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] hover:bg-blue-100"
        >
          <FiPlus size={12} />
          Add bullet
        </button>
      </div>
      <div className="space-y-2">
        {bullets.map((bullet, idx) => (
          <div key={idx} className="flex items-start gap-2">
            <textarea
              rows={2}
              value={bullet}
              onChange={(e) => {
                const copy = [...bullets];
                copy[idx] = e.target.value;
                onChange(copy);
              }}
              placeholder={placeholder}
              className="flex-1 rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-xs text-[#0F1B2D] focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
            />
            <button
              type="button"
              onClick={() => onChange(bullets.filter((_, i) => i !== idx))}
              aria-label={`Remove bullet ${idx + 1}`}
              className="mt-1 grid h-8 w-8 shrink-0 cursor-pointer place-items-center rounded-lg border border-[#E1E7EF] bg-white text-[#5B6672] hover:border-rose-200 hover:bg-rose-50 hover:text-rose-600"
            >
              <FiTrash2 size={13} />
            </button>
          </div>
        ))}
        {bullets.length === 0 && (
          <p className="rounded-xl border border-dashed border-[#CBD5E1] px-3 py-2.5 text-xs text-[#6B7A8C]">
            No bullets yet. Click &ldquo;Add bullet&rdquo; to add impact highlights.
          </p>
        )}
      </div>
    </div>
  );
}

export default function ConsoleWorkspace({
  initialContent,
  adminEmail,
  storageMode,
  supabaseWriteReady = false,
  mfaEnabled,
}: {
  initialContent: PortfolioContent;
  adminEmail: string;
  storageMode: "supabase" | "upstash-redis" | "local-json";
  supabaseWriteReady?: boolean;
  mfaEnabled: boolean;
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [content, setContent] = useState<PortfolioContent>(initialContent);
  const [savedSnapshot, setSavedSnapshot] = useState<string>(() =>
    JSON.stringify({ projects: initialContent.projects, experience: initialContent.experience })
  );
  const [activeTab, setActiveTab] = useState<"projects" | "experience">("projects");
  const [selectedProjectIdx, setSelectedProjectIdx] = useState(0);
  const [selectedExpIdx, setSelectedExpIdx] = useState(0);
  const [previewMode, setPreviewMode] = useState<"selected" | "all">("selected");
  const [previewViewport, setPreviewViewport] = useState<"desktop" | "mobile">("desktop");
  const [mobilePane, setMobilePane] = useState<"edit" | "preview">("edit");

  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const currentSnapshot = useMemo(
    () => JSON.stringify({ projects: content.projects, experience: content.experience }),
    [content.projects, content.experience]
  );
  const isDirty = currentSnapshot !== savedSnapshot;

  const selectedProject = content.projects[selectedProjectIdx] ?? null;
  const selectedExp = content.experience[selectedExpIdx] ?? null;

  const updateProject = (idx: number, patch: Partial<ProjectItem>) => {
    setContent((prev) => ({
      ...prev,
      projects: prev.projects.map((p, i) => (i === idx ? { ...p, ...patch } : p)),
    }));
  };

  const addProject = () => {
    const fresh: ProjectItem = {
      id: makeId("project"),
      title: "New Project",
      category: "Web",
      roleLabel: "Full-Stack Web App",
      summary: "Describe what you built, who it serves, and why it matters.",
      highlights: ["Explain the core architecture or key outcome you shipped."],
      stack: ["React", "Node.js"],
      year: String(new Date().getFullYear()),
      liveUrl: "",
      codeUrl: "",
      featured: false,
      ...TINT_OPTIONS[1],
    };
    setContent((prev) => ({ ...prev, projects: [fresh, ...prev.projects] }));
    setSelectedProjectIdx(0);
    setActiveTab("projects");
  };

  const duplicateProject = (idx: number) => {
    const src = content.projects[idx];
    if (!src) return;
    const dup: ProjectItem = { ...src, id: makeId("project"), title: `${src.title} (Copy)` };
    const next = [...content.projects];
    next.splice(idx + 1, 0, dup);
    setContent((prev) => ({ ...prev, projects: next }));
    setSelectedProjectIdx(idx + 1);
  };

  const moveProject = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= content.projects.length) return;
    const next = [...content.projects];
    const [moved] = next.splice(idx, 1);
    if (!moved) return;
    next.splice(target, 0, moved);
    setContent((prev) => ({ ...prev, projects: next }));
    setSelectedProjectIdx(target);
  };

  const deleteProject = (idx: number) => {
    if (!window.confirm("Remove this project from the list? (Remember to Save to publish.)")) {
      return;
    }
    const next = content.projects.filter((_, i) => i !== idx);
    setContent((prev) => ({ ...prev, projects: next }));
    setSelectedProjectIdx(Math.max(0, Math.min(idx, next.length - 1)));
  };

  const updateExperience = (idx: number, patch: Partial<ExperienceItem>) => {
    setContent((prev) => ({
      ...prev,
      experience: prev.experience.map((item, i) => (i === idx ? { ...item, ...patch } : item)),
    }));
  };

  const addExperience = () => {
    const fresh: ExperienceItem = {
      id: makeId("exp"),
      role: "Software Engineer",
      company: "Company Name",
      period: "Month YYYY - Present",
      isCurrent: true,
      projectLabel: "Key Product / Team",
      focusLine: "",
      bullets: ["Describe the measurable impact or feature you shipped."],
      tech: ["React", "Node.js"],
    };
    setContent((prev) => ({ ...prev, experience: [fresh, ...prev.experience] }));
    setSelectedExpIdx(0);
    setActiveTab("experience");
  };

  const duplicateExperience = (idx: number) => {
    const src = content.experience[idx];
    if (!src) return;
    const dup: ExperienceItem = { ...src, id: makeId("exp"), role: `${src.role} (Copy)` };
    const next = [...content.experience];
    next.splice(idx + 1, 0, dup);
    setContent((prev) => ({ ...prev, experience: next }));
    setSelectedExpIdx(idx + 1);
  };

  const moveExperience = (idx: number, delta: -1 | 1) => {
    const target = idx + delta;
    if (target < 0 || target >= content.experience.length) return;
    const next = [...content.experience];
    const [moved] = next.splice(idx, 1);
    if (!moved) return;
    next.splice(target, 0, moved);
    setContent((prev) => ({ ...prev, experience: next }));
    setSelectedExpIdx(target);
  };

  const deleteExperience = (idx: number) => {
    if (!window.confirm("Remove this experience entry? (Remember to Save to publish.)")) {
      return;
    }
    const next = content.experience.filter((_, i) => i !== idx);
    setContent((prev) => ({ ...prev, experience: next }));
    setSelectedExpIdx(Math.max(0, Math.min(idx, next.length - 1)));
  };

  const handleSave = async () => {
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/console/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(content),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        content?: PortfolioContent;
        error?: string;
        storage?: string;
      };
      if (res.status === 401) {
        router.replace("/signin?next=/console");
        return;
      }
      if (!res.ok || !data.ok || !data.content) {
        setStatusMsg({ kind: "error", text: data.error || "Could not save changes." });
        return;
      }
      setContent(data.content);
      setSavedSnapshot(
        JSON.stringify({ projects: data.content.projects, experience: data.content.experience })
      );
      const storageLabel =
        data.storage === "supabase"
          ? "Supabase"
          : data.storage === "upstash-redis"
            ? "Upstash Redis"
            : "local JSON";
      setStatusMsg({
        kind: "ok",
        text: `Published live (${storageLabel}) and revalidated public pages.`,
      });
    } catch {
      setStatusMsg({ kind: "error", text: "Network error while saving." });
    } finally {
      setSaving(false);
    }
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(content, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-content.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as PortfolioContent;
      if (!Array.isArray(parsed.projects) || !Array.isArray(parsed.experience)) {
        setStatusMsg({ kind: "error", text: "JSON must contain projects and experience arrays." });
        return;
      }
      setContent({
        projects: parsed.projects,
        experience: parsed.experience,
        updatedAt: new Date().toISOString(),
      });
      setSelectedProjectIdx(0);
      setSelectedExpIdx(0);
      setStatusMsg({ kind: "ok", text: "Imported JSON into draft. Click Save & Publish to apply." });
    } catch {
      setStatusMsg({ kind: "error", text: "Could not parse the selected JSON file." });
    } finally {
      e.target.value = "";
    }
  };

  const handleResetDefaults = () => {
    if (!window.confirm("Reset draft back to the default extracted portfolio items?")) return;
    setContent(DEFAULT_PORTFOLIO_CONTENT);
    setSelectedProjectIdx(0);
    setSelectedExpIdx(0);
    setStatusMsg({ kind: "ok", text: "Loaded defaults into draft. Click Save & Publish to apply." });
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.replace("/signin");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F4F8FC] text-[#0F1B2D]">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-[#E1E7EF] bg-white/95 backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <BrandMark className="h-8 w-8 shrink-0" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <strong className="text-sm font-extrabold tracking-tight text-[#0F1B2D]">
                  Portfolio Console
                </strong>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                    isDirty
                      ? "bg-amber-100 text-amber-800"
                      : "bg-[#EEF9F1] text-[#3C6E2E]"
                  }`}
                >
                  {isDirty ? "Unsaved changes" : "Synced"}
                </span>
                <span className="hidden rounded-full bg-[#EDF1F4] px-2 py-0.5 text-[10px] font-semibold text-[#4D585F] sm:inline-flex">
                  {storageMode === "supabase"
                    ? "Supabase"
                    : storageMode === "upstash-redis"
                      ? "Upstash Redis"
                      : "Local JSON"}
                </span>
                {mfaEnabled && (
                  <span className="hidden items-center gap-1 rounded-full bg-[#EEF5FF] px-2 py-0.5 text-[10px] font-bold text-[#2563EB] md:inline-flex">
                    <FiShield size={10} /> MFA On
                  </span>
                )}
              </div>
              <span className="block text-[11px] text-[#5B6672]">{adminEmail}</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#F4F8FC]"
            >
              <FiDownload size={13} />
              <span className="hidden sm:inline">Export</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#F4F8FC]"
            >
              <FiUpload size={13} />
              <span className="hidden sm:inline">Import</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={(e) => void handleImport(e)}
              className="hidden"
            />
            <Link
              href={activeTab === "projects" ? "/projects" : "/experience"}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-white px-3 py-1.5 text-xs font-semibold text-[#334155] hover:bg-[#F4F8FC]"
            >
              <FiExternalLink size={13} />
              <span className="hidden md:inline">View Live</span>
            </Link>
            <button
              type="button"
              onClick={() => void handleSave()}
              disabled={saving || !isDirty}
              className="cta-blue-gloss inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold text-white transition disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? <FiLoader size={13} className="animate-spin" /> : <FiSave size={13} />}
              {saving ? "Saving..." : "Save & Publish"}
            </button>
            <button
              type="button"
              onClick={() => void handleLogout()}
              aria-label="Sign out"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#E1E7EF] bg-white px-3 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
            >
              <FiLogOut size={13} />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {statusMsg && (
          <div
            role="status"
            className={`flex items-center justify-between border-t px-4 py-2 text-xs font-semibold sm:px-6 ${
              statusMsg.kind === "ok"
                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                : "border-rose-200 bg-rose-50 text-rose-700"
            }`}
          >
            <span className="flex items-center gap-2">
              {statusMsg.kind === "ok" && <FiCheckCircle size={14} />}
              {statusMsg.text}
            </span>
            <button
              type="button"
              onClick={() => setStatusMsg(null)}
              className="cursor-pointer opacity-70 hover:opacity-100"
            >
              <FiX size={14} />
            </button>
          </div>
        )}

        {/* Mobile pane switcher */}
        <div className="flex border-t border-[#E1E7EF] bg-white px-4 py-2 lg:hidden">
          <div className="grid w-full grid-cols-2 gap-1 rounded-full bg-[#F4F8FC] p-1">
            <button
              type="button"
              onClick={() => setMobilePane("edit")}
              className={`cursor-pointer rounded-full py-1.5 text-xs font-bold ${
                mobilePane === "edit" ? "bg-white text-[#0F1B2D] shadow-xs" : "text-[#5B6672]"
              }`}
            >
              Editor
            </button>
            <button
              type="button"
              onClick={() => setMobilePane("preview")}
              className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-full py-1.5 text-xs font-bold ${
                mobilePane === "preview" ? "bg-white text-[#0F1B2D] shadow-xs" : "text-[#5B6672]"
              }`}
            >
              <FiEye size={12} /> Live Preview
            </button>
          </div>
        </div>
      </header>

      {/* Split-Screen 50% Editor / 50% Live Preview */}
      <div className="grid flex-1 lg:grid-cols-2">
        {/* LEFT HALF: EDITABLE CONTROLS */}
        <section
          aria-label="Content Editor"
          className={`overflow-y-auto border-r border-[#E1E7EF] bg-white p-4 sm:p-6 ${
            mobilePane === "preview" ? "hidden lg:block" : "block"
          }`}
        >
          {/* Section tabs */}
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-full border border-[#E1E7EF] bg-[#F4F8FC] p-1">
              <button
                type="button"
                onClick={() => setActiveTab("projects")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  activeTab === "projects"
                    ? "bg-[#0F1B2D] text-white"
                    : "text-[#4D585F] hover:text-[#0F1B2D]"
                }`}
              >
                Projects ({content.projects.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("experience")}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition ${
                  activeTab === "experience"
                    ? "bg-[#0F1B2D] text-white"
                    : "text-[#4D585F] hover:text-[#0F1B2D]"
                }`}
              >
                Experience ({content.experience.length})
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleResetDefaults}
                className="cursor-pointer rounded-full px-3 py-1.5 text-[11px] font-semibold text-[#5B6672] hover:bg-[#F4F8FC] hover:text-[#0F1B2D]"
              >
                Reset defaults
              </button>
              <button
                type="button"
                onClick={activeTab === "projects" ? addProject : addExperience}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#EEF5FF] px-3.5 py-1.5 text-xs font-bold text-[#2563EB] hover:bg-blue-100"
              >
                <FiPlus size={14} />
                Add {activeTab === "projects" ? "Project" : "Role"}
              </button>
            </div>
          </div>

          {activeTab === "projects" ? (
            <div className="space-y-5">
              {/* Item selector list */}
              <div className="space-y-2">
                {content.projects.map((p, idx) => {
                  const selected = idx === selectedProjectIdx;
                  return (
                    <div
                      key={p.id}
                      onClick={() => setSelectedProjectIdx(idx)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 transition ${
                        selected
                          ? "border-[#2563EB] bg-[#EEF5FF]/70"
                          : "border-[#E1E7EF] bg-[#F4F8FC]/60 hover:bg-[#F4F8FC]"
                      }`}
                    >
                      <div className="min-w-0">
                        <strong className="block truncate text-sm font-bold text-[#0F1B2D]">
                          {p.title || "Untitled Project"}
                        </strong>
                        <span className="text-[11px] text-[#5B6672]">
                          {p.category} · {p.year} {p.featured ? "· Featured" : ""}
                        </span>
                      </div>
                      <div
                        className="flex shrink-0 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => moveProject(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move project up"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] disabled:opacity-30"
                        >
                          <FiArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveProject(idx, 1)}
                          disabled={idx === content.projects.length - 1}
                          aria-label="Move project down"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] disabled:opacity-30"
                        >
                          <FiArrowDown size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => duplicateProject(idx)}
                          aria-label="Duplicate project"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] hover:text-[#2563EB]"
                        >
                          <FiCopy size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteProject(idx)}
                          aria-label="Delete project"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] hover:text-rose-600"
                        >
                          <FiTrash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Active Project Form */}
              {selectedProject ? (
                <div className="space-y-4 rounded-[24px] border border-[#E1E7EF] bg-white p-5 shadow-xs">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Editing Project #{selectedProjectIdx + 1}
                  </h2>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">Title</label>
                      <input
                        type="text"
                        value={selectedProject.title}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, { title: e.target.value })
                        }
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">
                        Subtitle / Type
                      </label>
                      <input
                        type="text"
                        value={selectedProject.roleLabel}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, { roleLabel: e.target.value })
                        }
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">
                        Category
                      </label>
                      <select
                        value={selectedProject.category}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, {
                            category: e.target.value as ProjectCategory,
                          })
                        }
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      >
                        <option value="AI">AI</option>
                        <option value="Web">Web</option>
                        <option value="Mobile">Mobile</option>
                      </select>
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">Year</label>
                      <input
                        type="text"
                        value={selectedProject.year}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, { year: e.target.value })
                        }
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                    <div className="flex items-end pb-1.5">
                      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#0F1B2D]">
                        <input
                          type="checkbox"
                          checked={selectedProject.featured}
                          onChange={(e) =>
                            updateProject(selectedProjectIdx, { featured: e.target.checked })
                          }
                          className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
                        />
                        Featured on Home
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-xs font-bold text-[#334155]">
                      Card Theme
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {TINT_OPTIONS.map((opt) => {
                        const active = selectedProject.tintClass === opt.tintClass;
                        return (
                          <button
                            key={opt.label}
                            type="button"
                            onClick={() =>
                              updateProject(selectedProjectIdx, {
                                tintClass: opt.tintClass,
                                badgeClass: opt.badgeClass,
                                accentHex: opt.accentHex,
                              })
                            }
                            className={`cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition ${
                              active
                                ? "border-[#0F1B2D] bg-[#0F1B2D] text-white"
                                : "border-[#E1E7EF] bg-[#F4F8FC] text-[#334155]"
                            }`}
                          >
                            {opt.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#334155]">
                      Summary (What I Built)
                    </label>
                    <textarea
                      rows={3}
                      value={selectedProject.summary}
                      onChange={(e) =>
                        updateProject(selectedProjectIdx, { summary: e.target.value })
                      }
                      className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                    />
                  </div>

                  <BulletListEditor
                    label="Impact Highlights"
                    bullets={selectedProject.highlights}
                    placeholder="Key engineering decision or outcome..."
                    onChange={(highlights) => updateProject(selectedProjectIdx, { highlights })}
                  />

                  <StringChipsEditor
                    label="Tech Stack"
                    values={selectedProject.stack}
                    placeholder="Type tech & press Enter..."
                    onChange={(stack) => updateProject(selectedProjectIdx, { stack })}
                  />

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">
                        Live Demo URL (optional)
                      </label>
                      <input
                        type="url"
                        value={selectedProject.liveUrl}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, { liveUrl: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-xs focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">
                        Source / Code URL (optional)
                      </label>
                      <input
                        type="url"
                        value={selectedProject.codeUrl}
                        onChange={(e) =>
                          updateProject(selectedProjectIdx, { codeUrl: e.target.value })
                        }
                        placeholder="https://..."
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-xs focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-[#CBD5E1] p-8 text-center text-sm text-[#5B6672]">
                  No projects yet. Click &ldquo;Add Project&rdquo; above.
                </p>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Experience selector list */}
              <div className="space-y-2">
                {content.experience.map((item, idx) => {
                  const selected = idx === selectedExpIdx;
                  return (
                    <div
                      key={item.id}
                      onClick={() => setSelectedExpIdx(idx)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 transition ${
                        selected
                          ? "border-[#2563EB] bg-[#EEF5FF]/70"
                          : "border-[#E1E7EF] bg-[#F4F8FC]/60 hover:bg-[#F4F8FC]"
                      }`}
                    >
                      <div className="min-w-0">
                        <strong className="block truncate text-sm font-bold text-[#0F1B2D]">
                          {item.role || "Role Title"}
                        </strong>
                        <span className="text-[11px] text-[#5B6672]">
                          {item.company} · {item.period}
                        </span>
                      </div>
                      <div
                        className="flex shrink-0 items-center gap-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => moveExperience(idx, -1)}
                          disabled={idx === 0}
                          aria-label="Move role up"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] disabled:opacity-30"
                        >
                          <FiArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveExperience(idx, 1)}
                          disabled={idx === content.experience.length - 1}
                          aria-label="Move role down"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] disabled:opacity-30"
                        >
                          <FiArrowDown size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => duplicateExperience(idx)}
                          aria-label="Duplicate role"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] hover:text-[#2563EB]"
                        >
                          <FiCopy size={12} />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteExperience(idx)}
                          aria-label="Delete role"
                          className="grid h-7 w-7 cursor-pointer place-items-center rounded-lg bg-white text-[#4D585F] hover:text-rose-600"
                        >
                          <FiTrash2 size={12} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedExp ? (
                <div className="space-y-4 rounded-[24px] border border-[#E1E7EF] bg-white p-5 shadow-xs">
                  <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#2563EB]">
                    Editing Experience #{selectedExpIdx + 1}
                  </h2>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">
                        Role Title
                      </label>
                      <input
                        type="text"
                        value={selectedExp.role}
                        onChange={(e) =>
                          updateExperience(selectedExpIdx, { role: e.target.value })
                        }
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">Company</label>
                      <input
                        type="text"
                        value={selectedExp.company}
                        onChange={(e) =>
                          updateExperience(selectedExpIdx, { company: e.target.value })
                        }
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-[1.2fr_0.8fr]">
                    <div>
                      <label className="mb-1 block text-xs font-bold text-[#334155]">Period</label>
                      <input
                        type="text"
                        value={selectedExp.period}
                        onChange={(e) =>
                          updateExperience(selectedExpIdx, { period: e.target.value })
                        }
                        placeholder="April 2026 - Present"
                        className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                      />
                    </div>
                    <div className="flex items-end pb-1.5">
                      <label className="flex cursor-pointer items-center gap-2 text-xs font-semibold text-[#0F1B2D]">
                        <input
                          type="checkbox"
                          checked={selectedExp.isCurrent}
                          onChange={(e) =>
                            updateExperience(selectedExpIdx, { isCurrent: e.target.checked })
                          }
                          className="h-4 w-4 rounded border-[#CBD5E1] text-[#2563EB] focus:ring-[#2563EB]"
                        />
                        Current Role (Present)
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#334155]">
                      Project / Team Label (optional)
                    </label>
                    <input
                      type="text"
                      value={selectedExp.projectLabel}
                      onChange={(e) =>
                        updateExperience(selectedExpIdx, { projectLabel: e.target.value })
                      }
                      placeholder="EduLead - CRM Platform"
                      className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-bold text-[#334155]">
                      Current Focus Callout (optional)
                    </label>
                    <input
                      type="text"
                      value={selectedExp.focusLine}
                      onChange={(e) =>
                        updateExperience(selectedExpIdx, { focusLine: e.target.value })
                      }
                      placeholder="Currently working on..."
                      className="w-full rounded-xl border-[#E1E7EF] bg-[#F4F8FC] px-3 py-2 text-sm focus:border-[#2563EB] focus:bg-white focus:ring-[#2563EB]"
                    />
                  </div>

                  <BulletListEditor
                    label="Impact Bullets"
                    bullets={selectedExp.bullets}
                    placeholder="Describe what you built or improved..."
                    onChange={(bullets) => updateExperience(selectedExpIdx, { bullets })}
                  />

                  <StringChipsEditor
                    label="Technologies Used"
                    values={selectedExp.tech}
                    placeholder="Add skill & press Enter..."
                    onChange={(tech) => updateExperience(selectedExpIdx, { tech })}
                  />
                </div>
              ) : (
                <p className="rounded-2xl border border-dashed border-[#CBD5E1] p-8 text-center text-sm text-[#5B6672]">
                  No experience entries yet. Click &ldquo;Add Role&rdquo; above.
                </p>
              )}
            </div>
          )}
        </section>

        {/* RIGHT HALF: LIVE PREVIEW */}
        <section
          aria-label="Live Preview"
          className={`flex flex-col overflow-y-auto bg-[#F4F8FC] p-4 sm:p-6 ${
            mobilePane === "edit" ? "hidden lg:flex" : "flex"
          }`}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-bold text-[#0F1B2D] shadow-xs">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Live Preview · {activeTab === "projects" ? "/projects" : "/experience"}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex rounded-full border border-[#E1E7EF] bg-white p-0.5 text-[11px] font-semibold">
                <button
                  type="button"
                  onClick={() => setPreviewMode("selected")}
                  className={`cursor-pointer rounded-full px-2.5 py-1 ${
                    previewMode === "selected" ? "bg-[#0F1B2D] text-white" : "text-[#4D585F]"
                  }`}
                >
                  Selected
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewMode("all")}
                  className={`cursor-pointer rounded-full px-2.5 py-1 ${
                    previewMode === "all" ? "bg-[#0F1B2D] text-white" : "text-[#4D585F]"
                  }`}
                >
                  All
                </button>
              </div>
              <div className="hidden items-center rounded-full border border-[#E1E7EF] bg-white p-0.5 sm:inline-flex">
                <button
                  type="button"
                  onClick={() => setPreviewViewport("desktop")}
                  aria-label="Desktop preview"
                  className={`cursor-pointer rounded-full p-1.5 ${
                    previewViewport === "desktop" ? "bg-[#EEF5FF] text-[#2563EB]" : "text-[#5B6672]"
                  }`}
                >
                  <FiMonitor size={13} />
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewViewport("mobile")}
                  aria-label="Mobile preview"
                  className={`cursor-pointer rounded-full p-1.5 ${
                    previewViewport === "mobile" ? "bg-[#EEF5FF] text-[#2563EB]" : "text-[#5B6672]"
                  }`}
                >
                  <FiSmartphone size={13} />
                </button>
              </div>
            </div>
          </div>

          <div className="flex-1 rounded-[24px] border border-[#E1E7EF] bg-white p-4 shadow-inner sm:p-6">
            <div
              className={`mx-auto transition-all duration-200 ${
                previewViewport === "mobile" ? "max-w-[375px]" : "max-w-full"
              }`}
            >
              {activeTab === "projects" ? (
                previewMode === "selected" ? (
                  selectedProject ? (
                    <ProjectCard project={selectedProject} compact />
                  ) : null
                ) : (
                  <div className="space-y-4">
                    {content.projects.map((p) => (
                      <ProjectCard key={p.id} project={p} compact />
                    ))}
                  </div>
                )
              ) : previewMode === "selected" ? (
                selectedExp ? (
                  <ExperienceCard item={selectedExp} compact />
                ) : null
              ) : (
                <div className="space-y-4">
                  {content.experience.map((item) => (
                    <ExperienceCard key={item.id} item={item} compact />
                  ))}
                </div>
              )}
            </div>
          </div>

          {storageMode === "supabase" && !supabaseWriteReady && (
            <p className="mt-3 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2.5 text-[11px] leading-relaxed text-amber-900">
              Supabase read connection is configured, but saving requires adding{" "}
              <code className="font-mono font-semibold">SUPABASE_SECRET_KEY</code> (server-only,
              never <code className="font-mono">NEXT_PUBLIC_</code>) so Row-Level Security blocks
              public writes. Run <code className="font-mono font-semibold">supabase/schema.sql</code>{" "}
              once in Supabase SQL Editor.
            </p>
          )}
          {storageMode === "local-json" && (
            <p className="mt-3 rounded-2xl border border-[#DCE8F6] bg-[#EEF5FF]/70 px-4 py-2.5 text-[11px] leading-relaxed text-[#1E3A5F]">
              Saving writes atomically to <code className="font-mono">data/portfolio-content.json</code>{" "}
              and refreshes public pages immediately. For serverless hosts (like Vercel), configure
              Supabase (<code className="font-mono">supabase/schema.sql</code>) or Upstash Redis.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}
