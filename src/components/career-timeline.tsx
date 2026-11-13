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

const journey = ["Policy & human rights", "Commercial scale-up", "Strategy consulting", "Corporate strategy", "Customer propositions", "AI builder"];

export function CareerTimeline() {
  return (
    <div>
      <p className="mb-5 max-w-2xl text-muted-foreground">From refugee protection in Bangkok to customer propositions and AI in banking.</p>
      <ol aria-label="Career journey at a glance" className="mb-10 flex flex-wrap items-center gap-x-2 gap-y-3">
        {journey.map((step, i) => (
          <li key={step} className="flex items-center gap-2">
            <span className="rounded-full bg-secondary px-3.5 py-1.5 text-sm font-medium text-secondary-foreground">{step}</span>
            {i < journey.length - 1 && <span className="text-primary" aria-hidden="true">→</span>}
          </li>
        ))}
      </ol>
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
