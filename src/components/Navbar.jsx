import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import BrandLogo from "./BrandLogo.jsx";

export default function Navbar({ onOpenDemo }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/85 backdrop-blur-xl">
      <nav className="container-shell flex h-[76px] items-center justify-between" aria-label="Main navigation">
        <a href="#home" className="flex items-center gap-2.5" onClick={closeMenu} aria-label="WebEngineCreation home">
          <BrandLogo className="h-10 w-10 shrink-0 drop-shadow-lg" />
          <span className="font-display text-[15px] font-extrabold tracking-tight text-slate-900 sm:text-base">
            WebEngine<span className="text-blue-600">Creation</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a className="nav-link" href="#courses">Courses</a>
          <a className="nav-link" href="#syllabus">Syllabus</a>
          <a className="nav-link" href="#why-us">Why us</a>
          <button className="button-primary !min-h-11 !px-5 !text-sm" onClick={onOpenDemo}>
            Book free demo <ArrowUpRight size={16} />
          </button>
        </div>

        <button
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {menuOpen && (
        <div className="absolute left-0 right-0 top-full border-b border-slate-200 bg-white px-5 pb-5 pt-2 shadow-xl md:hidden">
          <div className="container-shell flex flex-col gap-1">
            <a className="mobile-nav-link" href="#courses" onClick={closeMenu}>Courses</a>
            <a className="mobile-nav-link" href="#syllabus" onClick={closeMenu}>Syllabus</a>
            <a className="mobile-nav-link" href="#why-us" onClick={closeMenu}>Why us</a>
            <button className="button-primary mt-2 w-full" onClick={() => { closeMenu(); onOpenDemo(); }}>
              Book free demo <ArrowUpRight size={16} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
