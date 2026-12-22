import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./reveal";

const FAQS = [
  {
    q: "Is Batiaa free?",
    a: "Yes. Batiaa is free to download and use — there are no subscriptions, no paid tiers, and no ads inside the app. Releases and updates are published on GitHub.",
  },
  {
    q: "Does Batiaa work on Linux?",
    a: "Yes. Batiaa ships native packages in several formats — .deb, .rpm, AppImage, and a portable build — so it fits most modern distributions and desktop environments.",
  },
  {
    q: "Does Batiaa have ads?",
    a: "No. Batiaa is a download manager, not a billboard. There are no ads, no sponsored content, and no upsells anywhere in the app.",
  },
  {
    q: "Do I need an account?",
    a: "No. There is nothing to sign up for. Install Batiaa, paste a link, and go.",
  },
  {
    q: "Can I pause and resume downloads?",
    a: "Yes. Pause any download and pick it up later — Batiaa resumes from where it stopped, including after restarting the application.",
  },
  {
    q: "Which browsers are supported?",
    a: "Chrome, Microsoft Edge, and Firefox, through the Batiaa browser extension. Downloads started in the browser are handed over to Batiaa automatically.",
  },
  {
    q: "Is my data tracked?",
    a: "No. Batiaa has no analytics, no telemetry, and no advertising. It doesn't create accounts and doesn't phone home — files move directly between the internet and your machine.",
  },
  {
    q: "Can Batiaa download video and audio?",
    a: "Yes. Batiaa can save supported video and audio content, with quality and format selection, audio extraction, and playlist support. Please only download content you have the right to download, and respect the terms of the services you use.",
  },
];

export function Faq() {
  return (
    <section
      id="faq"
      className="relative scroll-mt-24 border-t border-white/[0.05] bg-white/[0.015] py-24 sm:py-32"
      aria-label="Frequently asked questions"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-bamber">FAQ</p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Fair questions.
          </h2>
        </Reveal>

        <Reveal delay={120}>
          <Accordion type="single" collapsible className="mt-10">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`} className="border-white/[0.08]">
                <AccordionTrigger className="text-left text-[15px] font-medium text-slate-100 hover:text-white hover:no-underline">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-slate-400">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </Reveal>
      </div>
    </section>
  );
}
