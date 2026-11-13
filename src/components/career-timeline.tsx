const items: [string, string, string][] = [
  ["Digital Product and Customer Experience, Affluent Banking", "2026 to now", "I lead the team designing the mobile experience for affluent customers across product, design and technology, and the workstream bringing generative AI into customer journeys and relationship manager tools."],
  ["Proposition and Engagement, Affluent Banking", "2024–2026", "I redesigned the offer for affluent customers, from tiers and pricing to rewards and benefits, took the business case through board approval and launched a financial education programme to close the advice gap."],
  ["Proposition and Acquisition, Business Banking", "2021–2024", "I led a team of 14 rebuilding the offer for start-ups and small businesses, including a lending product, and opened partner-led acquisition channels with accounting platforms and company formation agents, taking one from a first manual test to full API integration."],
  ["Strategy, Commercial Banking", "2018–2021", "I advised divisional leadership as an internal strategist, running the annual strategy cycle and writing investment cases and board papers."],
  ["Group Strategy and Corporate Finance, Tesco", "2017–2018", "I prepared board and C-suite analysis across the UK, Europe and Asia, including for the £8.2bn sale of Tesco’s Asia business."],
  ["Management Consulting, Elixirr", "2014–2017", "I developed growth and partnership strategies for banks in the UK, Germany and South Africa, and designed the operating model for a pan-African bank."],
  ["Commercial Operations, AlphaSights", "2012–2014", "I joined as one of the first commercial hires, at around 30 people, and led accounts across Germany, Austria and Switzerland as the company grew past 500."],
  ["Refugee Protection, UNHCR, the UN Refugee Agency", "2011", "I worked in refugee protection at UNHCR’s Asia-Pacific regional headquarters in Bangkok, training UN partners, protection staff and governments in the region in refugee and human rights law."],
  ["Policy Research, Friedrich-Ebert-Stiftung", "2008–2010", "Policy work for the foundation in Berlin, Johannesburg and London."],
];

const journey = ["Policy & human rights", "Commercial scale\u2011up", "Strategy consulting", "Corporate strategy", "Customer propositions", "AI builder"];

export function CareerTimeline() {
  return (
    <div>
      <p className="mb-5 max-w-2xl text-muted-foreground">From refugee protection in Bangkok to customer propositions and AI in banking.</p>
      <div className="mb-12">
        {/* Desktop: horizontal wave */}
        <div className="relative hidden h-44 md:block">
          <svg className="absolute inset-0 h-full w-full text-primary" viewBox="0 0 600 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 50 C25 50 25 30 50 30 C100 30 100 70 150 70 C200 70 200 30 250 30 C300 30 300 70 350 70 C400 70 400 30 450 30 C500 30 500 70 550 70 C575 70 575 50 600 50" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.6" />
          </svg>
          <ol aria-label="Career journey at a glance" className="relative grid h-full grid-cols-6">
            {journey.map((step, i) => {
              const up = i % 2 === 0;
              const last = i === journey.length - 1;
              return (
                <li key={step} className="relative">
                  <span className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-primary ${last ? "size-4 bg-primary ring-4 ring-primary/20" : "size-3 bg-background"}`} style={{ top: up ? "30%" : "70%" }} aria-hidden="true" />
                  <span className={`absolute left-1/2 w-32 -translate-x-1/2 text-center text-sm font-medium leading-snug ${last ? "text-primary" : "text-foreground"}`} style={up ? { bottom: "calc(70% + 0.75rem)" } : { top: "calc(70% + 0.75rem)" }}>{step}</span>
                </li>
              );
            })}
          </ol>
        </div>
        {/* Mobile: vertical wave */}
        <div className="relative md:hidden">
          <svg className="absolute left-0 top-0 h-full w-10 text-primary" viewBox="0 0 40 600" preserveAspectRatio="none" aria-hidden="true">
            <path d="M12 0 C12 25 12 50 12 50 C12 100 28 100 28 150 C28 200 12 200 12 250 C12 300 28 300 28 350 C28 400 12 400 12 450 C12 500 28 500 28 550 C28 575 28 600 28 600" fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" opacity="0.6" />
          </svg>
          <ol aria-label="Career journey at a glance" className="relative">
            {journey.map((step, i) => {
              const last = i === journey.length - 1;
              return (
                <li key={step} className="relative flex h-14 items-center pl-14">
                  <span className={`absolute -translate-x-1/2 rounded-full border-2 border-primary ${last ? "size-4 bg-primary ring-4 ring-primary/20" : "size-3 bg-background"}`} style={{ left: i % 2 === 0 ? "12px" : "28px" }} aria-hidden="true" />
                  <span className={`text-sm font-medium ${last ? "text-primary" : "text-foreground"}`}>{step}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    <ol className="space-y-8 border-l border-primary/30 pl-6">
      {items.map(([role, dates, text]) => (
        <li key={role} className="relative">
          <span className="absolute -left-[1.85rem] top-1.5 size-2.5 rounded-full bg-primary" aria-hidden="true" />
          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
            <p className="font-semibold">{role}</p>
            <p className="shrink-0 text-sm text-muted-foreground">{dates}</p>
          </div>
          <p className="mt-2 max-w-3xl leading-relaxed text-muted-foreground">{text}</p>
        </li>
      ))}
    </ol>
    </div>
  );
}
