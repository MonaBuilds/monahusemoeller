import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import preview from "@/assets/corgi-home-preview.jpg.asset.json";
import demo from "@/assets/corgi-home-demo.mp4.asset.json";

const overview = "A community app for Corgi Cafe, London's free 24/7 co-working cafe for tech founders. It shows who's in the cafe right now and suggests one person to meet each day, with a reason why.";
const summary = "A community app showing who's at Corgi Cafe now, with one suggested intro a day.";
const tags = ["Product", "Community", "AI-built", "Hackathon"];
const details = [
  ["The problem", "Corgi Cafe has a large tech community, but it's spread across WhatsApp, Luma, a newsletter and social media. You can see the events but not the people. Regulars don't know who's sitting next to them, and newcomers come to one demo night and never connect."],
  ["What I built", "A mobile app that gets people from the app to a coffee at the cafe. You check in with what you're working on, get one suggested intro a day with the reason you should meet, and see a short Founder of the Day profile. Events, a searchable member directory with \"New here\" badges and a forum for asks and offers sit alongside. WhatsApp stays for chat and Luma for tickets: Corgi Home tells you who to message."],
  ["What I learned", "Starting from the people, not the features, made the app worth opening every week. I wrote the brief and screen specs, built it with an AI app builder (Bilt), reviewed it screen by screen against a prototype and pitched it in 2 minutes. Next: profile-based matching, automatic Luma events, two intros every Monday and a dashboard showing how many intros turned into coffees."],
];

export function CorgiHomeProject() {
  return (
    <Dialog>
      <article className="reveal flex gap-5 rounded-lg border bg-card p-5">
        <DialogTrigger asChild>
          <button type="button" className="shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" aria-label="Watch Corgi Home demo and details">
            <img src={preview.url} alt="Corgi Home app showing who is in the cafe now" loading="lazy" className="aspect-[1/2] w-20 rounded-md border object-contain shadow-soft sm:w-24" />
          </button>
        </DialogTrigger>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-2xl">Corgi Home</h3>
            <span className="rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">2nd place · AI After 5 hackathon</span>
          </div>
          <p className="text-sm leading-relaxed text-muted-foreground">{summary}</p>
          <div className="mt-auto flex flex-wrap items-center gap-3">
            <DialogTrigger asChild><Button size="sm"><Play />View details</Button></DialogTrigger>
          </div>
        </div>
      </article>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg p-6 sm:p-8">
        <div className="pr-6">
          <DialogTitle className="text-3xl font-normal tracking-normal">Corgi Home</DialogTitle>
          <DialogDescription className="mt-3 max-w-xl text-base leading-relaxed">Built at the Coffee &amp; Build mobile app hackathon. {overview}</DialogDescription>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex justify-center bg-secondary p-4">
            <video controls playsInline preload="metadata" poster={preview.url} className="aspect-[652/1358] w-full max-w-64 rounded-md" aria-label="Corgi Home demo">
              <source src={demo.url} type="video/mp4" />
              Your browser does not support video playback. <a href={demo.url}>Download the demo</a>.
            </video>
          </div>
          <div className="space-y-6 py-1">
            {details.map(([heading, text]) => <div key={heading}><h3 className="mb-2 text-xl">{heading}</h3><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
