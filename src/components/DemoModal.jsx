import { useEffect, useState } from "react";
import { ArrowDownToLine, ArrowRight, Check, CheckCircle2, LoaderCircle, X } from "lucide-react";
import { courses } from "../data/coursesData.js";

const initialForm = { name: "", phone: "", email: "", track: "" };

export default function DemoModal({ open, onClose, onDownload }) {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (event) => {
      if (event.key === "Escape" && !loading) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, loading, onClose]);

  if (!open) return null;

  const setField = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!/^[+\d][\d\s()-]{7,18}$/.test(form.phone.trim())) {
      setError("Enter a valid phone number so our team can reach you.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const responseBody = await response.text();
      let result;
      try {
        result = responseBody ? JSON.parse(responseBody) : null;
      } catch {
        throw new Error(
          `The demo service returned an invalid response (HTTP ${response.status}). Restart the app with npm run dev and try again.`,
        );
      }
      if (!result || typeof result !== "object" || Array.isArray(result)) {
        throw new Error(
          `The demo service returned an empty response (HTTP ${response.status}). Restart the app with npm run dev and try again.`,
        );
      }
      if (!response.ok) {
        throw new Error(result.error || "We couldn't send your request. Please try again.");
      }
      setSubmitted(true);
    } catch (requestError) {
      setError(requestError.message || "We couldn't reach the server. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    if (loading) return;
    onClose();
    window.setTimeout(() => {
      setForm(initialForm);
      setSubmitted(false);
      setError("");
    }, 200);
  };

  const selectedCourse = courses.find((course) => course.id === form.track);

  return (
    <div
      className="modal-backdrop fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4 sm:p-6"
      onMouseDown={(event) => { if (event.target === event.currentTarget && !loading) handleClose(); }}
    >
      <div className="modal-card relative my-auto w-full max-w-[500px] rounded-3xl bg-white p-6 shadow-2xl sm:p-8" role="dialog" aria-modal="true" aria-labelledby="demo-title">
        <button className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition hover:bg-slate-200 hover:text-slate-900" onClick={handleClose} aria-label="Close dialog">
          <X size={17} />
        </button>

        {submitted ? (
          <div className="py-5 text-center">
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600"><CheckCircle2 size={34} strokeWidth={1.7} /></span>
            <p className="eyebrow mt-6">You’re on your way</p>
            <h2 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-slate-950">Thanks, {form.name.split(" ")[0]}!</h2>
            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
              Your demo request has been received. Our team will reach out to <span className="font-semibold text-slate-700">{form.email}</span> to help you take the next step.
            </p>
            <button className="button-secondary mx-auto mt-7 w-full sm:w-auto" onClick={() => onDownload(selectedCourse)}>
              <ArrowDownToLine size={17} /> Download your syllabus
            </button>
            <button className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 hover:text-blue-800" onClick={handleClose}>
              Done <ArrowRight size={15} />
            </button>
          </div>
        ) : (
          <>
            <div className="mb-7 pr-9">
              <p className="eyebrow">One good conversation can change everything</p>
              <h2 id="demo-title" className="mt-3 font-display text-2xl font-extrabold tracking-tight text-slate-950 sm:text-[28px]">See how you can get there.</h2>
              <p className="mt-2 text-sm leading-6 text-slate-500">Request your free live demo. No pressure, just a real look at how we learn.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <label className="form-label">
                Full name
                <input className="form-input" type="text" name="name" value={form.name} onChange={setField} placeholder="Your name" autoComplete="name" required minLength={2} />
              </label>
              <label className="form-label">
                WhatsApp / phone number
                <input className="form-input" type="tel" name="phone" value={form.phone} onChange={setField} placeholder="+1 (555) 000-0000" autoComplete="tel" required />
              </label>
              <label className="form-label">
                Email address
                <input className="form-input" type="email" name="email" value={form.email} onChange={setField} placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label className="form-label">
                Interested track
                <select className="form-input" name="track" value={form.track} onChange={setField} required>
                  <option value="" disabled>Select a course track</option>
                  {courses.map((course) => <option value={course.id} key={course.id}>{course.id === "testing" ? "Software Testing & Automation" : course.shortName}</option>)}
                  <option value="guidance">Not sure — need guidance</option>
                </select>
              </label>
              {error && <p className="text-sm font-medium text-rose-600" role="alert">{error}</p>}
              <p className="flex items-start gap-2 pt-1 text-xs leading-5 text-slate-400"><Check size={14} className="mt-0.5 shrink-0 text-blue-600" /> We’ll use your details to process your demo request and email you a confirmation.</p>
              <button className="button-primary mt-2 w-full" type="submit" disabled={loading}>
                {loading ? <><LoaderCircle size={17} className="animate-spin" /> Sending your request...</> : <>Request my free demo <ArrowRight size={16} /></>}
              </button>
              <p className="text-center text-[11px] text-slate-400">No commitment. No spam. Just practical guidance.</p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
