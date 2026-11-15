import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import preview from "@/assets/corgi-home-preview.jpg.asset.json";
import demo from "@/assets/corgi-home-demo.mp4.asset.json";

const overview = "A community app for Corgi Cafe, London's free 24/7 co-working cafe for tech founders. It shows who's in the cafe right now and suggests one person to meet each day, with a reason why.";
const tags = ["Product", "Community", "AI-built", "Hackathon"];
const details = [
  ["The problem", "Corgi Cafe has a large tech community, but it's spread across WhatsApp, Luma, a newsletter and social media. You can see the events but not the people. Regulars don't know who's sitting next to them, and newcomers come to one demo night and never connect."],
  ["What I built", "A mobile app that gets people from the app to a coffee at the cafe. You check in with what you're working on, get one suggested intro a day with the reason you should meet, and see a short Founder of the Day profile. Events, a searchable member directory with \"New here\" badges and a forum for asks and offers sit alongside. WhatsApp stays for chat and Luma for tickets: Corgi Home tells you who to message."],
  ["What I learned", "Starting from the people, not the features, made the app worth opening every week. I wrote the brief and screen specs, built it with an AI app builder (Bilt), reviewed it screen by screen against a prototype and pitched it in 2 minutes. Next: profile-based matching, automatic Luma events, two intros every Monday and a dashboard showing how many intros turned into coffees."],
];

export function CorgiHomeProject() {
  return (
    <Dialog>
      <article className="reveal relative flex flex-col gap-6 md:col-span-2 md:items-center md:gap-12 md:flex-row-reverse">
        <DialogTrigger asChild>
          <Button variant="ghost" className="group relative h-auto w-full shrink-0 rounded-none bg-transparent px-0 py-4 hover:bg-transparent md:w-1/2" aria-label="Watch Corgi Home demo and details">
            <img src={preview.url} alt="Corgi Home app showing who is in the cafe now" className="aspect-[1/2] w-48 rounded-lg border object-contain shadow-soft sm:w-52" />
            <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground shadow-soft transition-transform motion-safe:group-hover:-translate-y-1"><Play className="size-4" />Watch demo</span>
          </Button>
        </DialogTrigger>
        <div className="flex flex-1 flex-col justify-center gap-5 md:py-6">
          <p className="-mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Mobile app · Built with Bilt</p>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-3xl">Corgi Home</h3>
            <span className="shrink-0 rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">2nd place · AI After 5 hackathon</span>
          </div>
          <p className="text-lg leading-relaxed">{overview}</p>
          <div className="flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}</div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <DialogTrigger asChild><Button className="h-auto whitespace-normal py-3"><Play />View details</Button></DialogTrigger>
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
