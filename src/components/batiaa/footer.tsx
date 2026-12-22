import { GithubGlyph, GITHUB_URL } from "./browser-icons";
import { SnailLogo, Wordmark } from "./logo";

const NAV = [
  { label: "Features", href: "#features" },
  { label: "Download", href: "#download" },
  { label: "Privacy", href: "#privacy" },
  { label: "FAQ", href: "#faq" },
  { label: "GitHub", href: GITHUB_URL, external: true },
];

const LEGAL = ["Privacy", "License", "Credits"];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-white/[0.06] bg-[#04060b]" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
          <div>
            <a href="#top" className="flex items-center gap-2.5" aria-label="batiaa — back to top">
              <SnailLogo size={26} />
              <Wordmark className="text-base text-slate-100" />
              <span className="font-arabic text-sm text-slate-500">بطيء</span>
            </a>
            <p className="mt-2.5 text-[13px] text-slate-500">
              Slow by name. Fast by nature.
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2">
              {NAV.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...("external" in l && l.external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="inline-flex items-center gap-1.5 text-[13px] text-slate-400 transition-colors hover:text-white"
                  >
                    {l.label === "GitHub" && <GithubGlyph className="h-3.5 w-3.5" aria-hidden="true" />}
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-3 border-t border-white/[0.05] pt-6 sm:flex-row sm:items-center">
          <ul className="flex gap-5">
            {LEGAL.map((l) => (
              <li key={l}>
                <a
                  href="#top"
                  className="text-[12px] text-slate-600 transition-colors hover:text-slate-400"
                >
                  {l}
                </a>
              </li>
            ))}
          </ul>
          <p className="text-[12px] text-slate-600">© 2026 Batiaa.</p>
        </div>
      </div>
    </footer>
  );
}
