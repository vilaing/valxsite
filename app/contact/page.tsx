"use client";

import ScrollReveal from "@/components/ScrollReveal";
import HeroBackground from "@/components/HeroBackground";
import EnterReveal from "@/components/EnterReveal";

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
            onSubmit={(e) => e.preventDefault()}
            className="w-full rounded-2xl bg-[var(--color-form-card)] p-6 text-left shadow-[0_4px_20px_rgba(0,0,0,0.1),0_25px_80px_rgba(55,3,30,0.45)] sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <Label>FIRST NAME</Label>
                <input type="text" required className={inputClass} />
              </div>
              <div>
                <Label>LAST NAME</Label>
                <input type="text" required className={inputClass} />
              </div>
            </div>

            <div className="mt-6">
              <Label>EMAIL ADDRESS</Label>
              <input type="email" required className={inputClass} />
            </div>

            <div className="mt-6">
              <Label>INQUIRY TOPIC</Label>
              <select required defaultValue="" className={inputClass}>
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
              <textarea required rows={6} className={inputClass} />
            </div>

            <div className="mt-6">
              <Label required={false}>ATTACHMENTS</Label>
              <div className={`flex items-center justify-center ${inputClass}`}>
                <label className="cursor-pointer rounded-full bg-white px-6 py-2 font-heading text-sm text-[var(--color-maroon-950)] shadow-sm">
                  Select Attachment
                  <input type="file" className="hidden" />
                </label>
              </div>
            </div>

            <button
              type="submit"
              className="shine-btn mt-8 rounded-full border-2 border-[var(--color-maroon-950)] px-10 py-3 font-heading text-lg tracking-wide text-white shadow-[0_4px_0_rgba(0,0,0,0.25)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              style={{
                background:
                  "linear-gradient(160deg, var(--color-button-start), var(--color-button-end))",
              }}
            >
              SUBMIT
            </button>
          </form>
        </ScrollReveal>
      </section>
    </div>
  );
}
