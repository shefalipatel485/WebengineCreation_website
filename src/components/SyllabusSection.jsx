import { useState } from "react";
import {
  ArrowDownToLine,
  Check,
  ChevronDown,
  Clock3,
  Code2,
  Coffee,
  ScanLine,
} from "lucide-react";
import { courses } from "../data/coursesData.js";

const icons = { coffee: Coffee, code: Code2, scan: ScanLine };

export default function SyllabusSection({ onDownload }) {
  const [activeCourseId, setActiveCourseId] = useState(courses[0].id);
  const [openModule, setOpenModule] = useState(0);
  const activeCourse = courses.find((course) => course.id === activeCourseId);
  const ActiveIcon = icons[activeCourse.icon];

  const selectCourse = (id) => {
    setActiveCourseId(id);
    setOpenModule(0);
  };

  return (
    <section className="bg-white py-20 sm:py-24" id="courses">
      <div className="container-shell">
        <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">Course syllabi</p>
            <h2 className="section-title mt-3">Explore the program roadmaps.</h2>
            <p className="section-copy mt-4">
              Review the durations, pacing, sessions, and project details from each syllabus.
            </p>
          </div>
          <span className="hidden items-center gap-2 text-xs font-medium text-slate-500 md:flex">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-50 text-blue-700">
              <Clock3 size={14} />
            </span>
            {courses.length} career programs
          </span>
        </div>

        <div className="mt-10 flex gap-2 overflow-x-auto pb-2 sm:gap-3" role="tablist" aria-label="Course tracks">
          {courses.map((course, index) => (
            <button
              key={course.id}
              id={`tab-${course.id}`}
              role="tab"
              aria-selected={activeCourseId === course.id}
              aria-controls="course-panel"
              onClick={() => selectCourse(course.id)}
              className={`course-tab ${activeCourseId === course.id ? "course-tab-active" : ""}`}
            >
              <span className="font-mono text-[10px] opacity-60">0{index + 1}</span>
              <span>{course.shortName}</span>
            </button>
          ))}
        </div>

        <div
          className="course-panel mt-4"
          role="tabpanel"
          id="course-panel"
          aria-labelledby={`tab-${activeCourse.id}`}
        >
          <div className="grid lg:grid-cols-[.8fr_1.2fr]">
            <div className="border-b border-slate-200 p-6 sm:p-8 lg:border-b-0 lg:border-r lg:p-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-700">
                <ActiveIcon size={23} strokeWidth={1.8} />
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-[11px] font-medium text-slate-600">
                  <Clock3 size={12} /> {activeCourse.duration}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[28px]">
                {activeCourse.name}
              </h3>
              <p className="mt-3 text-sm font-medium leading-6 text-blue-700">
                {activeCourse.subtitle}
              </p>

              <div className="mt-7">
                <h4 className="mb-3 text-[11px] font-bold uppercase tracking-[.13em] text-slate-400">
                  Program highlight points
                </h4>
                <ul className="space-y-3">
                  {activeCourse.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2.5 text-[13px] leading-5 text-slate-600">
                      <Check size={14} className="mt-0.5 shrink-0 text-blue-600" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                className="button-secondary mt-8 w-full sm:w-auto"
                onClick={() => onDownload(activeCourse)}
              >
                <ArrowDownToLine size={17} />
                Download {activeCourse.name} Brochure (PDF)
              </button>
              <button
                className="button-secondary mt-3 w-full sm:w-auto"
                onClick={() => onDownload()}
              >
                <ArrowDownToLine size={17} />
                Download Complete Academy Brochure (PDF)
              </button>
            </div>

            <div className="p-6 sm:p-8 lg:p-10" id="syllabus">
              <div>
                <p className="eyebrow">Module overview</p>
                <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900">
                  Duration and pacing at a glance.
                </h4>
              </div>
              <div className="mt-5 overflow-x-auto rounded-xl border border-slate-200">
                <table className="w-full min-w-[600px] text-left text-xs">
                  <thead className="bg-slate-50 text-[10px] uppercase tracking-[.1em] text-slate-500">
                    <tr>
                      <th className="px-3 py-3 font-bold">Module #</th>
                      <th className="px-3 py-3 font-bold">Title</th>
                      <th className="px-3 py-3 font-bold">Hours / Days &amp; Weeks Pacing</th>
                      <th className="px-3 py-3 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-600">
                    {activeCourse.modules.map((module) => (
                      <tr key={module.number}>
                        <td className="px-3 py-3 font-mono font-semibold text-blue-700">{module.number}</td>
                        <td className="px-3 py-3 font-medium text-slate-800">{module.title}</td>
                        <td className="px-3 py-3">
                          <span>{module.duration}</span>
                          {module.pacing && (
                            <span className="mt-1 block text-[10px] text-slate-400">{module.pacing}</span>
                          )}
                        </td>
                        <td className="px-3 py-3">{module.status || "—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-9 flex items-end justify-between gap-4">
                <div>
                  <p className="eyebrow">Point-form syllabus</p>
                  <h4 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-900">
                    Module-by-module outline.
                  </h4>
                </div>
                <span className="hidden rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-500 sm:inline-flex">
                  {activeCourse.modules.length} modules
                </span>
              </div>
              <div className="mt-5 divide-y divide-slate-100">
                {activeCourse.modules.map((module, index) => {
                  const isOpen = openModule === index;
                  return (
                    <div className="py-1" key={module.number}>
                      <button
                        className="module-trigger"
                        onClick={() => setOpenModule(isOpen ? -1 : index)}
                        aria-expanded={isOpen}
                        aria-controls={`module-${activeCourse.id}-${index}`}
                      >
                        <span className={`mr-4 font-mono text-[11px] font-semibold ${isOpen ? "text-blue-600" : "text-slate-400"}`}>
                          {module.number}
                        </span>
                        <span className={`flex-1 text-left text-sm font-semibold ${isOpen ? "text-slate-900" : "text-slate-600"}`}>
                          {module.title}
                        </span>
                        <ChevronDown
                          className={`ml-3 shrink-0 text-slate-400 transition-transform ${isOpen ? "rotate-180 text-blue-600" : ""}`}
                          size={17}
                        />
                      </button>
                      {isOpen && (
                        <div id={`module-${activeCourse.id}-${index}`} className="ml-10 max-w-2xl pb-5 pr-2">
                          <ul className="list-disc space-y-2 pl-4 text-[13px] leading-6 text-slate-500 marker:text-blue-500">
                            {module.points.map((point) => <li key={point}>{point}</li>)}
                          </ul>
                          {module.projects?.length > 0 && (
                            <ul className="mt-3 list-disc space-y-2 pl-4 text-[13px] font-medium leading-6 text-slate-700 marker:text-blue-600">
                              {module.projects.map((project) => <li key={project}>{project}</li>)}
                            </ul>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
