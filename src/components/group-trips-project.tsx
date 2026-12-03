import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import preview from "@/assets/group-trips-preview.jpg.asset.json";
import demo from "@/assets/group-trips-demo-30s.mp4.asset.json";

// Add the published Group Trips link here to show the "Try Group Trips" buttons.
const APP_URL = "";
const overview = "One place for a group trip, from first idea to final memories. Friends vote on dates, flights and stays before they go, then share a day-by-day plan and a recap of where they stayed, what they did and their best moments, with photos.";
const tags = ["Product design", "Group coordination", "Mobile-first"];
const details = [
  ["The problem", "Group trips get planned across WhatsApp threads, screenshots and spreadsheets. Nobody knows what's been decided, who's booked what, or where the best photos ended up."],
  ["Before the trip", "Vote on dates, flights and stays, compare the options side by side, and see who's booked what and the cost per person, all in one place. Paste a screenshot from Skyscanner, Booking or Airbnb and it fills in the details."],
  ["During the trip", "A shared day-by-day plan everyone can follow."],
  ["After each day", "A recap of where you stayed, what you did and the best moments, with photos everyone adds."],
];

export function GroupTripsProject() {
  const tryLink = APP_URL ? <a href={APP_URL} target="_blank" rel="noopener noreferrer">Try Group Trips</a> : null;
  return (
    <Dialog>
      <article className="reveal relative flex flex-col gap-6 md:col-span-2 md:items-center md:gap-12 md:flex-row">
        <DialogTrigger asChild>
          <Button variant="ghost" className="group relative h-auto w-full shrink-0 rounded-none bg-transparent px-0 py-4 hover:bg-transparent md:w-1/2" aria-label="Watch Group Trips demo and details">
            <img src={preview.url} alt="Group Trips app showing a shared trip plan" className="aspect-[9/16] w-48 rounded-lg border object-contain shadow-soft sm:w-52" />
            <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground shadow-soft transition-transform motion-safe:group-hover:-translate-y-1"><Play className="size-4" />Watch demo</span>
          </Button>
        </DialogTrigger>
        <div className="flex flex-1 flex-col justify-center gap-5 md:py-6">
          <p className="-mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Web app · Built with Lovable</p>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-3xl">Group Trips</h3>
            <span className="shrink-0 rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">Live demo</span>
          </div>
          <p className="text-lg leading-relaxed">{overview}</p>
          <div className="flex flex-wrap gap-2">{tags.map(tag => <span key={tag} className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{tag}</span>)}</div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <DialogTrigger asChild><Button className="h-auto whitespace-normal py-3"><Play />View details</Button></DialogTrigger>
            {tryLink && <Button asChild variant="link" className="px-0">{tryLink}</Button>}
          </div>
        </div>
      </article>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg p-6 sm:p-8">
        <div className="pr-6">
          <DialogTitle className="text-3xl font-normal tracking-normal">Group Trips</DialogTitle>
          <DialogDescription className="mt-3 max-w-xl text-base leading-relaxed">{overview}</DialogDescription>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex justify-center bg-secondary p-4">
            <video controls playsInline preload="metadata" poster={preview.url} className="aspect-[9/16] w-full max-w-64 rounded-md" aria-label="Group Trips demo">
              <source src={demo.url} type="video/mp4" />
              Your browser does not support video playback. <a href={demo.url}>Download the demo</a>.
            </video>
          </div>
          <div className="space-y-6 py-1">
            {details.map(([heading, text]) => <div key={heading}><h3 className="mb-2 text-xl">{heading}</h3><p className="text-sm leading-relaxed text-muted-foreground">{text}</p></div>)}
            {tryLink && <Button asChild className="h-auto whitespace-normal py-3">{tryLink}</Button>}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
