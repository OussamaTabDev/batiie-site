"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { SnailLogo, Wordmark } from "./logo";
import { GithubGlyph, GITHUB_URL } from "./browser-icons";
import { LangToggle, useLang } from "./lang";
import { LinuxChooser } from "./linux-chooser";
import { useAutoDownload } from "@/hooks/batiie";

export function Nav() {
  const { t } = useLang();
  const { os, release, href } = useAutoDownload();
  const [chooserOpen, setChooserOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setScrolled(window.scrollY > 24);
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled || open
            ? "border-b border-white/[0.06] bg-[#05070e]/85 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "border-b border-transparent bg-transparent"
        }`}
      >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between px-4 transition-all duration-300 sm:px-6 ${
          scrolled ? "h-13" : "h-16"
        }`}
      >
        <a href="#top" className="group flex items-center gap-2.5" aria-label={t.nav.home}>
          <SnailLogo
            size={30}
            className="transition-[filter] duration-300 group-hover:[filter:drop-shadow(0_0_12px_rgba(254,118,0,0.55))]"
          />
          <Wordmark className="text-lg text-slate-50" />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label={t.nav.primaryNav}>
          {t.nav.links.map((label, i) => (
            <a
              key={label}
              href={["#features", "#how-it-works", "#platforms", "#privacy", "#faq"][i]}
              className="text-sm text-slate-400 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noreferrer"
            aria-label={t.nav.github}
            className="hidden h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-white/5 hover:text-white sm:flex"
          >
            <GithubGlyph className="h-[18px] w-[18px]" />
          </a>
          <a
            href={href}
            onClick={(e) => {
              if (os === "Linux") {
                e.preventDefault();
                setChooserOpen(true);
              }
            }}
            className="inline-flex h-9 items-center gap-1.5 whitespace-nowrap rounded-lg bg-borange px-3.5 text-[13px] font-semibold text-white shadow-[0_6px_24px_-6px_rgba(254,118,0,0.7)] transition-colors hover:bg-borange-strong"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            {t.nav.download}
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-white/5 hover:text-white lg:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label={t.nav.mobileNav}
          className="border-t border-white/[0.06] bg-[#05070e]/95 px-4 pb-5 pt-3 backdrop-blur-xl lg:hidden"
        >
          <ul className="flex flex-col gap-1">
            {t.nav.links.map((label, i) => (
              <li key={label}>
                <a
                  href={["#features", "#how-it-works", "#platforms", "#privacy", "#faq"][i]}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg px-3 py-2.5 text-[15px] text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-[15px] text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
              >
                GitHub
              </a>
            </li>
          </ul>
        </nav>
      )}
      </header>

      <LinuxChooser
        open={chooserOpen}
        onClose={() => setChooserOpen(false)}
        release={release}
      />
    </>
  );
}
