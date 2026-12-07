"use client";

import { useEffect, useState } from "react";

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  "Mobile App",
  "Web Application",
  "E-Commerce",
  "ERP",
  "UI / UX Design",
  "Web Design",
  "Google Ads",
  "Branding",
  "Social Media",
];

const BUDGET_OPTIONS = [
  "$1,000 – $3,000",
  "$3,000 – $7,000",
  "$7,000 – $15,000",
  "$15,000+",
];

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedService, setSelectedService] = useState("Web Application");
  const [budget, setBudget] = useState("$3,000 – $7,000");
  const [notes, setNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const canContinueStep1 =
    name.trim().length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  const handleResetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    setNotes("");
    onClose();
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Make Order"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4 py-8 backdrop-blur-sm"
      onClick={handleResetAndClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-xl border border-white/10 bg-[#121214] px-6 py-10 text-white shadow-2xl sm:px-12 sm:py-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleResetAndClose}
          aria-label="Close modal"
          className="absolute top-5 right-5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 text-zinc-400 transition hover:border-[#dc3535] hover:text-white"
        >
          ✕
        </button>

        {/* 3-Step Stepper */}
        <div className="mx-auto mb-10 flex max-w-md items-center justify-between">
          {[1, 2, 3].map((num, index) => {
            const stepNum = num as 1 | 2 | 3;
            const isActive = step === stepNum;
            const isCompleted = step > stepNum;

            return (
              <div
                key={stepNum}
                className={`flex items-center ${index < 2 ? "flex-1" : ""}`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border font-[family-name:var(--font-montserrat)] text-xs font-bold transition ${
                    isActive
                      ? "border-[#dc3535] bg-[#18181b] text-white shadow-[0_0_16px_rgba(220,53,53,0.55)]"
                      : isCompleted
                        ? "border-[#dc3535] bg-[#dc3535] text-white"
                        : "border-white/15 bg-[#18181b] text-zinc-400"
                  }`}
                >
                  {stepNum}
                </div>

                {index < 2 && (
                  <div className="mx-2 h-[2px] flex-1 bg-white/15">
                    <div
                      className={`h-full bg-[#dc3535] transition-all duration-300 ${
                        step > stepNum
                          ? "w-full"
                          : step === stepNum
                            ? "w-1/2"
                            : "w-0"
                      }`}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* STEP 1: YOUR IDENTITY */}
        {step === 1 && (
          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-black uppercase tracking-wide sm:text-4xl">
                YOUR <span className="text-[#dc3535]">IDENTITY</span>
              </h2>
              <p className="mt-2.5 text-sm text-zinc-400">
                Start by introducing yourself.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <label
                  htmlFor="order-name"
                  className="mb-2.5 block font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#dc3535]"
                >
                  NAME
                </label>
                <input
                  id="order-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name"
                  className="h-13 w-full rounded-md border border-white/10 bg-[#19191c] px-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#dc3535]"
                />
              </div>

              <div>
                <label
                  htmlFor="order-email"
                  className="mb-2.5 block font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#dc3535]"
                >
                  EMAIL
                </label>
                <input
                  id="order-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="h-13 w-full rounded-md border border-white/10 bg-[#19191c] px-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#dc3535]"
                />
              </div>

              <button
                type="button"
                disabled={!canContinueStep1}
                onClick={() => setStep(2)}
                className={`mt-2 flex h-13 w-full items-center justify-center rounded-md font-[family-name:var(--font-montserrat)] text-xs font-extrabold uppercase tracking-[0.22em] transition ${
                  canContinueStep1
                    ? "btn-red-glow cursor-pointer text-white"
                    : "cursor-not-allowed bg-[#242428] text-zinc-500"
                }`}
              >
                CONTINUE
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PROJECT SCOPE */}
        {step === 2 && (
          <div>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-black uppercase tracking-wide sm:text-4xl">
                PROJECT <span className="text-[#dc3535]">SCOPE</span>
              </h2>
              <p className="mt-2.5 text-sm text-zinc-400">
                Choose the service and estimated budget range.
              </p>
            </div>

            <div className="mt-8 space-y-6">
              <div>
                <span className="mb-3 block font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#dc3535]">
                  SERVICE
                </span>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {SERVICE_OPTIONS.map((service) => {
                    const active = selectedService === service;
                    return (
                      <button
                        key={service}
                        type="button"
                        onClick={() => setSelectedService(service)}
                        className={`cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? "border-[#dc3535] bg-[#dc3535]/15 text-white"
                            : "border-white/10 bg-[#19191c] text-zinc-300 hover:border-white/25"
                        }`}
                      >
                        {service}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="mb-3 block font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#dc3535]">
                  ESTIMATED BUDGET
                </span>
                <div className="grid grid-cols-2 gap-2.5">
                  {BUDGET_OPTIONS.map((item) => {
                    const active = budget === item;
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setBudget(item)}
                        className={`cursor-pointer rounded-md border px-3 py-2.5 text-left text-xs font-semibold transition ${
                          active
                            ? "border-[#dc3535] bg-[#dc3535]/15 text-white"
                            : "border-white/10 bg-[#19191c] text-zinc-300 hover:border-white/25"
                        }`}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="h-13 w-32 cursor-pointer rounded-md border border-white/15 bg-[#19191c] font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 transition hover:border-white/30 hover:text-white"
                >
                  BACK
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="btn-red-glow h-13 flex-1 cursor-pointer rounded-md font-[family-name:var(--font-montserrat)] text-xs font-extrabold uppercase tracking-[0.22em] text-white"
                >
                  CONTINUE
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 3: BRIEF & MAKE ORDER */}
        {step === 3 && (
          <form onSubmit={handleFinalSubmit}>
            <div className="text-center">
              <h2 className="font-[family-name:var(--font-montserrat)] text-3xl font-black uppercase tracking-wide sm:text-4xl">
                CONFIRM <span className="text-[#dc3535]">ORDER</span>
              </h2>
              <p className="mt-2.5 text-sm text-zinc-400">
                Add any project details before sending your request.
              </p>
            </div>

            {!submitted ? (
              <div className="mt-8 space-y-5">
                <div className="rounded-md border border-white/10 bg-[#19191c] p-4 text-xs text-zinc-300">
                  <div className="flex flex-wrap justify-between gap-2">
                    <span>
                      <strong className="text-white">Client:</strong> {name} (
                      {email})
                    </span>
                    <span className="font-semibold text-[#dc3535]">
                      {selectedService} · {budget}
                    </span>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="order-notes"
                    className="mb-2 block font-[family-name:var(--font-montserrat)] text-[11px] font-bold uppercase tracking-[0.2em] text-[#dc3535]"
                  >
                    PROJECT DETAILS
                  </label>
                  <textarea
                    id="order-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Tell us about your goals, features, or timeline..."
                    className="w-full rounded-md border border-white/10 bg-[#19191c] p-4 text-sm text-white placeholder-zinc-500 outline-none transition focus:border-[#dc3535]"
                  />
                </div>

                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="h-13 w-32 cursor-pointer rounded-md border border-white/15 bg-[#19191c] font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 transition hover:border-white/30 hover:text-white"
                  >
                    BACK
                  </button>
                  <button
                    type="submit"
                    className="btn-red-glow h-13 flex-1 cursor-pointer rounded-md font-[family-name:var(--font-montserrat)] text-xs font-extrabold uppercase tracking-[0.2em] text-white"
                  >
                    MAKE ORDER
                  </button>
                </div>
              </div>
            ) : (
              <div className="mt-8 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-6 text-center">
                <p className="font-[family-name:var(--font-montserrat)] text-base font-extrabold uppercase tracking-wide text-emerald-400">
                  Order Request Received
                </p>
                <p className="mt-2 text-sm text-zinc-200">
                  Thank you, {name}. We have logged your{" "}
                  <strong>{selectedService}</strong> request and will reach out
                  to <strong>{email}</strong> shortly.
                </p>
                <button
                  type="button"
                  onClick={handleResetAndClose}
                  className="btn-red-glow mt-6 inline-flex h-11 cursor-pointer items-center justify-center rounded-md px-7 font-[family-name:var(--font-montserrat)] text-xs font-bold uppercase tracking-[0.18em] text-white"
                >
                  DONE
                </button>
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}