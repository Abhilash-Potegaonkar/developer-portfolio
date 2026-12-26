"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  ExternalLink,
  Layers3,
  Mail,
  Menu,
  MoonStar,
  Orbit,
  ShieldCheck,
  Sparkles,
  SunMedium,
  Users,
} from "lucide-react";

type ThemeMode = "dark" | "light";
const THEME_CHANGE_EVENT = "portfolio-theme-change";

function getThemeSnapshot(): ThemeMode {
  const storedTheme = window.localStorage.getItem("theme");

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function getServerThemeSnapshot(): ThemeMode {
  return "dark";
}

function subscribeToTheme(callback: () => void) {
  const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_CHANGE_EVENT, callback);
  colorScheme.addEventListener("change", callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_CHANGE_EVENT, callback);
    colorScheme.removeEventListener("change", callback);
  };
}

function saveTheme(theme: ThemeMode) {
  window.localStorage.setItem("theme", theme);
  window.dispatchEvent(new Event(THEME_CHANGE_EVENT));
}

type SkillGroup = {
  title: string;
  items: string[];
};

type Metric = {
  value: number;
  suffix: string;
  label: string;
};

type Project = {
  name: string;
  domain: string;
  stack: string[];
  highlights: string[];
  impact?: string;
  preview: "hr" | "transport" | "dms";
};

type Certification = {
  name: string;
  issuer: string;
  date: string;
  verificationUrl: string;
};

type Strength = {
  title: string;
  description: string;
  icon: typeof Sparkles;
};

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
] as const;

const profileMetrics: Metric[] = [
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 5000, suffix: "+", label: "Internal Users" },
  { value: 47, suffix: "%", label: "Build Time Reduction" },
  { value: 40, suffix: "%", label: "Build Stability Improvement" },
  { value: 30, suffix: "%", label: "Data-Fetch Error Reduction" },
  { value: 35, suffix: "%", label: "Fewer Navigation Steps" },
];

const skillGroups: SkillGroup[] = [
  {
    title: "Frontend",
    items: ["React", "Next.js", "TypeScript", "JavaScript", "React Hooks"],
  },
  {
    title: "State Management",
    items: ["Zustand", "Context API", "Redux", "Redux Toolkit"],
  },
  {
    title: "UI & Styling",
    items: ["Tailwind CSS", "shadcn/ui", "MUI", "Responsive Design"],
  },
  {
    title: "Forms & Validation",
    items: ["React Hook Form", "Zod", "Complex Conditional Workflows"],
  },
  {
    title: "Performance",
    items: ["Memoization", "Code Splitting", "Lazy Loading", "Webpack", "Turbopack", "Tree Shaking"],
  },
  {
    title: "Architecture",
    items: ["Microservice Frontend Integration", "RBAC", "Next.js SEO", "Clean Code", "Agile/Scrum"],
  },
  {
    title: "Testing",
    items: ["Jest", "React Testing Library", "MSW / API Mocking"],
  },
  {
    title: "Cloud & CI/CD",
    items: ["Azure App Service", "Azure Static Web Apps", "Azure DevOps", "TeamCity", "Git"],
  },
  {
    title: "AI Tools",
    items: ["Claude", "ChatGPT", "GitHub Copilot", "Cursor IDE", "Codeium"],
  },
];

const strengths: Strength[] = [
  {
    title: "Fast Onboarding",
    description: "Pick up new codebases and tools quickly.",
    icon: Orbit,
  },
  {
    title: "Strong Team Collaboration",
    description: "Work closely with backend, design and QA teams.",
    icon: Users,
  },
  {
    title: "Problem-First Thinking",
    description: "Focus on user impact, not just clean code.",
    icon: BrainCircuit,
  },
  {
    title: "AI-Augmented Productivity",
    description: "Use AI tools daily to ship faster and smarter.",
    icon: Sparkles,
  },
  {
    title: "Ownership Mindset",
    description: "Take end-to-end responsibility for features.",
    icon: ShieldCheck,
  },
  {
    title: "Detail-Oriented",
    description: "Care about UI consistency and edge cases.",
    icon: Layers3,
  },
];

