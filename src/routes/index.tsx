import { createFileRoute } from "@tanstack/react-router";
import { DaymarkProject } from "@/components/daymark-project";
import { AiCfoProject } from "@/components/ai-cfo-project";
import { SoWhatProject } from "@/components/so-what-project";
import { CareerTimeline } from "@/components/career-timeline";
import { HostingSpeaking } from "@/components/hosting-speaking";
import { GraduationCap, Trophy, BookOpen, Mic, Mail, Youtube, Briefcase, Sparkles, Globe, Users, ImageIcon } from "lucide-react";
import portrait from "@/assets/mona-portrait.png.asset.json";

const LINKEDIN = "https://www.linkedin.com/in/monahusemoller";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mona Husemöller | Financial services and AI builder" },
      { name: "description", content: "Customer propositions in financial services, a focus on women's financial confidence, and products built with AI." },
      { property: "og:title", content: "Mona Husemöller | Financial services and AI builder" },
      { property: "og:description", content: "Customer propositions in financial services and products built with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [["builds", "What I've built"], ["hosting", "Hosting & speaking"], ["about", "About"], ["career", "Career"], ["sharp", "Staying sharp"], ["credentials", "Credentials"], ["contact", "Contact"]];
const brands = ["NatWest", "Tesco", "Barclays", "Investec", "Elixirr", "AlphaSights", "United Nations"];
const credentials: [string, string[]][] = [
  ["Education", ["LSE", "HEC Paris", "Freie Universität Berlin", "University of Helsinki"]],
  ["Scholarships", ["Friedrich-Ebert-Stiftung", "DAAD", "Carlo-Schmid-Programme"]],
  ["Certificates", ["University of Edinburgh · Climate change transformation", "LUMA · Human-centred design"]],
  ["Languages", ["German (native)", "English", "French", "Italian (working)", "Spanish (working)"]],
  ["Community", ["Co-chair, social mobility network", "Leadership team, gender network", "AI After 5", "Women Defining AI"]],
];

const about: [string, string][] = [
  ["Customer proposition leader", "I work in financial services, shaping customer propositions and the digital journeys around them: what customers get, why they choose it and how it feels to use. I have led this for small business owners and now for people building wealth, working with product, design, technology and risk teams to take ideas from business case to launch."],
  ["Builder with AI", "I pick a pain point I run into myself, write the spec and build a working version. I've built a life operating system, and I'm building a personal CFO dashboard and a news briefing that explains why each story matters to you, with a group holiday planner next. It suits my curiosity and my habit of fixing what annoys me."],
  ["Citizen of the world and adventurer", "I started in research and policy at the UN Refugee Agency and the Friedrich-Ebert-Stiftung, then moved through a start-up, retail and management consulting across Europe, Africa and Asia before landing in financial services. Outside work I keep exploring: I hike, cycle and ride horses through new countries."],
  ["Community builder", "I host a London dinner series bringing financial education to women and nurture the community around it. I also co-chair a social mobility network and sit on the leadership team of a gender network, so that women and people from less advantaged backgrounds get the same opportunities."],
];

type Item = [string, string?];
const sharp: [string, Item[]][] = [
  ["Courses & learning", [["Oxford Artificial Intelligence Programme", "https://www.sbs.ox.ac.uk/programmes/executive-education/online-programmes/oxford-artificial-intelligence-programme"]]],
  ["Hackathons & events", [["🥈 2nd place · AI After 5 × Corgi Cafe hackathon"], ["Lovable SheBuilds"], ["Lovable hackathon"]]],
  ["Books", [["Empire of AI"], ["The Coming Wave"], ["The Singularity Is Nearer"], ["Homo Deus"], ["21 Lessons for the 21st Century"]]],
  ["Podcasts", [["Lenny's Podcast", "https://www.lennyspodcast.com"], ["Hard Fork", "https://www.nytimes.com/column/hard-fork"], ["Big Technology Podcast", "https://www.bigtechnology.com"]]],
  ["Newsletters & blogs", [["Lenny's Newsletter", "https://www.lennysnewsletter.com"], ["Linas's Newsletter", "https://linas.substack.com"], ["The Rundown AI & Tech", "https://www.therundown.ai"], ["TLDR & TLDR AI", "https://tldr.tech"]]],
  ["YouTube", [["How I AI", "https://www.youtube.com/@howiaipodcast/videos"], ["Tina Huang", "https://www.youtube.com/@TinaHuang1"], ["Jeff Su", "https://www.youtube.com/@JeffSu"], ["Silicon Valley Girl", "https://www.youtube.com/@SiliconValleyGirl"], ["The Tiger Sisters", "https://www.youtube.com/@tigersisterspodcast"]]],
];

const sharpIcons: Record<string, typeof Trophy> = { "Courses & learning": GraduationCap, "Hackathons & events": Trophy, Books: BookOpen, Podcasts: Mic, "Newsletters & blogs": Mail, YouTube: Youtube };
const aboutIcons = [Briefcase, Sparkles, Globe, Users];
const aboutPhoto = [true, true, true, false];

const btn = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const primary = `${btn} bg-primary text-primary-foreground hover:shadow-soft`;
const secondary = `${btn} border border-primary/40 text-primary hover:bg-secondary`;

function Section({ id, title, children, className = "" }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-5xl scroll-mt-28 px-6 py-16 md:py-24 ${className}`}>
      <h2 className="mb-10 text-3xl md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-background/85 backdrop-blur">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 text-sm lg:flex-row lg:items-center lg:justify-between">
          <a href="#top" className="shrink-0 font-serif text-lg">Mona Husemöller</a>
          <div className="flex gap-5 overflow-x-auto whitespace-nowrap text-muted-foreground">
            {nav.map(([s, label]) => <a key={s} href={`#${s}`} className="hover:text-primary">{label}</a>)}
          </div>
        </nav>
      </header>
      <main id="top">
        <section className="mx-auto flex max-w-5xl flex-col-reverse gap-10 px-6 pb-16 pt-20 md:flex-row md:items-center md:justify-between md:pt-32">
          <div>
          <p className="mb-6 text-sm uppercase tracking-[0.2em] text-primary">London, UK</p>
          <h1 className="text-5xl leading-tight md:text-7xl">Mona Husemöller</h1>
          <p className="mt-4 max-w-2xl text-xl text-muted-foreground md:text-2xl">Customer-led products and growth. Curious learner. Builder with AI.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={LINKEDIN} className={primary}>Connect on LinkedIn</a>
          </div>
          </div>
          <img src={portrait.url} alt="Portrait of Mona Husemöller" className="aspect-[3/4] w-40 shrink-0 rounded-lg border object-cover shadow-soft md:w-64" />
        </section>

        <div className="border-y bg-card">
          <div className="mx-auto max-w-5xl px-6 py-8">
            <p className="mb-5 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">Worked with and for</p>
            <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
              {brands.map((b) => <li key={b} className="font-serif text-xl text-muted-foreground md:text-2xl">{b}</li>)}
            </ul>
          </div>
        </div>

        <Section id="builds" title="What I've built">
          <div className="grid gap-6 md:grid-cols-2">
            <DaymarkProject />
            <AiCfoProject />
            <SoWhatProject />
          </div>
        </Section>

        <div className="border-y bg-muted">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 text-sm sm:flex-row sm:items-center sm:gap-8">
            <span className="font-serif text-lg">In the workshop</span>
            <span>Group holiday planner <span className="ml-1 text-xs text-muted-foreground">Next up</span></span>
          </div>
        </div>

        <Section id="hosting" title="Hosting & speaking">
          <HostingSpeaking />
        </Section>

        <Section id="about" title="About">
          <div className="grid gap-5 md:grid-cols-2">
            {about.map(([h, t], i) => {
              const I = aboutIcons[i] ?? Users;
              return (
                <article key={h} className="flex flex-col overflow-hidden rounded-2xl border bg-card">
                  {aboutPhoto[i] && (
                    <div className="flex aspect-[16/9] flex-col items-center justify-center gap-2 bg-secondary text-sm text-muted-foreground">
                      <ImageIcon className="h-6 w-6" aria-hidden />
                      Photo to come
                    </div>
                  )}
                  <div className="p-6 md:p-7">
                    <h3 className="mb-3 flex items-center gap-2 text-xl text-primary"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-secondary"><I className="h-4 w-4" aria-hidden /></span>{h}</h3>
                    <p className="leading-relaxed">{t}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <Section id="career" title="My squiggly career" className="pt-0 md:pt-0">
          <CareerTimeline />
        </Section>

        <Section id="sharp" title="Staying sharp" className="pt-0 md:pt-0">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sharp.map(([h, items]) => (
              <div key={h} className="rounded-2xl border bg-card p-6">
                <h3 className="mb-3 flex items-center gap-2 text-lg text-primary">{(() => { const I = sharpIcons[h]; return I ? <span className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary"><I className="h-4 w-4" aria-hidden /></span> : null; })()}{h}</h3>
                <ul className="space-y-2 text-sm">{items.map(([x, url]) => (
                  <li key={x}>
                    {x.startsWith("🥈") ? <span className="inline-flex rounded-full bg-accent px-3 py-1 font-medium text-accent-foreground">{x}</span> : url ? <a href={url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-primary hover:underline">{x} ↗</a> : x}
                  </li>
                ))}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="credentials" title="Credentials & community" className="pt-0 md:pt-0">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {credentials.map(([h, items]) => (
              <div key={h} className="rounded-2xl border bg-card p-6">
                <h3 className="mb-4 text-lg text-primary">{h}</h3>
                <ul className="flex flex-wrap gap-2">{items.map((x) => <li key={x} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="contact" title="Let's talk" className="text-center">
          <p className="mx-auto max-w-xl text-lg text-muted-foreground">Based in London, UK. The best way to reach me is on LinkedIn.</p>
          <div className="mt-8"><a href={LINKEDIN} className={primary}>Connect on LinkedIn</a></div>
        </Section>
      </main>
      <footer className="border-t py-8 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} Mona Husemöller</footer>
    </div>
  );
}
