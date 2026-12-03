import { ArrowUpRight, Github, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import preview from "@/assets/so-what-preview.jpg.asset.json";
import demo from "@/assets/so-what-briefing-demo-sharing.mp4.asset.json";

const APP_URL = "https://why-it-matters-briefing.lovable.app";
const GITHUB_URL = "https://github.com/MonaBuilds/so-what-briefing";
const overview = "A news briefing that asks about your role first, then tells you why each story matters to you. It writes talking points you can share straight to WhatsApp, Slack, Teams or email.";
const tags = ["Product design", "AI prompting", "Live data integration"];
const details = [
  ["The problem", 'News apps tell you what happened, not what it means for your job, so you still have to work out the "so what" yourself before a meeting.'],
  ["What I built", "A short AI interview that learns your role, the decision you're facing and who you'll share the news with. It then picks recent stories from a live news source, explains why each one matters to you and writes a talking point you can use. A Share button sends any story, with its summary, talking point and source link, straight to WhatsApp, Slack, Teams or email."],
  ["What I learned", "One good question about the reader's decision does more for relevance than five generic settings, and live AI features need guardrails from day one: usage limits, caching and a spending cap."],
];

export function SoWhatProject() {
  return (
    <Dialog>
      <article className="reveal relative flex flex-col gap-6 md:col-span-2 md:items-center md:gap-12 md:flex-row">
        <DialogTrigger asChild>
          <Button variant="ghost" className="group relative h-auto w-full shrink-0 rounded-none bg-transparent px-0 py-4 hover:bg-transparent md:w-1/2" aria-label="Watch So-what demo and details">
            <img src={preview.url} alt="So-what briefing asking what news means for your role" className="aspect-[1/2] w-48 rounded-lg border object-contain shadow-soft sm:w-52" />
            <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground shadow-soft transition-transform motion-safe:group-hover:-translate-y-1"><Play className="size-4" />Watch demo</span>
          </Button>
        </DialogTrigger>
        <div className="flex flex-1 flex-col justify-center gap-5 md:py-6">
          <p className="-mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Web app · Built with Lovable</p>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-3xl">So-what</h3>
            <span className="shrink-0 rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">Live (beta)</span>
          </div>
          <p className="text-lg leading-relaxed">{overview}</p>
          <div className="flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}</div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
             <DialogTrigger asChild><Button className="h-auto whitespace-normal py-3"><Play />View details</Button></DialogTrigger>
            <Button asChild variant="link" className="px-0"><a href={APP_URL} target="_blank" rel="noopener noreferrer">Try So-what<ArrowUpRight /></a></Button>
            <Button asChild variant="link" className="px-0"><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="So-what on GitHub"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </article>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg p-6 sm:p-8">
        <div className="pr-6">
          <DialogTitle className="text-3xl font-normal tracking-normal">So-what</DialogTitle>
          <DialogDescription className="mt-3 max-w-xl text-base leading-relaxed">{overview}</DialogDescription>
        </div>
        <div className="space-y-8">
          <video controls playsInline preload="metadata" className="aspect-video w-full rounded-md bg-secondary" aria-label="So-what briefing demo">
            <source src={demo.url} type="video/mp4" />
            Your browser does not support video playback. <a href={demo.url}>Download the demo</a>.
          </video>
          <div className="space-y-6 py-1">
            {details.map(([heading, text]) => <div key={heading}><h3 className="mb-2 text-xl">{heading}</h3><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="h-auto whitespace-normal py-3"><a href={APP_URL} target="_blank" rel="noopener noreferrer">Try So-what<ArrowUpRight /></a></Button>
              <Button asChild variant="link" className="px-0"><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="So-what on GitHub"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a></Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}