const projects: Project[] = [
  {
    name: "HR V2 - Attendance & Leave Management",
    domain: "HRMS",
    stack: ["React 19", "Next.js 16", "TypeScript", "Tailwind CSS"],
    highlights: [
      "Next.js 15 → 16 migration with React 19 upgrade",
      "Attendance and leave module development",
      "Employee change manager for single and bulk operations",
      "Multi-view monthly muster reports and biometric configuration",
    ],
    impact: "47% build time reduction • 40% stability improvement • zero downtime",
    preview: "hr",
  },
  {
    name: "Transport Management System V2",
    domain: "Transport",
    stack: ["React", "TypeScript", "Next.js", "Google Maps API", "MUI"],
    highlights: [
      "Vehicle booking workflow design",
      "Real-time route visualization",
      "Stop-level tracking with Google Maps API",
      "Fleet operations and master configuration mapping",
    ],
    preview: "transport",
  },
  {
    name: "Data Management System V2 (DMS)",
    domain: "Document Management",
    stack: ["React", "TypeScript", "Next.js", "shadcn/ui"],
    highlights: [
      "Home dashboard and quick access flows",
      "Favorite Master and My Files Master",
      "Personalized centralized document management",
      "~35% fewer navigation steps",
    ],
    preview: "dms",
  },
];

const certifications: Certification[] = [
  {
    name: "Claude Code 101",
    issuer: "Anthropic",
    date: "July 2026",
    verificationUrl: "https://verify.skilljar.com/c/gj2v26jwitg2",
  },
  {
    name: "Agents and Workflows",
    issuer: "OpenAI Academy",
    date: "July 2026",
    verificationUrl: "https://academy.openai.com/public/certificate/euc2zjugex",
  },
  {
    name: "Applied AI Foundations",
    issuer: "OpenAI Academy",
    date: "July 2026",
    verificationUrl: "https://academy.openai.com/public/certificate/k6zjv5o43f",
  },
];

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="mb-3 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-[-0.04em] text-[var(--text-strong)] sm:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-[var(--text-soft)]">{description}</p>
    </div>
  );
}

