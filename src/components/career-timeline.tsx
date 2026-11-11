const groups: [string, [string, string, string][]][] = [
  ["Career in Financial Services", [
    ["Digital Product and Customer Experience, Affluent Banking", "2026 to now", "I lead the team designing the mobile experience for affluent customers, across product, design and technology, and the workstream bringing generative AI into customer journeys and relationship manager tools."],
    ["Proposition and Engagement, Affluent Banking", "2024–2026", "I defined the value proposition, covering tiers, pricing, rewards and benefits, took the business case through board approval, and launched a financial education programme to close the advice gap."],
    ["Proposition and Acquisition, Business Banking", "2021–2024", "I rebuilt the proposition for start-ups and small businesses, including a lending offer, and opened partner-led acquisition channels with accounting platforms and company formation agents, from first test to full API integration."],
    ["Strategy, Commercial Banking", "2018–2021", "Internal strategy adviser to divisional leadership: strategy cycles, investment cases and board papers."],
  ]],
  ["Before Financial Services", [
    ["Group Strategy and Corporate Finance, Tesco", "2017–2018", "Board and C-suite work across the UK, Europe and Asia, including the £8.2bn Tesco Asia divestment."],
    ["Management Consulting, Elixirr", "2014–2017", "Growth and partnership strategy for banks across the UK, Germany and South Africa, and operating model design for a pan-African bank."],
    ["Commercial Operations, AlphaSights", "2012–2014", "One of the first commercial hires, at around 30 people, in a company that has since grown past 500."],
    ["International Policy, UNHCR and Friedrich-Ebert-Stiftung", "2008–2011", "Protection team at UNHCR's Asia-Pacific regional headquarters in Bangkok, and research for the Friedrich-Ebert-Stiftung in Berlin, Johannesburg and London."],
  ]],
];

export function CareerTimeline() {
  return (
    <div className="space-y-12">
      {groups.map(([group, items]) => (
        <div key={group}>
          <h3 className="mb-6 text-xl text-primary">{group}</h3>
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
      ))}
    </div>
  );
}
