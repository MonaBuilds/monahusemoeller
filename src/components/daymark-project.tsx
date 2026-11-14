import { ArrowUpRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import demo from "@/assets/daymark-demo.mp4.asset.json";
import preview from "@/assets/daymark-preview.jpg.asset.json";

const DAYMARK_URL = "https://getdaymark.lovable.app";
const overview = "A calm life operating system that pulls together my calendar, daily to-dos and actionable emails. It connects to my AI assistant, which can help plan and manage my day with my approval.";
const tags = ["Product design", "AI-assisted build", "Agent integration"];

export function DaymarkProject() {
  return (
    <Dialog>
      <article className="reveal relative flex flex-col gap-6 md:col-span-2 md:items-center md:gap-12 md:flex-row">
        <DialogTrigger asChild>
          <Button variant="ghost" className="group relative h-auto w-full shrink-0 rounded-none bg-transparent px-0 py-4 hover:bg-transparent md:w-1/2" aria-label="Watch Daymark demo and details">
            <img src={preview.url} alt="Daymark showing today's tasks, calendar appointments and the week ahead" className="aspect-[9/16] w-48 rounded-lg border object-contain shadow-soft sm:w-52" />
            <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground shadow-soft transition-transform motion-safe:group-hover:-translate-y-1"><Play className="size-4" />Watch demo</span>
          </Button>
        </DialogTrigger>
        <div className="flex flex-1 flex-col justify-center gap-5 md:py-6">
          <p className="-mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Web app · Built with Lovable</p>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-3xl">Daymark</h3>
            <span className="rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">Live</span>
          </div>
          <p className="text-lg leading-relaxed">{overview}</p>
          <div className="flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}</div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <DialogTrigger asChild><Button className="h-auto whitespace-normal py-3"><Play />View details</Button></DialogTrigger>
            <Button asChild variant="link" className="px-0"><a href={DAYMARK_URL} target="_blank" rel="noopener noreferrer">Open Daymark<ArrowUpRight /></a></Button>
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
            <Button asChild className="h-auto whitespace-normal py-3"><a href={DAYMARK_URL} target="_blank" rel="noopener noreferrer">Launch Daymark<ArrowUpRight /></a></Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}