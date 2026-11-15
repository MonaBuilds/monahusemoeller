import { Compass, Users, Target, TrendingUp, Handshake, Cpu } from "lucide-react";

const strengths = [
  { title: "Strategy to execution", icon: Compass, text: "I turn growth goals into strategy, business cases and delivery plans that executives back, securing around £20m of investment. In business banking, a market share goal became a partner channel I tested by hand, then scaled to full API integration." },
  { title: "Leadership", icon: Users, text: "I've led the propositions and experience teams for Business Banking and Affluent Banking, bringing product, design, technology, data and risk together behind one plan." },
  { title: "Customer-led propositions", icon: Target, text: "I start with segmentation, personas and jobs to be done, then define what customers get across product, journey, service, digital and experience." },
  { title: "Go-to-market", icon: TrendingUp, text: "I build acquisition channels, from partner routes with company formation agents and accounting platforms to top-of-funnel campaigns with marketing." },
  { title: "Partnerships and innovation", icon: Handshake, text: "I work with fintechs and external partners to design MVPs that bring new capabilities into the core bank, then scale what works." },
  { title: "Building with AI", icon: Cpu, text: "At work, I use AI to build better propositions and shape AI-led experiences for customers, including our digital assistant. Outside work, I keep upskilling and build my own products to solve my own pain points." },
];

export function WhatIBring() {
  return (
    <div>
      <div className="grid gap-x-10 gap-y-12 lg:grid-cols-3">
        {strengths.map(({ title, icon: Icon, text }) => (
          <article key={title} className="reveal min-w-0">
            <Icon className="mb-5 size-6 text-primary" strokeWidth={1.5} aria-hidden="true" />
            <h3 className="mb-3 font-sans text-lg font-semibold leading-snug">{title}</h3>
            <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
      <div className="reveal mt-16 border-t pt-8 md:mt-20" aria-labelledby="key-results-title">
        <h3 id="key-results-title" className="mb-8 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Key results</h3>
        <dl className="grid gap-10 md:grid-cols-3 md:gap-8">
          <div className="min-w-0">
            <dt className="font-serif text-5xl leading-tight text-primary">~£20m</dt>
            <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">investment secured</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-serif text-5xl leading-tight text-primary">12% → 21%</dt>
            <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">SME market share</dd>
          </div>
          <div className="min-w-0">
            <dt className="font-serif leading-tight text-primary"><span className="block text-5xl">250</span><span className="mt-1 block text-2xl">new accounts a month</span></dt>
            <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">from a partner channel I launched, within 90 days</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}