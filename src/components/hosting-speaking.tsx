import { ArrowUpRight, ImageIcon, Mic } from "lucide-react";
import { Button } from "@/components/ui/button";

// Replace pending media and links only with the owner's supplied photos and URLs.
const speaking = [
  {
    title: "International Women's Day panel",
    text: "With a bank's Group CFO, on female leadership.",
  },
  {
    title: "Social mobility round table",
    text: "With a bank's commercial banking CEO.",
  },
];

function PendingLink({ children }: { children: React.ReactNode }) {
  return (
    <div className="mt-5 flex flex-wrap items-center gap-3">
      <Button variant="outline" disabled>{children}<ArrowUpRight aria-hidden="true" /></Button>
      <span className="text-xs text-muted-foreground">Link to come</span>
    </div>
  );
}

export function HostingSpeaking() {
  return (
    <div className="space-y-8">
      <article className="grid overflow-hidden rounded-lg border bg-card md:grid-cols-2">
        <div className="flex aspect-[4/3] items-center justify-center gap-3 bg-muted text-muted-foreground md:aspect-auto md:min-h-72">
          <ImageIcon className="size-6" aria-hidden="true" />
          <span className="text-sm">Hosting photo to come</span>
        </div>
        <div className="p-6 md:p-8">
          <p className="mb-3 text-sm font-medium text-primary">Hosting</p>
          <h3 className="text-2xl">Mad Money Club, London</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">I'm a host of the London dinner series of Mad Money Club, which brings financial education to women. I host the dinners and nurture the community between them.</p>
          <PendingLink>About Mad Money Club</PendingLink>
        </div>
      </article>

      <div className="grid gap-6 md:grid-cols-2">
        {speaking.map(({ title, text }) => (
          <article key={title} className="flex flex-col rounded-lg border bg-card p-6">
            <Mic className="mb-4 size-5 text-primary" aria-hidden="true" />
            <h3 className="text-xl">{title}</h3>
            <p className="mt-3 text-muted-foreground">{text}</p>
            <p className="mt-4 text-sm font-medium text-primary">Around 800 people watching live.</p>
            <div className="mt-auto"><PendingLink>See post</PendingLink></div>
          </article>
        ))}
      </div>

      <p className="text-lg leading-relaxed">I also speak and facilitate sessions on social mobility, female leadership and financial education.</p>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4" aria-label="Hosting and speaking photos">
        {[1, 2, 3, 4].map((number) => (
          <figure key={number}>
            <div className="flex aspect-[4/3] flex-col items-center justify-center gap-2 rounded-lg bg-muted text-muted-foreground">
              <ImageIcon className="size-5" aria-hidden="true" />
              <span className="text-xs">Photo {number} to come</span>
            </div>
            <figcaption className="mt-2 text-sm text-muted-foreground">Caption to come</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}