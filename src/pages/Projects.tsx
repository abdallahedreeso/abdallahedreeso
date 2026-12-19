import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { ProjectsSection } from "@/components/projects-section";
import { ThemeProvider } from "@/components/theme-provider";

export default function Projects() {
  return (
    <ThemeProvider defaultTheme="system" storageKey="portfolio-theme">
      <div className="min-h-screen bg-background text-foreground">
        <header className="border-b border-border px-4 py-3 sm:px-8">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
            <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-lg text-sm font-medium focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to portfolio
            </Link>
            <span className="font-mono text-xs tracking-wider text-muted-foreground">EDREES.OS / PROJECTS</span>
          </div>
        </header>
        <main>
          <h1 className="sr-only">Selected projects</h1>
          <ProjectsSection />
        </main>
      </div>
    </ThemeProvider>
  );
}
