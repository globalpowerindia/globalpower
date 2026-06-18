"use client";

import { useState } from "react";
import Image from "next/image";

const inputCls =
  "w-full bg-transparent border border-white/20 rounded-lg px-4 py-3.5 text-white placeholder-white/40 text-[14px] outline-none focus:border-white transition-colors";

type FormData = {
  fullName: string;
  businessName: string;
  cityState: string;
  businessType: string;
  phone: string;
  email: string;
  experience: string;
  requirements: string;
};

const empty: FormData = {
  fullName: "", businessName: "", cityState: "", businessType: "",
  phone: "", email: "", experience: "", requirements: "",
};

export default function DealerEnquireForm({ image }: { image: string }) {
  const [form, setForm] = useState<FormData>(empty);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function set(field: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setForm(empty);
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="bg-blue-500">
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17">
        <div className="flex flex-col lg:flex-row">

          {/* Form side */}
          <div className="flex-1 py-8 lg:py-11.5 lg:pr-12">
            <h2 className="font-heading text-[18px] uppercase text-white lg:text-[32px]">
              Enquire Now
            </h2>
            <p className="mt-1.5 text-[13px] text-blue-100 lg:text-[15px]">
              Apply to become a dealer.
            </p>

            {status === "success" ? (
              <div className="mt-8 rounded-xl border border-white/20 bg-white/10 px-6 py-10 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                    <path d="M20 6L9 17l-5-5"/>
                  </svg>
                </div>
                <p className="text-[22px] font-bold text-white">Application Submitted!</p>
                <p className="mt-2 text-[14px] leading-relaxed text-blue-100">
                  Thank you for your interest in partnering with us.<br/>Our team will review your application and reach out within 2–3 working days.
                </p>
                {form.email === "" && (
                  <p className="mt-3 text-[12px] text-blue-200 opacity-80">Tip: Add your email next time to receive a confirmation in your inbox.</p>
                )}
                <button
                  onClick={() => setStatus("idle")}
                  className="mt-6 rounded-sm border border-white/30 px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form className="mt-7 flex flex-col gap-3" onSubmit={handleSubmit}>
                {/* Row 1 */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input type="text" placeholder="Full Name*" required className={inputCls} value={form.fullName} onChange={set("fullName")} />
                  <input type="text" placeholder="Business Name*" className={inputCls} value={form.businessName} onChange={set("businessName")} />
                  <input type="text" placeholder="City/State*" className={inputCls} value={form.cityState} onChange={set("cityState")} />
                </div>

                {/* Row 2 */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <input type="text" placeholder="Business Type*" className={inputCls} value={form.businessType} onChange={set("businessType")} />
                  <input type="tel" placeholder="Phone Number*" required className={inputCls} value={form.phone} onChange={set("phone")} />
                  <input type="email" placeholder="Email Address" className={inputCls} value={form.email} onChange={set("email")} />
                </div>

                {/* Row 3 */}
                <input type="text" placeholder="Years of Experience" className={inputCls} value={form.experience} onChange={set("experience")} />

                {/* Textarea */}
                <textarea
                  placeholder="Enter your requirements"
                  rows={5}
                  className="w-full bg-transparent border border-white/20 rounded-lg px-4 py-3.5 text-white placeholder-white/40 text-[14px] outline-none focus:border-white transition-colors resize-none"
                  value={form.requirements}
                  onChange={set("requirements")}
                />

                {status === "error" && (
                  <p className="text-[13px] text-red-300">Something went wrong. Please try again or call us directly.</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="flex w-fit items-center gap-2 rounded-sm bg-red-500 px-6 py-3 text-[13px] font-extrabold uppercase text-white transition-colors hover:bg-[#b52d1f] disabled:opacity-60 lg:text-[15px]"
                >
                  {status === "loading" ? "Sending…" : "Apply Now"}
                </button>
              </form>
            )}
          </div>

          {/* Image side */}
          <div className="relative min-h-64 w-full lg:w-[42%]">
            <Image
              src={image}
              alt="Become a dealer"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 42vw"
            />
          </div>

        </div>
      </div>
    </section>
  );
}
