const strengths = [
  { title: "Strategy to execution", text: "I turn growth goals into strategy, business cases and delivery plans that executives back, securing around £20m of investment. In business banking, a market share goal became a partner channel I tested by hand, then scaled to full API integration." },
  { title: "Leadership", text: "I've led the propositions and experience teams for Business Banking and Affluent Banking, bringing product, design, technology, data and risk together behind one plan." },
  { title: "Customer-led propositions", text: "I start with segmentation, personas and jobs to be done, then define what customers get across product, journey, service, digital and experience." },
  { title: "Go-to-market", text: "I build acquisition channels, from partner routes with company formation agents and accounting platforms to top-of-funnel campaigns with marketing." },
  { title: "Partnerships and innovation", text: "I work with fintechs and external partners to design MVPs that bring new capabilities into the core bank, then scale what works." },
  { title: "Building with AI", text: "At work, I use AI to build better propositions and shape AI-led experiences for customers, including our digital assistant. Outside work, I keep upskilling and build my own products to solve my own pain points." },
];

export function WhatIBring() {
  return (
    <div>
      <div className="reveal mb-10" aria-labelledby="key-results-title">
        <h3 id="key-results-title" className="sr-only">Key results</h3>
        <dl className="grid grid-cols-3 gap-3 sm:gap-8">
          <div className="min-w-0">
            <dt className="font-serif text-2xl leading-tight text-primary sm:text-4xl lg:text-5xl">~£20m</dt>
            <dd className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">investment secured</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-serif text-2xl leading-tight text-primary sm:text-4xl lg:text-5xl">12% <span className="whitespace-nowrap">→ 21%</span></dt>
            <dd className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">SME market share</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-serif leading-tight text-primary"><span className="block text-2xl sm:text-4xl lg:text-5xl">250</span><span className="mt-1 block text-sm sm:text-lg">new accounts a month</span></dt>
            <dd className="mt-3 text-xs leading-relaxed text-muted-foreground sm:text-sm">from a partner channel I launched, within 90 days</dd>
          </div>
        </dl>
      </div>
      <div className="border-y divide-y">
        {strengths.map(({ title, text }, index) => (
          <article key={title} className="reveal grid min-w-0 grid-cols-[1.5rem_1fr] gap-x-3 gap-y-2 py-5 sm:grid-cols-[2rem_13rem_1fr] sm:gap-x-5 sm:py-6">
            <span className="pt-1 text-xs tabular-nums text-muted-foreground" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="font-sans text-base font-semibold leading-snug text-primary">{title}</h3>
            <p className="col-start-2 text-sm leading-relaxed text-muted-foreground sm:col-start-3">{text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}