import React from "react";
import { ArrowUpRight, Github } from "lucide-react";
import realEstateScreenshot from "@/assets/projects/real-estate-live.webp";
import otasScreenshot from "@/assets/projects/otas-live.webp";

const DEMO_URL = "https://real-estate-management-mu.vercel.app/";
const CODE_URL = "https://github.com/abdallahedreeso/real-estate-management";
const OTAS_URL = "https://www.otas.net/";

export const ProjectsSection = React.memo(function ProjectsSection() {
  return (
    <section id="projects" className="min-h-full bg-background px-4 py-8 text-foreground sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl">
        <header className="mb-8 max-w-2xl">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">Selected work / 01</p>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Real Estate Management</h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
            I led the team behind this property marketplace, from planning and UI direction through implementation and code review.
          </p>
        </header>

        <article className="overflow-hidden rounded-2xl border border-border bg-card shadow-lg">
          <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the Real Estate live demo" className="block overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-500">
            <img
              src={realEstateScreenshot}
              alt="Real Estate live homepage showing the property discovery hero and navigation"
              width={1280}
              height={720}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover object-top"
            />
          </a>
          <div className="grid gap-6 p-5 sm:p-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">My role · Project lead and frontend engineer</p>
              <h3 className="mt-2 text-xl font-semibold">What I led and built</h3>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground">
                I broke the work into tasks, assigned them across the team, chose the UI direction, and reviewed code and delivery. I also built the current interface and new product features.
              </p>
              <ul className="mt-4 grid list-disc gap-x-8 gap-y-2 pl-5 text-sm leading-6 text-muted-foreground sm:grid-cols-2">
                <li>Interactive listing maps, location picking, and GPS utilities</li>
                <li>Authentication, protected flows, and frontend integration with Supabase</li>
                <li>Property creation and editing, search filters, and responsive UI</li>
                <li>Light/dark themes, wishlist interactions, and listing analytics</li>
                <li>Realtime listing updates, PWA support, and automated UI tests</li>
              </ul>
              <div className="mt-4 flex flex-wrap gap-2" aria-label="Project technologies">
                {["React", "Vite", "Supabase", "Clerk", "Zustand", "Ant Design", "Tailwind CSS"].map((tech) => (
                  <span key={tech} className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground">{tech}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <a href={DEMO_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white transition-colors hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500">
                Live demo <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a href={CODE_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-sm font-medium transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500">
                <Github className="h-4 w-4" aria-hidden="true" /> Source code
              </a>
            </div>
          </div>
        </article>

        <article className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-lg lg:grid lg:grid-cols-2">
          <a href={OTAS_URL} target="_blank" rel="noopener noreferrer" aria-label="Open the OTAS production website" className="block overflow-hidden focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-cyan-500">
            <img
              src={otasScreenshot}
              alt="Screenshot of the public OTAS homepage in Arabic"
              width={1440}
              height={900}
              loading="lazy"
              decoding="async"
              className="h-full min-h-56 w-full object-cover object-top"
            />
          </a>
          <div className="flex flex-col justify-center p-5 sm:p-7">
            <p className="font-mono text-xs uppercase tracking-wider text-cyan-600 dark:text-cyan-400">Selected work / 02 · Production platform</p>
            <h3 className="mt-3 text-2xl font-semibold">OTAS travel ecosystem</h3>
            <p className="mt-3 text-sm leading-6 text-muted-foreground">
              At SolutionPlus, I implemented reusable frontend components and integrated REST APIs across the OTAS ecosystem. My broader work there also included contributing to Vue/Nuxt migrations and SEO improvements for Nuxt applications.
            </p>
            <p className="mt-3 text-xs leading-5 text-muted-foreground">Image shows the current public OTAS homepage; the contribution summary describes my work during 2024–2025.</p>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="OTAS work areas">
              {["Vue", "Nuxt", "REST APIs", "Reusable UI", "SEO"].map((area) => (
                <span key={area} className="rounded-full border border-border bg-muted/50 px-2.5 py-1 text-xs text-muted-foreground">{area}</span>
              ))}
            </div>
            <a href={OTAS_URL} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-cyan-600 px-4 text-sm font-medium text-white transition-colors hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-500">
              Visit production site <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </article>
      </div>
    </section>
  );
});
