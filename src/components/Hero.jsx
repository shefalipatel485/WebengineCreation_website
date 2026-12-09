import { ArrowDown, Check, Code2, Download, Play, Rocket, Sparkles } from "lucide-react";

const promises = [
  "Java: 201 Hours Total",
  "Python: 168 Hours Total",
  "QA: 80 Training Days (16 Weeks)",
  "React JS Track: 80 Hours",
];

export default function Hero({ onOpenDemo, onDownloadBrochure }) {
  return (
    <section id="home" className="hero-grid relative overflow-hidden bg-white">
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="container-shell relative grid items-center gap-14 pb-20 pt-16 sm:pb-24 sm:pt-20 lg:grid-cols-[1.08fr_.92fr] lg:gap-10 lg:pb-28 lg:pt-24">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-blue-50/80 px-3.5 py-2 text-xs font-semibold tracking-wide text-blue-800 sm:text-[13px]">
            <Rocket size={14} className="text-blue-600" />
            Industry developers <span className="text-blue-300">•</span> Placement assistance
          </div>
          <h1 className="mt-7 max-w-[690px] font-display text-[2.6rem] font-extrabold leading-[1.12] tracking-[-0.055em] text-slate-950 sm:text-5xl lg:text-[3.55rem]">
            Don&apos;t Just Learn to Code.
            <br className="hidden sm:block" /> Engineer What <span className="text-blue-600">Ships.</span>
          </h1>
          <p className="mt-6 max-w-[600px] text-base leading-7 text-slate-600 sm:text-[17px] sm:leading-8">
            Learn from industry developers as you build Java microservices, Python full-stack apps with Agentic AI, React experiences, and AI-powered QA pipelines using Playwright, Selenium, and Pytest. Graduate industry-ready with dedicated placement assistance.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button className="button-primary" onClick={onOpenDemo}>
              <Play size={16} fill="currentColor" /> Request free live demo
            </button>
            <button className="button-secondary" onClick={onDownloadBrochure}>
              <Download size={17} /> Download complete academy brochure
            </button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-medium text-slate-500">
            <span className="flex items-center gap-2"><Check size={15} className="text-blue-600" /> Production-grade projects</span>
            <span className="flex items-center gap-2"><Check size={15} className="text-blue-600" /> Industry-ready skills</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[500px] lg:ml-auto">
          <div className="absolute -left-8 top-12 hidden h-28 w-28 rounded-full border border-blue-200/70 lg:block" />
          <div className="absolute -right-7 bottom-10 hidden h-20 w-20 rounded-2xl border border-blue-200/70 lg:block" />
          <div className="relative rounded-[26px] border border-slate-200 bg-white p-2.5 shadow-[0_28px_90px_-40px_rgba(15,23,42,0.32)]">
            <div className="overflow-hidden rounded-[19px] bg-slate-950">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                </div>
                <div className="flex items-center gap-2 rounded-md bg-white/[0.07] px-2.5 py-1.5 text-[10px] font-medium text-slate-300">
                  <Code2 size={12} /> production-ready.java
                </div>
                <span className="w-10" />
              </div>
              <div className="px-5 pb-5 pt-5 font-mono text-[11px] leading-[1.9] sm:px-7 sm:text-xs">
                <div><span className="text-slate-500">01</span> <span className="text-violet-300">public class</span> <span className="text-amber-200">YourNextChapter</span> {"{"}</div>
                <div><span className="text-slate-500">02</span> &nbsp; <span className="text-violet-300">private final</span> <span className="text-sky-300">Skills</span> skills;</div>
                <div className="mt-2"><span className="text-slate-500">03</span> &nbsp; <span className="text-violet-300">public void</span> <span className="text-emerald-300">build</span>() {"{"}</div>
                <div><span className="text-slate-500">04</span> &nbsp; &nbsp; skills.<span className="text-emerald-300">add</span>(<span className="text-amber-200">realProjects</span>);</div>
                <div><span className="text-slate-500">05</span> &nbsp; &nbsp; skills.<span className="text-emerald-300">learn</span>(<span className="text-amber-200">fromMentors</span>);</div>
                <div><span className="text-slate-500">06</span> &nbsp; &nbsp; deploy.<span className="text-emerald-300">toProduction</span>();</div>
                <div><span className="text-slate-500">07</span> &nbsp; {"}"} <span className="animate-pulse text-blue-400">▍</span></div>
                <div><span className="text-slate-500">08</span> {"}"}</div>
              </div>
              <div className="mx-4 mb-4 rounded-xl border border-white/10 bg-white/[0.045] p-4 sm:mx-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-white">Your next chapter starts here</p>
                    <p className="mt-1 text-[10px] text-slate-400">Learn together. Build with purpose.</p>
                  </div>
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300"><Sparkles size={17} /></span>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 p-3 sm:gap-4 sm:p-4">
              {promises.map((promise, index) => (
                <div className="flex items-center gap-2.5 text-[11px] font-medium leading-4 text-slate-600 sm:text-xs" key={promise}>
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[10px] font-bold text-blue-700">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  {promise}
                </div>
              ))}
            </div>
          </div>
          <a href="#courses" className="absolute -bottom-5 right-5 flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600 shadow-lg transition hover:-translate-y-1 hover:text-blue-700 sm:right-8">
            Explore programs <ArrowDown size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
