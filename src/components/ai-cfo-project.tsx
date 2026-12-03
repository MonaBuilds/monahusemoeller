import { ArrowUpRight, Github, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import shot from "@/assets/ai-cfo-phone.jpg.asset.json";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

const URL = "https://claude.ai/artifact/VZ5LLxm6A5xPwVEewaVoaL";
const GITHUB_URL = "https://github.com/MonaBuilds/personal-cfo";
const overview = "A personal CFO that brings all my finances into one view: net worth, spending habits and where I could save. It covers cash, investments, pension and property, and flags contracts to renegotiate.";
const tags = ["Claude Code", "Data pipeline", "Personal finance"];
const built = ["spending by category, month by month, plus recurring charges", "a wealth view with net worth across cash, savings, investments, pension and property", "a ranked action list showing the yearly saving of each step", "a bill re-shop with current offers and links"];
const achieved = ["Flagged contracts to renegotiate and subscriptions I didn't need", "Found avoidable fees and interest, and charges I couldn't identify", "A mortgage overview: how much of each payment is interest, and how much room I have to overpay", "Ready-to-send cancel and switch scripts. It drafts them; I decide what gets sent"];

const Shot = () => <img src={shot.url} alt="AI CFO phone dashboard showing October money in, money out and a 12-month chart, with fictional data" className="w-48 rounded-lg border object-contain shadow-soft sm:w-52" />;
const Block = ({ h, children }: { h: string; children: React.ReactNode }) => <div><h3 className="mb-2 text-xl">{h}</h3><div className="text-sm leading-relaxed text-muted-foreground">{children}</div></div>;

export function AiCfoProject() {
  return (
    <Dialog>
      <article className="reveal relative flex flex-col gap-6 md:col-span-2 md:items-center md:gap-12 md:flex-row-reverse">
        <DialogTrigger asChild>
          <Button variant="ghost" className="group relative h-auto w-full shrink-0 rounded-none bg-transparent px-0 py-4 hover:bg-transparent md:w-1/2" aria-label="View AI CFO demo and details">
            <Shot />
             <span className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm text-primary-foreground shadow-soft transition-transform motion-safe:group-hover:-translate-y-1"><Play className="size-4" />Watch demo</span>
          </Button>
        </DialogTrigger>
        <div className="flex flex-1 flex-col justify-center gap-5 md:py-6">
          <p className="-mb-3 font-sans text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Personal finance analyst · Built with Claude Code</p>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-3xl">AI CFO</h3>
             <span className="rounded-full bg-live px-3 py-1 text-xs font-medium text-live-foreground">Live demo</span>
          </div>
          <p className="text-lg leading-relaxed">{overview}<span className="mt-2 block text-xs italic text-muted-foreground">All data shown in the demo is fictional.</span></p>
          <div className="flex flex-wrap gap-2">{tags.map(t => <span key={t} className="rounded-full border px-3 py-1 text-xs text-muted-foreground">{t}</span>)}</div>
          <div className="flex flex-wrap items-center gap-3 pt-2">
             <DialogTrigger asChild><Button className="h-auto whitespace-normal py-3"><Play />View details</Button></DialogTrigger>
            <Button asChild variant="link" className="px-0"><a href={URL} target="_blank" rel="noopener noreferrer">Open AI CFO<ArrowUpRight /></a></Button>
            <Button asChild variant="link" className="px-0"><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="AI CFO on GitHub"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a></Button>
          </div>
        </div>
      </article>
      <DialogContent className="max-h-[90dvh] w-[calc(100%-2rem)] max-w-4xl overflow-y-auto rounded-lg p-6 sm:p-8">
        <div className="pr-6">
          <DialogTitle className="text-3xl font-normal tracking-normal">AI CFO</DialogTitle>
          <DialogDescription className="mt-3 max-w-xl text-base leading-relaxed">{overview}</DialogDescription>
        </div>
        <div className="grid items-start gap-8 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
          <div className="flex justify-center bg-secondary p-4"><Shot /></div>
          <div className="space-y-6 py-1">
            <Block h="The problem"><p>My money sat across three banks, investment and trading platforms, a pension and a mortgage. Each app shows its own transactions, but nothing pulled it all together. I had no single view of my net worth, let alone a clear answer to "what's the next best thing to do with my money?"</p></Block>
            <Block h="What I built"><p>A personal CFO built with Claude Code. It reads my bank statements and investment, pension and mortgage documents, checks every statement against the bank's printed totals, and sorts each transaction. It then builds a phone-first dashboard with:</p><ul className="my-2 list-disc space-y-1 pl-5">{built.map(x => <li key={x}>{x}</li>)}</ul><p>My data never leaves my laptop. The demo uses fictional data.</p></Block>
            <Block h="What I achieved"><ul className="list-disc space-y-1 pl-5">{achieved.map(x => <li key={x}>{x}</li>)}</ul></Block>
            <Block h="What I learned"><p>The rules matter more than the model. I told the AI to calculate every number in code, label estimates, and stop if a statement didn't match the bank's totals. That's what makes the output trustworthy enough to act on.</p></Block>
            <div className="flex flex-wrap items-center gap-3">
              <Button asChild className="h-auto whitespace-normal py-3"><a href={URL} target="_blank" rel="noopener noreferrer">Launch AI CFO<ArrowUpRight /></a></Button>
              <Button asChild variant="link" className="px-0"><a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="AI CFO on GitHub"><Github aria-hidden="true" />GitHub<ArrowUpRight aria-hidden="true" /></a></Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
