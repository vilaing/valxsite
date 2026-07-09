"use client";

import { useState } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import HeroBackground from "@/components/HeroBackground";
import EnterReveal from "@/components/EnterReveal";

const FORMSPREE_URL = "https://formspree.io/f/mkolllow";

function RequiredStar() {
  return <span className="text-red-600">*</span>;
}

function Label({
  children,
  required = true,
}: {
  children: React.ReactNode;
  required?: boolean;
}) {
  return (
    <label className="mb-2 block font-heading text-sm tracking-wide text-[var(--color-maroon-950)] sm:text-base">
      {children}: {required && <RequiredStar />}
    </label>
  );
}

const inputClass =
  "w-full rounded-md bg-[var(--color-field-bg)] px-4 py-3 text-[var(--color-maroon-950)] outline-none transition-colors focus:bg-[var(--color-field-focus)]";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [fileName, setFileName] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("submitting");

    const formData = new FormData(form);
    const attachment = formData.get("attachment");
    if (attachment instanceof File && attachment.size > 0) {
      formData.delete("attachment");
      formData.set(
        "message",
        `${formData.get("message")}\n\n[This person tried to attach a file named "${attachment.name}" — file uploads aren't supported yet, so please follow up with them directly to request it.]`
      );
    }

    try {
      const res = await fetch(FORMSPREE_URL, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
        setFileName(null);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="flex flex-1 flex-col">
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden">
        <HeroBackground
          src="/images/splitbg.png"
          overlay="linear-gradient(to bottom, rgba(147,10,81,0.38) 0%, rgba(55,3,30,1) 85%)"
        />

        <EnterReveal delay={450}>
          <h1 className="relative z-10 -translate-y-3 font-heading text-[3.6rem] font-bold tracking-wide text-white sm:-translate-y-5 sm:text-[6.4rem] lg:text-[8.8rem]">
            CONTACT US
          </h1>
        </EnterReveal>
      </section>

      <section className="flex flex-1 flex-col items-center gap-10 bg-[var(--color-pink-100)] px-4 py-20 text-center sm:px-6 sm:py-28">
        <h2 className="font-heading text-2xl tracking-wide text-[var(--color-maroon-950)] sm:text-3xl">
          CONTACT VALKYRIES X MANAGEMENT:
        </h2>

        <ScrollReveal className="w-[85%]">
          <form
            onSubmit={handleSubmit}
            className="w-full rounded-2xl bg-[var(--color-form-card)] p-6 text-left shadow-[0_4px_20px_rgba(0,0,0,0.1),0_25px_80px_rgba(55,3,30,0.45)] sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label>FIRST NAME</Label>
                <input type="text" name="firstName" required className={inputClass} />
              </div>
              <div>
                <Label>LAST NAME</Label>
                <input type="text" name="lastName" required className={inputClass} />
              </div>
            </div>

            <div className="mt-6">
              <Label>EMAIL ADDRESS</Label>
              <input type="email" name="email" required className={inputClass} />
            </div>

            <div className="mt-6">
              <Label>INQUIRY TOPIC</Label>
              <select name="topic" required defaultValue="" className={inputClass}>
                <option value="" disabled>
                  Select a topic
                </option>
                <option value="business">Business</option>
                <option value="sponsorship">Sponsorship</option>
                <option value="collaboration">Collaboration</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="mt-6">
              <Label>MESSAGE</Label>
              <textarea name="message" required rows={6} className={inputClass} />
            </div>

            <div className="mt-6">
              <Label required={false}>ATTACHMENTS</Label>
              <div className={`flex items-center justify-center gap-3 ${inputClass}`}>
                <label className="cursor-pointer shrink-0 rounded-full bg-white px-6 py-2 font-heading text-sm text-[var(--color-maroon-950)] shadow-sm">
                  Select Attachment
                  <input
                    type="file"
                    name="attachment"
                    className="hidden"
                    onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                  />
                </label>
                <span className="truncate text-sm text-[var(--color-maroon-950)]/70">
                  {fileName ?? "No file selected"}
                </span>
              </div>
              <p className="mt-2 text-sm text-[var(--color-maroon-950)]/50">
                Note: Attachments not currently supported. Please email
                valkyriesx.management@gmail.com directly for inquiries that
                require attachments.
              </p>
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="shine-btn mt-8 rounded-full border-2 border-[var(--color-maroon-950)] px-10 py-3 font-heading text-lg tracking-wide text-white shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              style={{
                background:
                  "linear-gradient(160deg, var(--color-button-start), var(--color-button-end))",
              }}
            >
              {status === "submitting" ? "SENDING..." : "SUBMIT"}
            </button>

            {status === "success" && (
              <p className="mt-4 font-heading text-sm tracking-wide text-green-700">
                Thanks! Your message has been sent.
              </p>
            )}
            {status === "error" && (
              <p className="mt-4 font-heading text-sm tracking-wide text-red-600">
                Something went wrong. Please try again or email us directly.
              </p>
            )}
          </form>
        </ScrollReveal>
      </section>
    </div>
  );
}
