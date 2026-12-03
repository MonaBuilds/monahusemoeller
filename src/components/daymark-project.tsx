import { ArrowUpRight, Github, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import demo from "@/assets/daymark-demo.mp4.asset.json";
import preview from "@/assets/daymark-preview.jpg.asset.json";

const DAYMARK_URL = "https://getdaymark.lovable.app";
const GITHUB_URL = "https://github.com/MonaBuilds/daymark";
const overview = "A calm life operating system that pulls together my calendar, daily to-dos and actionable emails. It connects to my AI assistant, which can help plan and manage my day with my approval.";
const summary = "A calm life operating system for my calendar, to-dos and emails, with an AI assistant.";
const tags = ["Product design", "AI-assisted build", "Agent integration"];

export function DaymarkProject() {
  return (
    <Dialog>
      <article className="reveal flex gap-5 rounded-lg border bg-card p-5">
        <DialogTrigger asChild>
          <button type="button" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Watch Daymark demo and details">
            <img src={preview.url} alt="Daymark showing today's tasks and calendar" loading="lazy" className="aspect-[9/16] w-20 rounded-md border object-contain shadow-soft sm:w-24" />
          </button>
        </DialogTrigger>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl">Daymark</h3>
            <span className="rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">Live</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <DialogTrigger asChild><Button size="sm"><Play />View details</Button></DialogTrigger>
            <Button asChild variant="link" size="sm" className="px-0"><a href={DAYMARK_URL} target="_blank" rel="noopener noreferrer">Open Daymark<ArrowUpRight /></a></Button>
            <Button asChild variant="link" size="sm" className="px-0"><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Daymark on GitHub"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </article>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg p-6 sm:p-8">
        <div className="pr-6">
          <DialogTitle className="text-3xl font-normal tracking-normal">Daymark</DialogTitle>
          <DialogDescription className="mt-3 max-w-xl text-base leading-relaxed">{overview}</DialogDescription>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex justify-center bg-secondary p-4">
            <video controls playsInline preload="metadata" poster={preview.url} className="aspect-[9/16] w-full max-w-64 rounded-md" aria-label="Daymark product demo">
              <source src={demo.url} type="video/mp4" />
              Your browser does not support video playback. <a href={demo.url}>Download the demo</a>.
            </video>
          </div>
          <div className="space-y-6 py-1">
            <div><h3 className="mb-2 text-xl">The problem</h3><p className="text-sm leading-relaxed text-muted-foreground">My goals lived in one place, my week in another, and my day in my head. Tasks were disconnected from my calendar and inbox, leaving AI assistants without the context to help me plan.</p></div>
            <div><h3 className="mb-2 text-xl">What I built</h3><p className="text-sm leading-relaxed text-muted-foreground">A calm, mobile-first life operating system connecting goals, the week and today. Live Google Calendar and actionable Gmail follow-ups bring the day into one place. A remote MCP server lets Claude, Grok and Instinct connect to the app to help me plan. I decide what the agent can do alone and what needs my approval.</p></div>
            <div><h3 className="mb-2 text-xl">What I learned</h3><p className="text-sm leading-relaxed text-muted-foreground">Simple wins. I cut quarterly targets to keep the flow obvious, and learned where an agent helps and where I need to stay in control.</p></div>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="h-auto whitespace-normal py-3"><a href={DAYMARK_URL} target="_blank" rel="noopener noreferrer">Launch Daymark<ArrowUpRight /></a></Button>
              <Button asChild variant="link" className="px-0"><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="Daymark on GitHub"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a></Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}