function PreviewGraphic({ type }: { type: Project["preview"] }) {
  if (type === "hr") {
    return (
      <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-4 shadow-[0_18px_60px_rgba(5,8,18,0.25)]">
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
          <span>HR dashboard</span>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-[1.3fr_0.7fr]">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-xs font-medium text-[var(--text-soft)]">Attendance</span>
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[10px] font-medium">Illustration</span>
            </div>
            <div className="space-y-2">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="grid grid-cols-[1.2fr_1fr_0.8fr] gap-2 text-[10px] text-[var(--text-soft)]">
                  <div className="h-2 rounded-full bg-[var(--border)]" />
                  <div className="h-2 rounded-full bg-[var(--border)]" />
                  <div className="h-2 rounded-full bg-[var(--accent-soft)]" />
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-3">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">Utilization</p>
              <div className="mt-3 flex items-end gap-2">
                {[38, 52, 68, 44].map((height) => (
                  <span key={height} className="w-full rounded-t-md bg-[var(--accent)]/80" style={{ height: `${height}px` }} />
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3 text-[10px] text-[var(--text-soft)]">
              <div className="mb-2 flex items-center justify-between">
                <span>Approved</span>
                <span className="font-medium text-[var(--text)]">84%</span>
              </div>
              <div className="h-2 rounded-full bg-[var(--border)]">
                <div className="h-full w-[84%] rounded-full bg-[var(--accent)]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "transport") {
    return (
      <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-4 shadow-[0_18px_60px_rgba(5,8,18,0.25)]">
        <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
          <span>Route overview</span>
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1">Illustration</span>
        </div>
        <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[#1f201c] p-3">
          <div className="absolute inset-4 rounded-[1.25rem] border border-dashed border-[var(--border)]" />
          <div className="relative h-40">
            <div className="absolute left-[18%] top-[22%] h-[2px] w-[58%] rotate-12 bg-[var(--accent)]/80" />
            <div className="absolute left-[32%] top-[56%] h-[2px] w-[42%] -rotate-6 bg-[var(--accent)]/80" />
            <div className="absolute left-[28%] top-[32%] h-2.5 w-2.5 rounded-full bg-[var(--accent)]" />
            <div className="absolute right-[18%] top-[60%] h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <div className="absolute left-[52%] top-[42%] h-2.5 w-2.5 rounded-full bg-[var(--text)]" />
            <div className="absolute left-[10%] top-[70%] rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1 text-[9px] uppercase tracking-[0.16em] text-[var(--text-soft)]">Stops</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-4 shadow-[0_18px_60px_rgba(5,8,18,0.25)]">
      <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
        <span>Documents</span>
        <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2 py-1">Illustration</span>
      </div>
      <div className="grid gap-3 sm:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-xl bg-[var(--accent-soft)]" />
                <div className="h-2 flex-1 rounded-full bg-[var(--border)]" />
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-3">
          <div className="mb-3 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[var(--muted)]">
            <span>Quick access</span>
            <span>12 items</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="rounded-xl border border-[var(--border)] bg-[var(--surface-soft)] p-2 text-[9px] text-[var(--text-soft)]">
                <div className="mb-2 h-10 rounded-lg bg-[var(--accent-soft)]" />
                Doc {index + 1}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function AnimatedMetric({ value, suffix }: { value: number; suffix: string }) {
  const [displayValue, setDisplayValue] = useState(value);
  const metricRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = metricRef.current;

    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let animationFrame = 0;
    let hasStarted = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || hasStarted) {
          return;
        }

        hasStarted = true;
        const startTime = performance.now();
        const duration = 1100;

        const animate = (time: number) => {
          const progress = Math.min((time - startTime) / duration, 1);
          const easedProgress = 1 - (1 - progress) ** 3;

          setDisplayValue(Math.round(value * easedProgress));

          if (progress < 1) {
            animationFrame = requestAnimationFrame(animate);
          }
        };

        setDisplayValue(0);
        animationFrame = requestAnimationFrame(animate);
        observer.disconnect();
      },
      { threshold: 0.6 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, [value]);

  return <span ref={metricRef}>{displayValue}{suffix}</span>;
}

export default function Home() {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, getServerThemeSnapshot);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const sectionIds = navItems.map((item) => item.href.replace("#", ""));
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => element !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visibleEntry) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        threshold: [0.25, 0.5, 0.75],
        rootMargin: "-15% 0px -45% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".portfolio-main > section:not(.hero-section), .portfolio-main .portfolio-card",
    );

    if (revealTargets.length === 0) {
      return;
    }

    revealTargets.forEach((target) => target.classList.add("scroll-reveal"));
    document.documentElement.classList.add("has-scroll-reveal");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return;
          }

          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -32px 0px" },
    );

    revealTargets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
      revealTargets.forEach((target) => {
        target.classList.remove("scroll-reveal", "is-visible");
      });
    };
  }, []);

  return (
    <div className="portfolio-page min-h-screen bg-[var(--bg)] text-[var(--text)]">
      <header className="site-header sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--surface)]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3" aria-label="Abhilash Potegaonkar home">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--text-strong)] text-xs font-semibold text-[var(--bg)]">
              AP
            </span>
            <span className="hidden text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-[var(--text-soft)] sm:inline-flex">
              Abhilash Potegaonkar
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={[
                  "relative text-sm font-medium transition-colors",
                  activeSection === item.href.replace("#", "")
                    ? "text-[var(--text-strong)]"
                    : "text-[var(--text-soft)] hover:text-[var(--text)]",
                ].join(" ")}
              >
                {item.label}
                {activeSection === item.href.replace("#", "") ? (
                  <span className="absolute -bottom-2 left-0 h-px w-full bg-[var(--accent)]" />
                ) : null}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={theme === "dark" ? "Activate light theme" : "Activate dark theme"}
              onClick={() => saveTheme(theme === "dark" ? "light" : "dark")}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)]"
            >
              {theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />}
            </button>

            <button
              type="button"
              aria-label="Open navigation menu"
              onClick={() => setMobileMenuOpen((current) => !current)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)] md:hidden"
            >
              <Menu size={18} />
            </button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <div className="border-t border-[var(--border)] bg-[var(--bg)] md:hidden">
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 sm:px-6">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={[
                    "rounded-xl px-3 py-2 text-sm font-medium",
                    activeSection === item.href.replace("#", "")
                      ? "bg-[var(--accent-soft)] text-[var(--accent-strong)]"
                      : "text-[var(--text-soft)] hover:bg-[var(--surface)] hover:text-[var(--text)]",
                  ].join(" ")}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main id="top" className="portfolio-main mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:px-8 lg:pt-16">
        <section className="hero-section grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div className="hero-copy">
            <div className="hero-badge mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--text-soft)]">
              <Layers3 size={12} />
              Frontend Developer · UI Engineering
            </div>

            <h1 className="hero-title max-w-2xl text-4xl font-semibold tracking-[-0.06em] text-[var(--text-strong)] sm:text-5xl lg:text-[4rem] lg:leading-[1.05]">
              Thoughtful interfaces for{" "}
              <span className="hero-emphasis">real-world work.</span>
            </h1>

            <p className="hero-intro mt-6 max-w-xl text-lg leading-8 text-[var(--text-soft)]">
              I turn complex ERP and SaaS workflows into clear, responsive experiences with React, Next.js, and TypeScript.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#projects"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_8px_20px_rgba(25,25,20,0.12)] hover:translate-y-[-1px] hover:bg-[var(--accent-strong)]"
              >
                View Projects
                <ArrowUpRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)]"
              >
                Contact Me
                <Mail size={16} />
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-[var(--text-soft)]">
              <a href="https://github.com/Abhilash-Potegaonkar" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                <Code2 size={14} />
                GitHub
              </a>
              <a href="https://www.linkedin.com/in/abhilash-potegaonkar-a210aa178" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 hover:border-[var(--border-strong)] hover:text-[var(--text)]">
                <BriefcaseBusiness size={14} />
                LinkedIn
              </a>
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--accent-soft)] px-3 py-1.5 text-[var(--accent)]">
                <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
                Open to opportunities
              </span>
            </div>

            <div className="mt-8 flex items-center gap-3 text-sm text-[var(--text-soft)]">
              <a href="/Abhilash-Potegaonkar-CV.txt" download className="inline-flex items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2.5 font-medium text-[var(--text)] hover:bg-[var(--surface-strong)]">
                <BriefcaseBusiness size={16} />
                Download CV
              </a>
            </div>
          </div>

          <div className="hero-visual relative">
            <div className="dashboard-showcase relative" aria-hidden="true">
              <div className="dashboard-window relative overflow-hidden rounded-[1.7rem] border p-3 shadow-[0_20px_50px_rgba(20,18,15,0.12)] sm:p-4">
                <div className="dashboard-chrome flex items-center justify-between border-b px-1 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-stone-500" />
                      <span className="h-2 w-2 rounded-full bg-stone-400" />
                      <span className="h-2 w-2 rounded-full bg-stone-300" />
                    </div>
                    <span className="ml-2 text-[10px] tracking-wide text-neutral-400">workspace / overview</span>
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/5 px-2 py-1 text-[9px] font-medium uppercase tracking-[0.14em] text-neutral-300">
                    UI preview
                  </span>
                </div>

                <div className="grid grid-cols-[2.8rem_1fr] sm:grid-cols-[3.4rem_1fr]">
                  <aside className="dashboard-sidebar flex flex-col items-center gap-4 border-r py-4">
                    <span className="mb-1 flex h-8 w-8 items-center justify-center rounded-xl bg-[var(--accent)] text-[10px] font-bold text-[var(--accent-foreground)]">A</span>
                    <span className="dashboard-nav-item dashboard-nav-current"><Layers3 size={15} /></span>
                    <span className="dashboard-nav-item"><Users size={15} /></span>
                    <span className="dashboard-nav-item"><BriefcaseBusiness size={15} /></span>
                    <span className="dashboard-nav-item"><Sparkles size={15} /></span>
                  </aside>

                  <div className="min-w-0 p-3 sm:p-4">
                    <div className="mb-4 flex items-start justify-between gap-2">
                      <div>
                        <p className="text-[9px] uppercase tracking-[0.18em] text-neutral-400">People / Overview</p>
                        <h2 className="mt-1 text-sm font-semibold text-white sm:text-base">Team overview</h2>
                      </div>
                      <span className="rounded-lg border border-white/10 bg-white/5 px-2 py-1 text-[9px] text-neutral-300">Last 30 days</span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <div className="dashboard-stat rounded-xl border p-3">
                        <p className="text-[9px] text-neutral-400">Internal users</p>
                        <div className="mt-1 flex items-end justify-between gap-1">
                          <strong className="text-lg font-semibold leading-none text-white sm:text-xl">5,000+</strong>
                          <span className="text-[9px] text-neutral-400">ERP + SaaS</span>
                        </div>
                        <div className="mt-3 h-1 rounded-full bg-white/10"><div className="h-full w-3/4 rounded-full bg-[var(--accent)]" /></div>
                      </div>
                      <div className="dashboard-stat rounded-xl border p-3">
                        <p className="text-[9px] text-neutral-400">Build time</p>
                        <div className="mt-1 flex items-end justify-between gap-1">
                          <strong className="text-lg font-semibold leading-none text-white sm:text-xl">-47%</strong>
                          <span className="text-[9px] text-[#e6a083]">improved</span>
                        </div>
                        <div className="mt-3 h-1 rounded-full bg-white/10"><div className="h-full w-2/3 rounded-full bg-[#e6a083]" /></div>
                      </div>
                    </div>

                    <div className="dashboard-stat mt-2 rounded-xl border p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-[10px] font-medium text-neutral-100">Workflow activity</p>
                          <p className="mt-0.5 text-[9px] text-neutral-400">A clearer view of everyday work</p>
                        </div>
                        <span className="flex items-center gap-1.5 text-[9px] text-neutral-300"><span className="h-1.5 w-1.5 rounded-full bg-[#e6a083]" />Updated</span>
                      </div>
                      <div className="dashboard-chart mt-3 flex h-24 items-end gap-2 border-b border-white/10 px-1">
                        {[42, 68, 53, 86, 61, 96, 74].map((height, index) => (
                          <div key={index} className="flex h-full flex-1 items-end">
                            <span className="dashboard-bar w-full rounded-t-sm" style={{ height: `${height}%`, opacity: 0.45 + index * 0.07 }} />
                          </div>
                        ))}
                      </div>
                      <div className="mt-2 flex justify-between px-1 text-[8px] text-neutral-500">
                        {["M", "T", "W", "T", "F", "S", "S"].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}
                      </div>
                    </div>

                    <div className="mt-2 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2">
                      <div className="flex items-center gap-2">
                        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[#e6a083]"><Check size={13} /></span>
                        <div>
                          <p className="text-[9px] font-medium text-neutral-100">Built around people</p>
                          <p className="text-[8px] text-neutral-400">Thoughtful UI, reliable workflows</p>
                        </div>
                      </div>
                      <ArrowUpRight size={14} className="text-[#e6a083]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="metrics-strip mt-20 grid gap-4 border-y border-[var(--border)] bg-[var(--surface)] py-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {profileMetrics.map((metric) => (
            <div key={metric.label} className="metric-card rounded-2xl border border-[var(--border)] bg-[var(--surface-soft)] p-4">
              <p className="text-3xl font-semibold tracking-[-0.06em] text-[var(--text-strong)]">
                <AnimatedMetric value={metric.value} suffix={metric.suffix} />
              </p>
              <p className="mt-2 text-sm text-[var(--text-soft)]">{metric.label}</p>
            </div>
          ))}
        </section>

        <section id="about" className="scroll-mt-24 py-20">
          <SectionHeader
            eyebrow="About"
            title="About Me"
            description="Frontend Developer with 3+ years of experience building scalable ERP and SaaS systems across Transport, HRMS and DMS domains."
          />

          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="portfolio-card rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-6 shadow-[0_20px_60px_rgba(2,6,23,0.18)]">
              <p className="text-base leading-8 text-[var(--text-soft)]">
                I build enterprise frontend systems that turn complex business processes into clear, scalable, and reliable user experiences. My work focuses on ERP and SaaS dashboards, operational workflows, RBAC-driven access patterns, and form-heavy experiences where consistency, speed, and usability matter.
              </p>
              <p className="mt-5 text-base leading-8 text-[var(--text-soft)]">
                I collaborate closely with backend, product, and design teams to align API contracts, improve frontend performance, and keep the architecture maintainable as systems grow. I also use AI tools like Claude, GitHub Copilot, and ChatGPT to accelerate delivery while maintaining quality and maintainability.
              </p>
            </div>

            <div className="portfolio-card rounded-[2rem] border border-[var(--border)] bg-[var(--surface-strong)] p-6 text-[var(--text)] shadow-[0_20px_60px_rgba(2,6,23,0.12)]">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Professional Summary</p>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-soft)]">
                <li className="flex gap-2"><span className="mt-2 text-[var(--accent)]">•</span><span>Design and build enterprise frontend systems for complex operational workflows</span></li>
                <li className="flex gap-2"><span className="mt-2 text-[var(--accent)]">•</span><span>Develop RBAC-based dashboards and role-driven business tools for large user bases</span></li>
                <li className="flex gap-2"><span className="mt-2 text-[var(--accent)]">•</span><span>Create reusable UI components and scalable design patterns across product surfaces</span></li>
                <li className="flex gap-2"><span className="mt-2 text-[var(--accent)]">•</span><span>Build form-heavy experiences that balance clarity, usability, and business accuracy</span></li>
                <li className="flex gap-2"><span className="mt-2 text-[var(--accent)]">•</span><span>Optimize React and Next.js applications for performance, maintainability, and scale</span></li>
              </ul>
            </div>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {strengths.map(({ title, description, icon: Icon }) => (
              <div key={title} className="portfolio-card rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[0_16px_40px_rgba(2,6,23,0.08)]">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent-strong)]">
                  <Icon size={18} />
                </div>
                <h3 className="text-lg font-semibold text-[var(--text-strong)]">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-[var(--text-soft)]">{description}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="skills" className="scroll-mt-24 py-20">
          <SectionHeader
            eyebrow="Skills"
            title="Technical strengths"
            description="A practical mix of product-facing UI implementation, architecture decisions and enterprise-grade workflows."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {skillGroups.map((group) => (
              <div key={group.title} className="portfolio-card rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="mb-4 text-lg font-semibold text-[var(--text-strong)]">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span key={item} className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-1.5 text-[11px] font-medium text-[var(--text-soft)]">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 py-20">
          <SectionHeader
            eyebrow="Experience"
            title="Career timeline"
            description="From enterprise frontend delivery to independent development of AI-powered SaaS products."
          />

          <div className="rounded-[2rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_20px_60px_rgba(2,6,23,0.16)] sm:p-7">
            <div className="relative pl-0 sm:pl-8">
              <div className="absolute left-3.5 top-2 hidden h-[calc(100%-0.5rem)] w-px bg-[var(--border)] sm:block" />
              <div className="space-y-8">
                <div className="relative">
                  <div className="absolute -left-2 top-1 hidden h-4 w-4 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)] sm:block" />
                  <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-5 sm:ml-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">July 2026 — Present</p>
                        <h3 className="mt-2 text-2xl font-semibold text-[var(--text-strong)]">Independent AI Developer</h3>
                        <p className="mt-2 text-base text-[var(--text-soft)]">Self-employed · Enterprise AI Copilot</p>
                      </div>
                      <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.2em] text-[var(--text-soft)]">
                        AI &amp; SaaS
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-soft)]">
                      <li className="flex gap-3"><Check size={16} className="mt-1 shrink-0 text-[var(--accent-strong)]" /><span>Building Enterprise AI Copilot, a full-stack assistant with role-based access for Admin, HR, Manager, and Employee users.</span></li>
                      <li className="flex gap-3"><Check size={16} className="mt-1 shrink-0 text-[var(--accent-strong)]" /><span>Developing AI chat with streaming responses and Retrieval-Augmented Generation (RAG), embeddings, and vector search for knowledge-grounded answers.</span></li>
                      <li className="flex gap-3"><Check size={16} className="mt-1 shrink-0 text-[var(--accent-strong)]" /><span>Applying server-side session and request validation, rate limiting, and modular integration with local LLM providers.</span></li>
                    </ul>
                  </div>
                </div>

                <div className="relative">
                  <div className="absolute -left-2 top-1 hidden h-4 w-4 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)] sm:block" />
                  <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-soft)] p-5 sm:ml-8">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                      <div>
                        <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">2023 — June 2026</p>
                        <h3 className="mt-2 text-2xl font-semibold text-[var(--text-strong)]">Frontend Developer</h3>
                        <p className="mt-2 text-base text-[var(--text-soft)]">JUNO Software Systems Pvt. Ltd.</p>
                      </div>
                      <span className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-[0.68rem] uppercase tracking-[0.2em] text-[var(--text-soft)]">
                        Pune, India
                      </span>
                    </div>

                    <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-soft)]">
                      <li className="flex gap-3"><Check size={16} className="mt-1 text-[var(--accent-strong)]" /><span>Built and maintained ERP web modules for Transport, HRMS and DMS serving 500+ internal users using React, TypeScript and Next.js.</span></li>
                      <li className="flex gap-3"><Check size={16} className="mt-1 text-[var(--accent-strong)]" /><span>Integrated REST APIs using parallel calls, shared async utility patterns and partial failure handling, reducing data-fetch errors by approximately 30% across modules.</span></li>
                      <li className="flex gap-3"><Check size={16} className="mt-1 text-[var(--accent-strong)]" /><span>Implemented admin dashboards with advanced filters, date pickers and RBAC supporting multiple user permission levels.</span></li>
                      <li className="flex gap-3"><Check size={16} className="mt-1 text-[var(--accent-strong)]" /><span>Improved frontend performance through component memoization, state batching and a shared design system using shadcn/ui, MUI and Tailwind CSS.</span></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 py-20">
          <SectionHeader
            eyebrow="Projects"
            title="Selected case studies"
            description="A closer look at the product problems, interface decisions, and engineering outcomes behind my work."
          />

          <article className="portfolio-card case-study-card mb-8 overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-5 sm:p-8">
            <div className="case-study-meta flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-3">
                <span className="case-study-number">01</span>
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">AI product · Enterprise SaaS</span>
              </div>
              <span className="text-xs text-[var(--text-soft)]">Full-stack · RBAC · RAG</span>
            </div>

            <div className="mt-6 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.035em] text-[var(--text-strong)] sm:text-3xl">Enterprise AI Copilot</h3>
                <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--text-soft)]">
                  An enterprise AI assistant built with Next.js and TypeScript, featuring secure authentication, role-based access control, employee directory management, AI-powered chat, and Retrieval-Augmented Generation (RAG).
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {["Next.js", "React", "TypeScript", "Auth.js", "Prisma", "PostgreSQL", "RAG", "Server-Sent Events"].map((tech) => (
                    <span key={tech} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--text-soft)]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-7 grid gap-4 sm:grid-cols-2">
                  <div>
                    <p className="case-study-label">Challenge</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">Give employees useful AI answers without exposing information beyond their role.</p>
                  </div>
                  <div>
                    <p className="case-study-label">Approach</p>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-soft)]">Combine role-aware access with streamed, knowledge-grounded responses.</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 border-t border-[var(--border)] pt-5 text-sm leading-6 text-[var(--text-soft)]">
                  <li className="flex gap-3"><Check size={15} className="mt-1 shrink-0 text-[var(--accent)]" /><span>RBAC for Admin, HR, Manager, and Employee roles, including a protected employee directory.</span></li>
                  <li className="flex gap-3"><Check size={15} className="mt-1 shrink-0 text-[var(--accent)]" /><span>Streaming chat over SSE with embeddings and vector search for RAG responses.</span></li>
                  <li className="flex gap-3"><Check size={15} className="mt-1 shrink-0 text-[var(--accent)]" /><span>Server-side validation, rate limiting, and modular local LLM integration.</span></li>
                </ul>
              </div>

              <div className="case-study-preview flex min-h-72 flex-col rounded-[1.25rem] border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5" aria-hidden="true">
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
                      <BrainCircuit size={18} strokeWidth={1.7} />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-strong)]">Knowledge assistant</p>
                      <p className="mt-0.5 text-[10px] text-[var(--text-soft)]">Role-aware workspace</p>
                    </div>
                  </div>
                  <span className="case-study-label">Illustrative UI</span>
                </div>

                <div className="mt-5 ml-auto max-w-[82%] rounded-2xl rounded-br-md bg-[var(--surface-soft)] px-4 py-3 text-xs leading-5 text-[var(--text)]">
                  How do I submit a leave request?
                </div>

                <div className="mt-3 flex max-w-[92%] gap-3 rounded-2xl rounded-bl-md border border-[var(--border)] bg-[var(--surface-strong)] px-4 py-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]"><Sparkles size={13} /></span>
                  <p className="text-xs leading-5 text-[var(--text-soft)]">Here are the steps from your company&apos;s leave policy.</p>
                </div>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5">
                  <span className="inline-flex items-center gap-2 text-[10px] text-[var(--text-soft)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />Source: Leave policy
                  </span>
                  <span className="rounded-full border border-[var(--border)] px-2.5 py-1 text-[9px] uppercase tracking-[0.14em] text-[var(--muted)]">Illustration</span>
                </div>
              </div>
            </div>
          </article>

          <article className="portfolio-card case-study-card overflow-hidden rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-5 sm:p-8">
            <div className="case-study-meta flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4">
              <div className="flex items-center gap-3">
                <span className="case-study-number">02</span>
                <span className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">People operations · HRMS</span>
              </div>
              <span className="text-xs text-[var(--text-soft)]">UI engineering · Performance</span>
            </div>

            <div className="mt-6 grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
              <div>
                <h3 className="text-2xl font-semibold tracking-[-0.035em] text-[var(--text-strong)] sm:text-3xl">{projects[0].name}</h3>
                <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--text-soft)]">A faster, more stable HR workflow for attendance, leave, and employee operations.</p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {projects[0].stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 text-[11px] text-[var(--text-soft)]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2 sm:gap-4">
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">Build time</p>
                    <p className="mt-2 text-xl font-semibold text-[var(--text-strong)] sm:text-2xl">-47%</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">Stability</p>
                    <p className="mt-2 text-xl font-semibold text-[var(--text-strong)] sm:text-2xl">+40%</p>
                  </div>
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3">
                    <p className="text-[0.62rem] uppercase tracking-[0.14em] text-[var(--muted)]">Downtime</p>
                    <p className="mt-2 text-xl font-semibold text-[var(--text-strong)] sm:text-2xl">Zero</p>
                  </div>
                </div>

                <ul className="mt-6 space-y-3 text-sm leading-7 text-[var(--text-soft)]">
                  {projects[0].highlights.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-[var(--accent)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-5">
                <PreviewGraphic type={projects[0].preview} />
                <div className="rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface)] p-4 text-[var(--text)]">
                  <p className="text-[0.68rem] uppercase tracking-[0.22em] text-[var(--muted)]">Impact</p>
                  <p className="mt-3 text-lg font-medium text-[var(--text-strong)]">{projects[0].impact}</p>
                </div>
              </div>
            </div>
          </article>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {projects.slice(1).map((project, index) => (
              <article key={project.name} className="portfolio-card case-study-card rounded-[1.5rem] border border-[var(--border)] bg-[var(--surface-strong)] p-5 sm:p-6">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-[var(--muted)]">
                    <span className="case-study-number">{String(index + 3).padStart(2, "0")}</span>
                    {project.domain}
                  </span>
                  <span className="case-study-label">Case study</span>
                </div>

                <h3 className="text-2xl font-semibold text-[var(--text-strong)]">{project.name}</h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span key={tech} className="rounded-full border border-[var(--border)] bg-[var(--surface-soft)] px-2.5 py-1 text-[11px] text-[var(--text-soft)]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-5">
                  <PreviewGraphic type={project.preview} />
                </div>

                <ul className="mt-5 space-y-3 text-sm leading-7 text-[var(--text-soft)]">
                  {project.highlights.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-2 w-2 rounded-full bg-[var(--text)]" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

        </section>

        <section id="certifications" className="scroll-mt-24 py-20">
          <SectionHeader
            eyebrow="Certifications"
            title="Continuous learning"
            description="Recent professional certifications focused on AI workflows, modern product delivery and applied foundations."
          />

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {certifications.map((certification) => (
              <article key={certification.name} className="portfolio-card rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-5 shadow-[0_18px_50px_rgba(2,6,23,0.12)]">
                <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">{certification.issuer}</p>
                <h3 className="mt-4 text-xl font-semibold text-[var(--text-strong)]">{certification.name}</h3>
                <p className="mt-2 text-sm text-[var(--text-soft)]">{certification.date}</p>
                <a href={certification.verificationUrl} target="_blank" rel="noreferrer" className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-strong)] hover:text-[var(--accent)]">
                  Verify Certificate
                  <ExternalLink size={14} />
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="education" className="scroll-mt-24 py-20">
          <SectionHeader
            eyebrow="Education"
            title="Academic background"
            description="Formal training in advanced computing alongside a grounding in engineering fundamentals."
          />

          <div className="grid gap-6 md:grid-cols-2">
            <article className="portfolio-card rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">PG-DAC</p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--text-strong)]">C-DAC, Pune</h3>
              <p className="mt-2 text-sm text-[var(--text-soft)]">September 2022 — March 2023</p>
              <p className="mt-4 text-sm text-[var(--text-soft)]">Post Graduate Diploma in Advanced Computing (Information Technology)</p>
            </article>

            <article className="portfolio-card rounded-[1.75rem] border border-[var(--border)] bg-[var(--surface)] p-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-[var(--muted)]">B.E. Engineering</p>
              <h3 className="mt-3 text-xl font-semibold text-[var(--text-strong)]">College of Engineering Hadapsar, Pune</h3>
              <p className="mt-2 text-sm text-[var(--text-soft)]">2019</p>
              <p className="mt-4 text-sm text-[var(--text-soft)]">65%</p>
            </article>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 py-20">
          <div className="contact-card rounded-[2rem] border border-[var(--border)] bg-[var(--surface-strong)] p-7 text-[var(--text)] shadow-[0_18px_50px_rgba(25,25,20,0.1)] sm:p-10">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.24em] text-[var(--muted)]">Contact</p>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-[-0.04em] text-[var(--text-strong)] sm:text-4xl">
              Let&apos;s build something useful.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-8 text-[var(--text-soft)]">
              Interested in working together or discussing a frontend opportunity?
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="mailto:abhilashpotegaonkar88@gmail.com" className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--text-strong)] px-5 py-3 text-sm font-semibold text-[var(--bg)] hover:opacity-90">
                <Mail size={16} />
                Email Me
              </a>
              <a href="https://www.linkedin.com/in/abhilash-potegaonkar-a210aa178" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)]">
                <BriefcaseBusiness size={16} />
                LinkedIn
              </a>
              <a href="https://github.com/Abhilash-Potegaonkar" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] hover:border-[var(--border-strong)] hover:bg-[var(--surface-strong)]">
                <Code2 size={16} />
                GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-6 text-sm text-[var(--text-soft)] sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-medium text-[var(--text-strong)]">Abhilash Girish Potegaonkar</p>
            <p className="mt-1">Frontend Developer • React • Next.js • TypeScript</p>
          </div>

          <div className="flex items-center gap-4">
            <a href="https://github.com/Abhilash-Potegaonkar" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--text)]">
              <Code2 size={14} />
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/abhilash-potegaonkar-a210aa178" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-[var(--text)]">
              <BriefcaseBusiness size={14} />
              LinkedIn
            </a>
            <a href="mailto:abhilashpotegaonkar88@gmail.com" className="inline-flex items-center gap-2 hover:text-[var(--text)]">
              <Mail size={14} />
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
