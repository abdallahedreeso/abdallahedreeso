import React, { lazy, Suspense } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useOpenWindowIds, usePortfolioActions, WindowId } from "@/store/use-portfolio-store";
import { TopBar } from "@/components/os/top-bar";
import { OSDock } from "@/components/os/dock";
import { OSWindowFrame } from "@/components/os/window-frame";
import { Terminal, User, FolderGit2, Cpu, Mail, Sparkles, Bot, X, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AIAssistant } from "@/components/ai-assistant";
import { useIsMobile } from "@/hooks/use-mobile";
import chibiEdreeso from "@/assets/chibi-edreeso.webp";

// Lazy-loaded section components for optimal bundle payload (~101 kB initial load)
const AboutSection = lazy(() =>
  import("@/components/about-section").then((m) => ({ default: m.AboutSection }))
);
const ProjectsSection = lazy(() =>
  import("@/components/projects-section").then((m) => ({ default: m.ProjectsSection }))
);
const SkillsSection = lazy(() =>
  import("@/components/skills-section").then((m) => ({ default: m.SkillsSection }))
);
const ContactSection = lazy(() =>
  import("@/components/contact-section").then((m) => ({ default: m.ContactSection }))
);
const HeroSection = lazy(() =>
  import("@/components/hero-section").then((m) => ({ default: m.HeroSection }))
);

const WINDOW_TITLES: Record<WindowId, string> = {
  hero: "Terminal / Overview",
  about: "About Me",
  projects: "Selected Projects",
  skills: "Technical Skills",
  contact: "Get In Touch",
  assistant: "AI Portfolio Concierge",
};

// Cyber-Minimalist Loader Fallback
function WindowLoader({ title }: { title: string }) {
  return (
    <div className="h-64 flex flex-col items-center justify-center gap-4 text-cyan-400">
      <div className="relative flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-cyan-500/20 border-t-cyan-400 rounded-full animate-spin" />
        <Sparkles className="w-5 h-5 absolute text-cyan-300 animate-pulse" />
      </div>
      <div className="text-xs font-mono tracking-widest text-zinc-400">
        LOADING {title.toUpperCase()}...
      </div>
    </div>
  );
}

