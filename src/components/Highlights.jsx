import { Check, Code2, Coffee, ScanLine } from "lucide-react";
import { courses } from "../data/coursesData.js";

const icons = { coffee: Coffee, code: Code2, scan: ScanLine };

export default function Highlights() {
  return (
    <section className="bg-slate-50/80 py-20 sm:py-24" id="why-us">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">Program highlights</p>
          <h2 className="section-title mt-3">Highlights from the syllabi.</h2>
          <p className="section-copy mx-auto mt-4">
            Explore the curriculum scope and capstones outlined in each program.
          </p>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {courses.map((course) => {
            const Icon = icons[course.icon];
            return (
              <article key={course.id} className="highlight-card">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
                  <Icon size={20} strokeWidth={1.8} />
                </div>
                <h3 className="mt-6 font-display text-lg font-bold tracking-tight text-slate-900">
                  {course.name}
                </h3>
                <ul className="mt-4 space-y-3">
                  {course.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-sm leading-6 text-slate-600">
                      <Check size={15} className="mt-1 shrink-0 text-blue-600" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
