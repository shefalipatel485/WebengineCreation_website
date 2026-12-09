import { useCallback, useState } from "react";
import { ArrowRight, ArrowUpRight, Braces } from "lucide-react";
import BrandLogo from "./components/BrandLogo.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Highlights from "./components/Highlights.jsx";
import SyllabusSection from "./components/SyllabusSection.jsx";
import DemoModal from "./components/DemoModal.jsx";
import { generateSyllabusPdf } from "./utils/generateSyllabusPdf.js";

const whatsappUrl = `https://wa.me/919537639462?text=${encodeURIComponent(
  "Hello, I am interested in your courses. Please share more details.",
)}`;

function App() {
  const [demoOpen, setDemoOpen] = useState(false);
  const openDemo = useCallback(() => setDemoOpen(true), []);
  const closeDemo = useCallback(() => setDemoOpen(false), []);
  const downloadPdf = useCallback((course = null) => generateSyllabusPdf(course), []);

  return (
    <>
      <Navbar onOpenDemo={openDemo} />
      <main>
        <Hero onOpenDemo={openDemo} onDownloadBrochure={() => downloadPdf()} />
        <Highlights />
        <SyllabusSection onDownload={downloadPdf} />
        <section className="px-4 pb-20 sm:px-6 sm:pb-24">
          <div className="cta-banner container-shell relative overflow-hidden rounded-[28px] px-6 py-10 sm:px-10 sm:py-12 lg:px-14">
            <div className="cta-orb" />
            <div className="relative z-10 flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[11px] font-semibold text-blue-100">
                  <Braces size={14} /> YOUR NEXT CHAPTER STARTS HERE
                </div>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl">Ready to write production code?</h2>
                <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100/80 sm:text-base">Attend a free live session before you enroll. See the teaching, meet the mentors, and find your fit.</p>
              </div>
              <button className="button-white shrink-0" onClick={openDemo}>Book your free demo <ArrowUpRight size={17} /></button>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-200 bg-white">
        <div className="container-shell flex flex-col items-center justify-between gap-4 py-6 text-xs text-slate-500 sm:flex-row">
          <a href="#home" className="flex items-center gap-2 font-display font-bold text-slate-700">
            <BrandLogo className="h-8 w-8 shrink-0" />
            WebEngineCreation
          </a>
          <p>© {new Date().getFullYear()} WebEngineCreation. Build what’s next.</p>
          <div className="flex items-center gap-5">
            <a href="#courses" className="transition hover:text-blue-700">Courses</a>
            <a href="#syllabus" className="transition hover:text-blue-700">Syllabus</a>
            <button className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:text-blue-800" onClick={openDemo}>Free demo <ArrowRight size={13} /></button>
          </div>
        </div>
      </footer>
      <DemoModal open={demoOpen} onClose={closeDemo} onDownload={downloadPdf} />
      <a
        className="fixed bottom-5 right-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl shadow-green-900/20 transition hover:-translate-y-1 hover:bg-[#20bd5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-700 max-sm:bottom-4 max-sm:right-4 max-sm:h-12 max-sm:w-12"
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with us on WhatsApp about course inquiries"
        title="Chat on WhatsApp"
      >
        <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7" fill="currentColor">
          <path d="M16.02 3.2a12.5 12.5 0 0 0-10.7 18.96L3.7 28.8l6.82-1.79A12.5 12.5 0 1 0 16.02 3.2Zm0 22.72c-1.9 0-3.77-.51-5.39-1.48l-.39-.23-4.04 1.06 1.08-3.94-.25-.41a10.28 10.28 0 1 1 8.99 5Zm5.65-7.71c-.31-.15-1.82-.9-2.1-1-.28-.1-.49-.15-.69.16-.21.31-.8 1-1 1.21-.18.2-.36.23-.67.08-.31-.16-1.3-.48-2.47-1.52-.92-.82-1.54-1.83-1.72-2.14-.18-.31-.02-.48.14-.63.14-.14.31-.36.46-.54.16-.18.21-.31.31-.52.1-.2.05-.38-.03-.54-.08-.15-.69-1.67-.95-2.29-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.54.08-.82.39-.28.31-1.08 1.05-1.08 2.57 0 1.52 1.1 2.99 1.26 3.2.15.21 2.16 3.3 5.23 4.63.73.31 1.3.5 1.75.64.74.24 1.41.2 1.94.12.59-.09 1.82-.75 2.08-1.47.26-.72.26-1.34.18-1.47-.08-.13-.28-.21-.59-.36Z" />
        </svg>
      </a>
    </>
  );
}

export default App;