const DesktopBioCard = React.memo(function DesktopBioCard({
  onOpenWindow,
}: {
  onOpenWindow: (id: WindowId) => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="absolute top-0 left-0 right-0 bottom-20 flex items-center justify-center p-4 sm:p-6 z-0 pointer-events-none overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="pointer-events-auto relative max-w-2xl w-full p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl bg-white/70 dark:bg-zinc-950/40 backdrop-blur-md border border-slate-200/80 dark:border-white/10 shadow-2xl text-center space-y-4 sm:space-y-5 md:space-y-6 transition-colors duration-300 my-auto"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 8 }}
          animate={prefersReducedMotion
            ? { opacity: 1, scale: 1, y: 0 }
            : { opacity: 1, scale: 1, y: [0, -3, 0], rotate: [-1, 1, -1] }}
          transition={prefersReducedMotion
            ? { delay: 0.15, duration: 0.25 }
            : {
                opacity: { delay: 0.15, duration: 0.25 },
                scale: { delay: 0.15, type: "spring", stiffness: 280, damping: 22 },
                y: { delay: 0.5, duration: 3.6, repeat: Infinity, ease: "easeInOut" },
                rotate: { delay: 0.5, duration: 4.2, repeat: Infinity, ease: "easeInOut" },
              }}
          className="relative mx-auto h-20 w-20 overflow-hidden rounded-full border border-cyan-500/40 bg-cyan-500/10 shadow-[0_0_24px_rgba(6,182,212,0.18)] sm:h-24 sm:w-24"
          aria-label="Abdallah Edrees cartoon portrait"
        >
          <img
            src={chibiEdreeso}
            alt="Abdallah Edrees cartoon portrait"
            className="pointer-events-none absolute left-1/2 top-[-18px] w-[136px] max-w-none -translate-x-1/2 select-none sm:top-[-20px] sm:w-[164px]"
          />
        </motion.div>

        {!prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.6, 1, 1, 0.8], y: [4, 0, 0, -4] }}
            transition={{ duration: 3.8, repeat: Infinity, repeatDelay: 1.2, times: [0, 0.18, 0.72, 1], ease: "easeInOut" }}
            className="pointer-events-none absolute left-1/2 top-4 ml-9 flex h-8 w-8 items-center justify-center rounded-full border border-cyan-500/35 bg-white/90 text-cyan-600 shadow-lg backdrop-blur-md dark:bg-zinc-900/90 dark:text-cyan-300 sm:top-5 sm:ml-11"
          >
            <Code2 className="h-4 w-4" />
            <span className="absolute -bottom-1 -left-1 h-2 w-2 rounded-full border border-cyan-500/30 bg-white dark:bg-zinc-900" />
          </motion.div>
        )}

        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white">
          Abdallah <span className="bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-600 dark:from-cyan-400 dark:via-sky-400 dark:to-blue-500 bg-clip-text text-transparent">Edrees</span>
        </h1>

        <p className="text-slate-600 dark:text-zinc-400 text-xs sm:text-sm md:text-base max-w-lg mx-auto leading-relaxed">
          Frontend Engineer specializing in scalable ERP and SaaS products with Vue.js, Nuxt.js, React.js, and TypeScript. Explore my work, skills, and experience through the desktop.
        </p>

        {/* Quick Launcher Shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 pt-1 sm:pt-2">
          <Button
            onClick={() => onOpenWindow("hero")}
            className="bg-cyan-500/15 hover:bg-cyan-500/25 border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 text-xs gap-2 shadow-sm"
          >
            <Terminal className="w-4 h-4" />
            Terminal
          </Button>
          <Button
            onClick={() => onOpenWindow("about")}
            className="bg-slate-200/60 hover:bg-slate-200/90 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-300/60 dark:border-white/15 text-slate-700 dark:text-zinc-200 text-xs gap-2"
          >
            <User className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
            About
          </Button>
          <Button
            onClick={() => onOpenWindow("skills")}
            className="bg-slate-200/60 hover:bg-slate-200/90 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-300/60 dark:border-white/15 text-slate-700 dark:text-zinc-200 text-xs gap-2"
          >
            <Cpu className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
            Skills
          </Button>
          <Button
            onClick={() => onOpenWindow("contact")}
            className="bg-slate-200/60 hover:bg-slate-200/90 dark:bg-white/5 dark:hover:bg-white/10 border border-slate-300/60 dark:border-white/15 text-slate-700 dark:text-zinc-200 text-xs gap-2"
          >
            <Mail className="w-4 h-4 text-purple-500 dark:text-purple-400" />
            Contact
          </Button>
        </div>
      </motion.div>
    </div>
  );
});

export function DesktopWorkspace() {
  const openWindowIds = useOpenWindowIds();
  const { openWindow, closeWindow } = usePortfolioActions();
  const isMobile = useIsMobile();
  const assistantPanelRef = React.useRef<HTMLDivElement>(null);
  const assistantTriggerRef = React.useRef<HTMLButtonElement>(null);
  const isAssistantOpen = openWindowIds.includes("assistant");

  React.useEffect(() => {
    if (!isAssistantOpen || isMobile) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (
        !assistantPanelRef.current?.contains(target) &&
        !assistantTriggerRef.current?.contains(target)
      ) {
        closeWindow("assistant");
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [closeWindow, isAssistantOpen, isMobile]);

  return (
    <div className="w-screen h-screen relative overflow-hidden bg-slate-100/90 dark:bg-[#030712] text-slate-800 dark:text-zinc-100 flex flex-col select-none transition-colors duration-300">
      {/* OS Ambient Lighting & Grid Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(14,165,233,0.12),rgba(255,255,255,0))] dark:bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(6,182,212,0.15),rgba(255,255,255,0))]" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#cbd5e140_1px,transparent_1px),linear-gradient(to_bottom,#cbd5e140_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#1f293710_1px,transparent_1px),linear-gradient(to_bottom,#1f293710_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />

      {/* Top Bar Header */}
      <TopBar />

      {/* Main Desktop Canvas */}
      <main className="flex-1 relative overflow-hidden w-full h-full">
        {/* Desktop Ambient Background Widget / Bio Card */}
        <DesktopBioCard onOpenWindow={openWindow} />

        {/* Windows Rendering Area */}
        <AnimatePresence>
          {openWindowIds.map((id) => (
            id === "assistant" && !isMobile ? null :
            <OSWindowFrame key={id} id={id}>
              <Suspense fallback={<WindowLoader title={WINDOW_TITLES[id]} />}>
                {id === "hero" && <HeroSection />}
                {id === "about" && <AboutSection />}
                {id === "projects" && <ProjectsSection />}
                {id === "skills" && <SkillsSection />}
                {id === "contact" && <ContactSection />}
                {id === "assistant" && <AIAssistant />}
              </Suspense>
            </OSWindowFrame>
          ))}
        </AnimatePresence>
      </main>

      <Button
        ref={assistantTriggerRef}
        onClick={() => openWindow("assistant")}
        className="fixed bottom-28 right-4 z-[55] rounded-full border border-cyan-400/40 bg-cyan-500/15 text-cyan-700 shadow-lg shadow-cyan-500/10 backdrop-blur-xl hover:bg-cyan-500/25 dark:text-cyan-300"
        size="icon"
        aria-label="Open AI portfolio assistant"
      >
        <Bot className="h-5 w-5" />
      </Button>

      <AnimatePresence>
        {isAssistantOpen && !isMobile && (
          <motion.div
            ref={assistantPanelRef}
            key="desktop-ai-assistant"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: "spring", stiffness: 360, damping: 30, mass: 0.8 }}
            style={{ transformOrigin: "bottom right" }}
            className="fixed bottom-28 right-4 z-[55] flex h-[min(620px,calc(100vh-136px))] w-[min(420px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-cyan-500/30 bg-white/90 p-4 shadow-2xl backdrop-blur-2xl dark:bg-zinc-950/90"
          >
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground"><span className="flex items-center gap-2"><Bot className="h-4 w-4 text-cyan-500" /> AI Assistant</span><Button variant="ghost" size="icon" onClick={() => closeWindow("assistant")} aria-label="Close AI assistant"><X className="h-4 w-4" /></Button></div>
            <AIAssistant />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glassmorphic Dock */}
      <OSDock />
    </div>
  );
}
