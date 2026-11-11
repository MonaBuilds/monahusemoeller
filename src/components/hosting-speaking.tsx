import socialMobility from "@/assets/social-mobility-panel.jpg.asset.json";
import podcast from "@/assets/podcast-jacqueline-frost.jpg.asset.json";
import mmc from "@/assets/mad-money-club.jpg.asset.json";
import iwd from "@/assets/iwd-panel.jpg.asset.json";
import { ArrowUpRight, ImageIcon, Podcast } from "lucide-react";

// Replace pending media and links only with the owner's supplied photos and URLs.
const speaking: { title: string; audience: string; text: string; link: string; url?: string; photo?: string; position?: string; podcast: boolean }[] = [
  { title: "Social Mobility Day panel", audience: "Executive panel", text: "A panel with a commercial banking CEO on shifting mindsets. I spoke about believing early in my career that I had to change how I spoke and dressed to succeed, and why organisations need to stop confusing polish with potential.", link: "See post", url: "https://lnkd.in/p/eYyDHvRK", photo: socialMobility.url, position: "object-right", podcast: false },
  { title: "International Women's Day panel", audience: "Executive panel", text: "A panel with a Group CFO on subtle workplace bias, and why balancing ambition and wellbeing means redefining what leadership looks like.", link: "See post", url: "https://lnkd.in/p/eTNqvbxf", photo: iwd.url, podcast: false },
  { title: "Podcast with Jacqueline Frost", audience: "Podcast conversation", text: "A conversation on career change, social mobility, resilience and why growth often means leaving behind the version of yourself that once felt safe.", link: "Listen", url: "https://www.buzzsprout.com/2220741/episodes/19156872-s3-e14-epic-thinking-with-mona-husemoller", photo: podcast.url, podcast: true },
];

function PendingLink({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-5 flex items-center gap-2 text-sm text-muted-foreground">
      <span className="inline-flex items-center gap-1 font-medium text-primary/60">{children}<ArrowUpRight className="size-4" aria-hidden="true" /></span>
      <span className="text-xs">Link to come</span>
    </p>
  );
}

function PendingPhoto({ label, podcast }: { label: string; podcast?: boolean }) {
  const Icon = podcast ? Podcast : ImageIcon;
  return (
    <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 bg-muted text-muted-foreground">
      <Icon className="size-6" aria-hidden="true" />
      {!podcast && <span className="text-xs">{label}</span>}
    </div>
  );
}

export function HostingSpeaking() {
  return (
    <div className="space-y-8">
      <article className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-2">
        <div className="md:min-h-72 md:[&>img]:aspect-auto md:[&>img]:h-full"><img src={mmc.url} alt="Mad Money Club dinner in London" className="aspect-[4/3] w-full object-cover" /></div>
        <div className="p-6 md:p-8">
          <p className="mb-3 text-sm font-medium text-primary">Founding host</p>
          <h3 className="text-2xl">Mad Money Club, London</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">I launched and host the London dinner series of Mad Money Club, where women talk openly about money and build the confidence to make their own financial decisions. Recent dinners include "Becoming a Woman Who Invests" and "The Long Game: Planning Wealth Beyond Work".</p>
          <PendingLink>See event</PendingLink>
        </div>
      </article>

      <div className="grid gap-6 md:grid-cols-3">
        {speaking.map(({ title, audience, text, link, url, photo, position, podcast }) => (
          <article key={title} className="flex flex-col overflow-hidden rounded-lg border bg-card">
            {photo ? <img src={photo} alt={`${title} photo`} className={`aspect-[4/3] w-full object-cover ${position ?? ""}`} /> : <PendingPhoto label="Photo to come" podcast={podcast} />}
            <div className="flex flex-1 flex-col p-6">
              <h3 className="text-xl">{title}</h3>
              <p className="mt-2 text-sm font-medium text-primary">{audience}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{text}</p>
              <div className="mt-auto">{url ? <a href={url} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-1 text-sm font-medium text-primary underline-offset-4 hover:underline">{link}<ArrowUpRight className="size-4" aria-hidden="true" /></a> : <PendingLink>{link}</PendingLink>}</div>
            </div>
          </article>
        ))}
      </div>

      <p className="text-lg leading-relaxed">I also speak and facilitate sessions on social mobility, female leadership and financial education.</p>
    </div>
  );
}
