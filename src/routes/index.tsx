import { createFileRoute } from "@tanstack/react-router";
import { DaymarkProject } from "@/components/daymark-project";
import { AiCfoProject } from "@/components/ai-cfo-project";
import { SoWhatProject } from "@/components/so-what-project";
import { GroupTripsProject } from "@/components/group-trips-project";
import { CorgiHomeProject } from "@/components/corgi-home-project";
import { CareerTimeline } from "@/components/career-timeline";
import { HostingSpeaking } from "@/components/hosting-speaking";
import { WhatIBring } from "@/components/what-i-bring";
import { useEffect } from "react";
import { Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import portrait from "@/assets/mona-portrait.png.asset.json";

const LINKEDIN = "https://www.linkedin.com/in/monahusemoller";
const GITHUB = "https://github.com/MonaBuilds";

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

const nav = [["bring", "What I bring"], ["builds", "Work"], ["hosting", "Hosting"], ["about", "About"], ["career", "Career"], ["learning", "Learning"], ["contact", "Contact"]];

const learning: [string, string[]][] = [
  ["Courses and programmes", ["Oxford AI Programme (University of Oxford)", "Lovable SheBuilds (AI build programme)", "Climate change transformation (University of Edinburgh)", "Human-centred design (LUMA Institute)"]],
  ["Hackathons", ["🥈 2nd place · AI After 5 × Corgi Cafe", "Lovable hackathon"]],
];
const credentials: [string, string[]][] = [
  ["Studied at", ["London School of Economics (LSE)", "Freie Universität Berlin", "HEC Paris", "University of Helsinki"]],
  ["Scholarships", ["Friedrich-Ebert-Stiftung", "German Academic Exchange Service (DAAD)", "Carlo-Schmid-Programme"]],
];
const chips: [string, string[]][] = [
  ["Languages", ["German (native)", "English (fluent)", "French (advanced)", "Italian (working)", "Spanish (working)"]],
  ["Community", ["AI After 5", "Women Defining AI", "Co-chair, social mobility network", "Leadership team, gender network"]],
];

const about: [string, string][] = [
  ["Customer proposition leader", "I work in financial services, shaping customer propositions and the digital journeys around them: what customers get, why they choose it and how it feels to use. I have led this for small business owners and now for people building wealth, working with product, design, technology and risk teams to take ideas from business case to launch. I lead a cross-functional team and work with executive leadership to set priorities and secure investment."],
  ["Builder with AI", "I pick a pain point I run into myself, write the spec and build a working version. I've built a life operating system, a personal CFO dashboard, a news briefing that explains why each story matters to you and a group trip planner. It suits my curiosity and my habit of fixing what annoys me."],
  ["Citizen of the world and adventurer", "I started in research and policy at the UN Refugee Agency and the Friedrich-Ebert-Stiftung, then moved through a start-up, retail and management consulting across Europe, Africa and Asia before landing in financial services. Outside work I keep exploring: I hike, cycle and ride horses through new countries."],
  ["Community builder", "I host a London dinner series bringing financial education to women and nurture the community around it. I also co-chair a social mobility network and sit on the leadership team of a gender network, so that women and people from less advantaged backgrounds get the same opportunities."],
];

type Item = [string, string?];
const reading: [string, Item[]][] = [
  ["Books", [["Empire of AI"], ["The Coming Wave"], ["The Singularity Is Nearer"], ["Homo Deus"], ["21 Lessons for the 21st Century"]]],
  ["Podcasts", [["Lenny's Podcast", "https://www.lennyspodcast.com"], ["Hard Fork", "https://www.nytimes.com/column/hard-fork"], ["Big Technology Podcast", "https://www.bigtechnology.com"]]],
  ["Newsletters & blogs", [["Lenny's Newsletter", "https://www.lennysnewsletter.com"], ["Linas's Newsletter", "https://linas.substack.com"], ["The Rundown AI & Tech", "https://www.therundown.ai"], ["TLDR & TLDR AI", "https://tldr.tech"]]],
  ["YouTube", [["How I AI", "https://www.youtube.com/@howiaipodcast/videos"], ["Tina Huang", "https://www.youtube.com/@TinaHuang1"], ["Jeff Su", "https://www.youtube.com/@JeffSu"], ["Silicon Valley Girl", "https://www.youtube.com/@SiliconValleyGirl"], ["The Tiger Sisters", "https://www.youtube.com/@tigersisterspodcast"]]],
];

const btn = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const primary = `${btn} bg-primary text-primary-foreground hover:shadow-soft`;
const secondary = `${btn} border border-primary/40 text-primary hover:bg-secondary`;

function Section({ id, kicker, title, children, className = "" }: { id: string; kicker: string; title: React.ReactNode; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-28 border-t ${className}`}>
      <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
        <p className="reveal mb-4 text-xs uppercase tracking-[0.25em] text-muted-foreground">{kicker}</p>
        <h2 className="reveal mb-14 max-w-3xl text-4xl leading-tight md:text-5xl">{title}</h2>
        {children}
      </div>
    </section>
  );
}

const Em = ({ children }: { children: React.ReactNode }) => <em className="font-serif italic text-primary">{children}</em>;

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) return els.forEach((e) => e.classList.add("is-visible"));
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
    const mo = new MutationObserver(() => document.querySelectorAll(".reveal:not(.is-visible)").forEach((e) => io.observe(e)));
    mo.observe(document.body, { childList: true, subtree: true });
    return () => { io.disconnect(); mo.disconnect(); };
  }, []);
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-background/85 backdrop-blur">
        <nav aria-label="Main navigation" className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-4 text-sm md:flex-row md:items-center md:justify-between md:gap-8">
          <a href="#top" className="shrink-0 font-serif text-lg">Mona Husemöller</a>
          <div className="flex gap-6 overflow-x-auto whitespace-nowrap text-muted-foreground">
            {nav.map(([s, label]) => <a key={s} href={`#${s}`} className="hover:text-primary">{label}</a>)}
          </div>
        </nav>
      </header>
      <main id="top">
        <section className="mx-auto flex max-w-5xl flex-col gap-12 px-6 pb-24 pt-16 md:flex-row md:items-end md:justify-between md:pt-28">
          <div className="reveal min-w-0 flex-1">
            <p className="mb-8 text-xs uppercase leading-relaxed tracking-[0.25em] text-muted-foreground">Customer proposition and growth · Financial services</p>
            <h1 className="text-6xl leading-[0.95] sm:text-7xl md:text-6xl lg:text-8xl">Mona<br />Husemöller</h1>
            <p className="mt-8 max-w-xl font-serif text-2xl leading-snug md:text-3xl">I lead teams that turn growth goals into customer-led propositions in financial services, and I build my own products <Em>with AI.</Em></p>
            <div className="mt-10"><a href={LINKEDIN} className={primary}>Connect on LinkedIn</a></div>
          </div>
          <img src={portrait.url} alt="Portrait of Mona Husemöller" fetchPriority="high" className="reveal aspect-[3/4] w-56 shrink-0 rounded-lg object-cover shadow-soft sm:w-64 lg:w-80" />
        </section>

        <Section id="bring" kicker="What I bring" title={<>Commercial leadership, <Em>proven at scale</Em></>}>
          <WhatIBring />
        </Section>

        <Section id="builds" kicker="What I’ve built with AI" title={<>Projects from idea to <Em>working product</Em></>}>
          <div className="grid gap-20 md:gap-28">
            <SoWhatProject />
            <AiCfoProject />
            <GroupTripsProject />
          </div>
          <div className="mt-20 border-t pt-10">
            <h3 className="reveal mb-6 text-2xl">More builds</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <DaymarkProject />
              <CorgiHomeProject />
            </div>
          </div>
        </Section>

        <Section id="hosting" kicker="Hosting & speaking" title={<>Rooms I <Em>bring together</Em></>}>
          <p className="reveal -mt-8 mb-12 text-lg leading-relaxed">I'm regularly asked to speak alongside senior executives on leadership, social mobility and financial education.</p>
          <HostingSpeaking />
        </Section>

        <Section id="about" kicker="Background" title={<>A little <Em>more about me</Em></>}>
          <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
            {about.map(([h, t]) => (
              <article key={h} className="reveal">
                <h3 className="mb-4 text-2xl text-primary">{h}</h3>
                <p className="leading-relaxed">{t}</p>
              </article>
            ))}
          </div>
        </Section>

        <Section id="career" kicker="My squiggly career" title={<>From international relations <Em>to customer strategy</Em></>}>
          <CareerTimeline />
        </Section>

        <Section id="learning" kicker="Craft & inquiry" title={<>Always <Em>learning</Em></>}>
          <p className="reveal -mt-8 mb-14 text-lg text-muted-foreground">By studying, building, reading and listening.</p>
          <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
            {learning.map(([h, items]) => (
              <div key={h} className="reveal border-t pt-8">
                <h3 className="mb-6 text-3xl text-primary">{h}</h3>
                <ul className="space-y-4 text-lg leading-snug">{items.map((x) => {
                  const win = x.startsWith("🥈");
                  const [label, rest] = win ? x.replace("🥈 ", "").split(" · ") : [null, x];
                  return (
                    <li key={x} className="border-b pb-4 last:border-b-0">
                      {win && <span className="mb-1 block font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">{label}</span>}
                      <span className={win ? "font-medium" : ""}>{rest}</span>
                    </li>
                  );
                })}</ul>
              </div>
            ))}
          </div>
          <div className="reveal mt-20">
            <h3 className="mb-6 text-2xl">On my reading and listening list</h3>
            <dl className="divide-y border-y">
              {reading.map(([h, items]) => (
                <div key={h} className="grid gap-2 py-5 md:grid-cols-[10rem_1fr]">
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-primary">{h}</dt>
                  <dd className="text-sm leading-relaxed">{items.map(([x, url], j) => (
                    <span key={x}>{j > 0 && <span className="mx-2 text-muted-foreground">·</span>}{url ? <a href={url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-primary hover:underline">{x}</a> : x}</span>
                  ))}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal mt-16 grid gap-10 md:grid-cols-2">
            {chips.map(([h, items]) => (
              <div key={h}>
                <h3 className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-primary">{h}</h3>
                <ul className="flex flex-wrap gap-2">{items.map((x) => <li key={x} className="rounded-full bg-secondary px-3 py-1 text-sm text-secondary-foreground">{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="credentials" kicker="Education" title={<>Where I <Em>studied</Em></>}>
          <div className="grid gap-x-8 gap-y-12 md:grid-cols-2">
            {credentials.map(([h, items]) => (
              <div key={h} className="reveal border-t pt-6">
                <h3 className="mb-4 font-sans text-xs font-medium uppercase tracking-[0.2em] text-primary">{h}</h3>
                <ul className="space-y-3 text-sm leading-snug">{items.map((x) => <li key={x}>{x}</li>)}</ul>
              </div>
            ))}
          </div>
        </Section>

        <section id="contact" className="scroll-mt-28 bg-foreground text-background">
          <div className="reveal mx-auto max-w-5xl px-6 py-24 text-center md:py-32">
            <h2 className="text-5xl md:text-7xl">Let's <em className="italic text-secondary">talk.</em></h2>
            <p className="mx-auto mt-6 max-w-xl text-lg opacity-80">Based in London, UK. Reach me on LinkedIn, by email, or explore my code on GitHub.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4"><a href={LINKEDIN} className={`${btn} bg-background text-foreground hover:shadow-soft`}>Connect on LinkedIn</a><a href="mailto:husemollermona@gmail.com" className={`${btn} border border-background/40 text-background hover:bg-background/10`}>Email me</a><Button asChild variant="ghost" className={`${btn} h-auto border border-background/40 text-background hover:bg-background/10 hover:text-background`}><a href={GITHUB} target="_blank" rel="noopener noreferrer"><Github aria-hidden="true" />GitHub</a></Button></div>
          </div>
        </section>
      </main>
      <footer className="bg-foreground py-8 text-center text-xs text-background/60">© {new Date().getFullYear()} Mona Husemöller</footer>
    </div>
  );
}
