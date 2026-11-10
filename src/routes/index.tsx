import { createFileRoute } from "@tanstack/react-router";
import { DaymarkProject } from "@/components/daymark-project";

const LINKEDIN = "#"; // Sample: replace with LinkedIn URL
const CV = "#"; // Sample: replace with CV PDF

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mona Husemöller — Financial services & AI builder" },
      { name: "description", content: "Customer propositions in financial services, a focus on women's financial confidence, and products built with AI." },
      { property: "og:title", content: "Mona Husemöller — Financial services & AI builder" },
      { property: "og:description", content: "Customer propositions in financial services and products built with AI." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Build = { title: string; status: "Live" | "In progress"; blurb: string; problem: string; built: string; learned: string; tags: string[]; link?: string; note?: string };
const S = (t: string) => `Sample: ${t}`;
const builds: Build[] = [
  { title: "AI CFO", status: "In progress", blurb: "A personal finance dashboard built with Claude Code.", note: "All data shown is dummy data.", problem: S("one sentence on the problem."), built: "A personal finance dashboard built with Claude Code.", learned: S("one sentence on what you learned."), tags: ["Personal finance", "Data visualisation", "Claude Code"], link: "https://claude.ai/artifact/VZ5LLxm6A5xPwVEewaVoaL" },
  { title: "MoveMe", status: "In progress", blurb: "A planner that turns the admin of moving abroad into a timed checklist.", problem: "Relocating means a long, ordered list of tasks scattered across spreadsheets, notes and forums.", built: "A planner that turns moving-abroad admin into a timed checklist.", learned: S("one sentence on what you learned."), tags: ["Journey mapping", "Planning tools", "AI-assisted build"] },
];

type Item = [string, string?];
const sharp: [string, Item[]][] = [
  ["Courses & learning", [["Oxford Artificial Intelligence Programme", "https://www.sbs.ox.ac.uk/programmes/executive-education/online-programmes/oxford-artificial-intelligence-programme"], ["Lovable SheBuilds (current)"]]],
  ["Hackathons & events", [["Sample: hackathon or talk name and year"]]],
  ["Books", [["Empire of AI"], ["The Coming Wave"], ["The Singularity Is Nearer"], ["Homo Deus"], ["21 Lessons for the 21st Century"]]],
  ["Podcasts", [["Lenny's Podcast", "https://www.lennyspodcast.com"], ["Hard Fork", "https://www.nytimes.com/column/hard-fork"], ["Big Technology Podcast", "https://www.bigtechnology.com"], ["How I AI", "https://www.youtube.com/@howiaipodcast"]]],
  ["Newsletters & blogs", [["Lenny's Newsletter", "https://www.lennysnewsletter.com"], ["Linas's Newsletter", "https://linas.substack.com"], ["The Rundown AI & Tech", "https://www.therundown.ai"], ["TLDR & TLDR AI", "https://tldr.tech"]]],
  ["YouTube", [["Tina Huang", "https://www.youtube.com/@TinaHuang1"], ["Jeff Su", "https://www.youtube.com/@JeffSu"], ["Silicon Valley Girl", "https://www.youtube.com/@SiliconValleyGirl"], ["The Tiger Sisters"]]],
];

const btn = "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";
const primary = `${btn} bg-primary text-primary-foreground hover:shadow-soft`;
const secondary = `${btn} border border-primary/40 text-primary hover:bg-secondary`;

function Badge({ s }: { s: string }) {
  const live = s === "Live";
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${live ? "bg-live text-live-foreground" : "bg-secondary text-secondary-foreground"}`}>{s}</span>;
}

function Card({ b, featured }: { b: Build; featured?: boolean }) {
  return (
    <article className={`flex flex-col overflow-hidden rounded-2xl border bg-card transition-shadow hover:shadow-soft ${featured ? "md:col-span-2 md:flex-row" : ""}`}>
      <div className={`img-placeholder flex items-center justify-center text-xs text-muted-foreground ${featured ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/9]"}`}>Image placeholder</div>
      <div className={`flex flex-1 flex-col gap-4 p-6 ${featured ? "md:p-10" : ""}`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className={featured ? "text-3xl" : "text-2xl"}>{b.title}</h3>
          <Badge s={b.status} />
        </div>
        <p className="text-muted-foreground">{b.blurb}{b.note && <span className="block text-xs italic">{b.note}</span>}</p>
        <dl className="space-y-3 text-sm">
          {([["Problem", b.problem], ["What I built", b.built], ["What I learned", b.learned]] as const).map(([k, v]) => (
            <div key={k}><dt className="font-medium text-primary">{k}</dt><dd className={v.startsWith("Sample") ? "italic text-muted-foreground" : ""}>{v}</dd></div>
          ))}
        </dl>
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          {b.tags.map((t) => <span key={t} className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{t}</span>)}
        </div>
        {b.link && <a href={b.link} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary underline-offset-4 hover:underline">Open {b.title} ↗</a>}
      </div>
    </article>
  );
}

function Section({ id, title, children, className = "" }: { id: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`mx-auto max-w-5xl px-6 py-16 md:py-24 ${className}`}>
      <h2 className="mb-10 text-3xl md:text-4xl">{title}</h2>
      {children}
    </section>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-10 border-b bg-background/85 backdrop-blur">
        <nav className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4 text-sm">
          <a href="#top" className="font-serif text-lg">Mona Husemöller</a>
          <div className="hidden gap-6 text-muted-foreground sm:flex">
            {["builds", "about", "sharp", "credentials", "contact"].map((s) => <a key={s} href={`#${s}`} className="capitalize hover:text-primary">{s === "sharp" ? "Staying sharp" : s}</a>)}
          </div>
        </nav>
      </header>
      <main id="top">
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-20 md:pt-32">
          <p className="mb-6 text-sm uppercase tracking-[0.2em] text-primary">London, UK</p>
          <h1 className="text-5xl leading-tight md:text-7xl">Mona Husemöller</h1>
          <p className="mt-4 max-w-2xl text-xl text-muted-foreground md:text-2xl">Customer proposition and growth lead in financial services, building with AI.</p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed">I turn real customer needs into financial products and journeys that help people build wealth, with a particular focus on women's financial confidence. Lately I also build working products with AI and share the process in public.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href={LINKEDIN} className={primary}>Connect on LinkedIn</a>
            <a href={CV} className={secondary}>Download CV</a>
          </div>
        </section>

        <Section id="builds" title="Builds">
          <div className="grid gap-6 md:grid-cols-2">
            <DaymarkProject />
            {builds.map((b) => <Card key={b.title} b={b} />)}
          </div>
        </Section>

        <div className="border-y bg-muted">
          <div className="mx-auto flex max-w-5xl flex-col gap-3 px-6 py-6 text-sm sm:flex-row sm:items-center sm:gap-8">
            <span className="font-serif text-lg">In the workshop</span>
            <span>News briefing generator <span className="ml-1 text-xs text-primary">In progress</span></span>
            <span>Group holiday planner <span className="ml-1 text-xs text-muted-foreground">Next up</span></span>
          </div>
        </div>

        <Section id="about" title="About">
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed">
            <p>I work in financial services, shaping customer propositions and the digital journeys around them: what customers get, what it costs and how it feels to use. I have led this for small business owners and now for people building wealth, working with product, design, technology and risk teams to take ideas from business case to launch.</p>
            <p>I also build with AI. I pick a pain point I run into myself, write the spec and build a working version. I've built a life operating system, and I'm building a moving planner and a personal CFO dashboard, with a group holiday planner next. It suits my curiosity and my habit of fixing what annoys me.</p>
            <p>I started in research and policy at an international organisation and a political foundation, then moved through a start-up, retail and management consulting across Europe, Africa and Asia. That range is why I start with the customer's context before the product.</p>
            <p>I also help run financial education dinners for women, co-chair a social mobility network and sit on the leadership team of a gender network, so that women and people from less advantaged backgrounds get the same opportunities. Outside work I hike, cycle and ride horses through new countries.</p>
          </div>
        </Section>

        <Section id="sharp" title="Staying sharp" className="pt-0 md:pt-0">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sharp.map(([h, items]) => (
              <div key={h} className="rounded-2xl border bg-card p-6">
                <h3 className="mb-3 text-lg text-primary">{h}</h3>
                <ul className="space-y-2 text-sm">{items.map(([x, url]) => (
                  <li key={x} className={x.startsWith("Sample") ? "italic text-muted-foreground" : ""}>
                    {url ? <a href={url} target="_blank" rel="noopener noreferrer" className="underline-offset-4 hover:text-primary hover:underline">{x} ↗</a> : x}
                  </li>
                ))}</ul>
              </div>
            ))}
          </div>
        </Section>

        <Section id="credentials" title="Credentials & community" className="pt-0 md:pt-0">
          <div className="grid gap-8 text-sm sm:grid-cols-3">
            {[
              ["Learning", ["University of Edinburgh executive programme, climate change transformation", "LUMA certificate, human-centred design", "Studied at LSE, Freie Universität Berlin, HEC Paris and the University of Helsinki"]],
              ["Languages", ["German (native)", "English", "French", "Working Italian and Spanish"]],
              ["Community", ["Co-chair, social mobility committee", "Leadership team, gender network", "Co-host, financial education dinners for women"]],
            ].map(([h, items]) => (
              <div key={h as string}>
                <h3 className="mb-3 text-lg text-primary">{h as string}</h3>
                <ul className="space-y-2 text-muted-foreground">{(items as string[]).map((x) => <li key={x}>{x}</li>)}</ul>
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
