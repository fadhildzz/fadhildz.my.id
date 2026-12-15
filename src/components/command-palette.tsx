"use client";

import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  Download,
  FileText,
  Moon,
  Printer,
  Search,
  Sun,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useRouter } from "next/navigation";
import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";
import { engineeringNotes } from "@/data/notes";
import {
  flagshipProjects,
  navigation,
  profile,
  proofHighlights,
} from "@/data/portfolio";
import { GithubIcon, KaggleIcon, LinkedinIcon } from "./social-icons";
import { showToast } from "./toast";

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

type CommandAction =
  | { type: "section"; href: string }
  | { type: "case-study"; slug: string }
  | { type: "navigate"; href: string }
  | { type: "download"; href: string }
  | { type: "copy-email" }
  | { type: "external"; url: string }
  | { type: "toggle-theme" };

interface CommandItem {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  Icon: ElementType;
  action: CommandAction;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        onOpenChange(!open);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onOpenChange]);

  if (!open) {
    return null;
  }

  return <CommandPalettePanel onClose={() => onOpenChange(false)} />;
}

function CommandPalettePanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [emailCopied, setEmailCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { resolvedTheme, setTheme } = useTheme();
  const router = useRouter();

  useEffect(() => {
    inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      if (copyTimeoutRef.current) {
        clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  function scrollToSection(href: string) {
    const element = document.querySelector(href);
    onClose();
    if (element) {
      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      element.scrollIntoView({
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    } else {
      router.push(`/${href}`);
    }
  }

  function openExternal(url: string) {
    onClose();
    window.open(url, "_blank", "noopener,noreferrer");
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = profile.email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
    }
    setEmailCopied(true);
    showToast("Email copied to clipboard");
    if (copyTimeoutRef.current) {
      clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = setTimeout(() => {
      setEmailCopied(false);
      onClose();
    }, 1400);
  }

  function performItem(item: CommandItem) {
    switch (item.action.type) {
      case "section":
        scrollToSection(item.action.href);
        break;
      case "case-study":
        onClose();
        router.push(`/projects/${item.action.slug}`);
        break;
      case "navigate":
        onClose();
        router.push(item.action.href);
        break;
      case "download": {
        onClose();
        const link = document.createElement("a");
        link.href = item.action.href;
        link.download = "";
        document.body.appendChild(link);
        link.click();
        link.remove();
        break;
      }
      case "copy-email":
        void copyEmail();
        break;
      case "external":
        openExternal(item.action.url);
        break;
      case "toggle-theme":
        setTheme(resolvedTheme === "dark" ? "light" : "dark");
        onClose();
        break;
    }
  }

  const isDark = resolvedTheme === "dark";
  const proofTitleBySlug = new Map(
    proofHighlights.map((proof) => [proof.slug, proof.title]),
  );

  const items: CommandItem[] = [
    ...navigation.map((link) => ({
      id: `section-${link.href}`,
      label: link.label,
      hint: "Jump to",
      keywords: `${link.label} section go to`,
      Icon: ArrowRight,
      action: { type: "section", href: link.href } as CommandAction,
    })),
    ...flagshipProjects.map((project) => ({
      id: `case-study-${project.slug}`,
      label: proofTitleBySlug.get(project.slug) ?? project.title,
      hint: "Case study",
      keywords: `${project.title} ${project.slug} project`,
      Icon: FileText,
      action: { type: "case-study", slug: project.slug } as CommandAction,
    })),
    ...engineeringNotes.map((note) => ({
      id: `note-${note.slug}`,
      label: note.title,
      hint: "Engineering note",
      keywords: `${note.title} ${note.tags.join(" ")} note write-up leakage serverless`,
      Icon: BookOpen,
      action: { type: "navigate", href: `/notes/${note.slug}` } as CommandAction,
    })),
    {
      id: "open-cv",
      label: "Open / Print CV",
      hint: "/cv",
      keywords: "cv resume print pdf curriculum vitae",
      Icon: Printer,
      action: { type: "navigate", href: "/cv" } as CommandAction,
    },
    {
      id: "download-cv",
      label: "Download CV",
      hint: "PDF",
      keywords: "cv resume download pdf file",
      Icon: Download,
      action: { type: "download", href: "/cv.pdf" } as CommandAction,
    },
    {
      id: "copy-email",
      label: emailCopied ? "Email copied" : "Copy email",
      hint: profile.email,
      keywords: "email mail address contact",
      Icon: emailCopied ? Check : Copy,
      action: { type: "copy-email" } as CommandAction,
    },
    {
      id: "open-github",
      label: "Open GitHub",
      hint: profile.github.replace("https://", ""),
      keywords: "github profile code repository",
      Icon: GithubIcon,
      action: { type: "external", url: profile.github } as CommandAction,
    },
    {
      id: "open-linkedin",
      label: "Open LinkedIn",
      hint: profile.linkedin.replace("https://", ""),
      keywords: "linkedin profile professional network",
      Icon: LinkedinIcon,
      action: { type: "external", url: profile.linkedin } as CommandAction,
    },
    {
      id: "open-kaggle",
      label: "Open Kaggle",
      hint: profile.kaggle.replace("https://", ""),
      keywords: "kaggle profile notebooks competitions",
      Icon: KaggleIcon,
      action: { type: "external", url: profile.kaggle } as CommandAction,
    },
    {
      id: "toggle-theme",
      label: isDark ? "Switch to light theme" : "Switch to dark theme",
      hint: "Theme",
      keywords: "theme dark light mode toggle appearance",
      Icon: isDark ? Sun : Moon,
      action: { type: "toggle-theme" } as CommandAction,
    },
  ];

  const normalizedQuery = query.trim().toLowerCase();
  const filteredItems = normalizedQuery
    ? items.filter((item) =>
        `${item.label} ${item.hint} ${item.keywords}`
          .toLowerCase()
          .includes(normalizedQuery),
      )
    : items;
  const safeActiveIndex =
    filteredItems.length > 0
      ? Math.min(activeIndex, filteredItems.length - 1)
      : 0;

  useEffect(() => {
    document
      .querySelector('[data-active="true"]')
      ?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, query]);

  function handleInputKeyDown(event: ReactKeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex((index) => (index + 1) % filteredItems.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filteredItems.length > 0) {
        setActiveIndex(
          (index) =>
            (index - 1 + filteredItems.length) % filteredItems.length,
        );
      }
    } else if (event.key === "Enter") {
      event.preventDefault();
      const activeItem = filteredItems[safeActiveIndex];
      if (activeItem) {
        performItem(activeItem);
      }
    }
  }

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
    >
      <button
        type="button"
        aria-label="Close command menu"
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-black/50 backdrop-blur-[2px]"
      />
      <div className="fade-up-in relative w-full max-w-xl overflow-hidden rounded-xl border border-border bg-surface">
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search
            size={16}
            strokeWidth={1.75}
            aria-hidden="true"
            className="shrink-0 text-muted"
          />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Search actions..."
            aria-label="Search actions"
            className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
          />
          <kbd className="hidden shrink-0 rounded border border-border bg-background px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
            ESC
          </kbd>
        </div>

        <ul
          aria-label="Commands"
          className="max-h-[320px] overflow-y-auto p-2"
        >
          {filteredItems.map((item, index) => {
            const isActive = index === safeActiveIndex;
            const { Icon } = item;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  data-active={isActive}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => performItem(item)}
                  className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                    isActive
                      ? "bg-background text-foreground"
                      : "text-muted"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`inline-flex shrink-0 ${
                      isActive ? "text-accent" : "text-muted"
                    }`}
                  >
                    <Icon className="size-4" />
                  </span>
                  <span className="flex-1 truncate">{item.label}</span>
                  <span className="hidden shrink-0 truncate font-mono text-xs text-muted sm:block">
                    {item.hint}
                  </span>
                </button>
              </li>
            );
          })}
          {filteredItems.length === 0 ? (
            <li className="px-3 py-8 text-center text-sm text-muted">
              No results for &quot;{query}&quot;
            </li>
          ) : null}
        </ul>

        {emailCopied ? (
          <div
            role="status"
            aria-live="polite"
            className="fade-up-in flex items-center gap-2 border-t border-border bg-background px-4 py-2.5 text-xs text-foreground"
          >
            <Check size={14} strokeWidth={1.75} aria-hidden="true" className="text-accent" />
            Email copied to clipboard
            <span className="font-mono text-muted">{profile.email}</span>
          </div>
        ) : null}

        <div className="flex items-center gap-4 border-t border-border px-4 py-2.5 font-mono text-[11px] text-muted">
          <span>↑↓ Navigate</span>
          <span>↵ Select</span>
          <span>esc Close</span>
        </div>
      </div>
    </div>
  );
}
