"use client";

import { useState } from "react";
import Image from "next/image";

const imgSubmitIcon = "https://www.figma.com/api/mcp/asset/c08f6d01-7766-4cf4-8c52-1079c508a091";

const inputCls =
  "w-full bg-transparent border border-white/30 rounded-lg px-5 py-4.5 text-white placeholder-[#e7e7e7] text-[15px] outline-none focus:border-white transition-colors";

type FormData = {
  fullName: string;
  phone: string;
  email: string;
  concernType: string;
  message: string;
};

const empty: FormData = { fullName: "", phone: "", email: "", concernType: "", message: "" };

export default function SupportForm({ image }: { image: string }) {
  const [form, setForm] = useState<FormData>(empty);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function set(field: keyof FormData) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  async function handleSubmit(e: React.SyntheticEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/support", {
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
    <section className="bg-white">
      {/* Intro */}
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-17 pt-8 pb-6 lg:pt-12.5 lg:pb-7.5">
        <h2 className="font-heading text-[26px] uppercase text-blue-500 lg:text-[38px]">
          We Are Here to Help
        </h2>
        <p className="mt-3 max-w-3xl text-[14px] leading-[1.45] text-dark-500 lg:text-[18px]">
          From product assistance to service support, Global India Power ensures your tools perform at their best—every time.
        </p>
      </div>

      {/* Blue panel */}
      <div className="bg-blue-500">
        <div className="mx-auto max-w-360 flex flex-col px-4 sm:px-6 lg:flex-row lg:px-17">
        {/* Form side */}
        <div className="flex-1 py-8 lg:py-7.5 lg:pr-12">
          <h3 className="font-heading text-[20px] uppercase text-white lg:text-[26px]">
            How Can We Help You?
          </h3>
          <p className="mt-1.5 text-[14px] text-blue-100 lg:text-[16px]">
            Raise a support request
          </p>

          {status === "success" ? (
            <div className="mt-8 rounded-xl border border-white/20 bg-white/10 px-6 py-10 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-white/20">
                <svg viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="h-7 w-7">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
              <p className="text-[22px] font-bold text-white">Request Received!</p>
              <p className="mt-2 text-[14px] leading-relaxed text-blue-100">
                Thank you for reaching out. Our support team will review your request and get back to you as soon as possible.
              </p>
              {form.email === "" && (
                <p className="mt-3 text-[12px] text-blue-200 opacity-80">Tip: Add your email next time to receive a confirmation in your inbox.</p>
              )}
              <button
                onClick={() => setStatus("idle")}
                className="mt-6 rounded-sm border border-white/30 px-5 py-2 text-[13px] font-semibold text-white transition-colors hover:bg-white/10"
              >
                Submit another request
              </button>
            </div>
          ) : (
            <form className="mt-8 flex flex-col gap-3" onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input type="text" placeholder="Full Name*" required className={inputCls} value={form.fullName} onChange={set("fullName")} />
                <input type="tel" placeholder="Phone Number*" required className={inputCls} value={form.phone} onChange={set("phone")} />
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input type="email" placeholder="Email Address" className={inputCls} value={form.email} onChange={set("email")} />
                <select
                  required
                  className="w-full bg-blue-500 border border-white/30 rounded-lg px-5 py-4.5 text-[#e7e7e7] text-[15px] outline-none focus:border-white appearance-none transition-colors"
                  value={form.concernType}
                  onChange={set("concernType")}
                >
                  <option value="" disabled>Concern Type*</option>
                  <option>Product Service</option>
                  <option>Spare Parts Enquiry</option>
                  <option>Technical Support</option>
                  <option>Talk to Expert</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Textarea */}
              <textarea
                placeholder="Type a short message about your concern"
                rows={5}
                className="w-full bg-transparent border border-white/30 rounded-lg px-5 py-4.5 text-white placeholder-[#e7e7e7] text-[15px] outline-none focus:border-white transition-colors resize-none"
                value={form.message}
                onChange={set("message")}
              />

              {status === "error" && (
                <p className="text-[13px] text-red-300">Something went wrong. Please try again or call us directly.</p>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "loading"}
                className="flex w-fit items-center gap-2 rounded-sm bg-red-500 px-5 py-3 text-[15px] font-extrabold uppercase text-white hover:bg-[#b52d1f] transition-colors disabled:opacity-60"
              >
                {/* <img src={imgSubmitIcon} alt="" className="h-5 w-5 object-contain" /> */}
                {status === "loading" ? "Sending…" : "Submit"}
              </button>
            </form>
          )}
        </div>

        {/* Technician image */}
        <div className="w-full min-h-64 lg:w-[44%] lg:min-h-0 relative">
          <Image
            src={image}
            alt="Support technician"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 44vw"
          />
        </div>
        </div>
      </div>
    </section>
  );
}
