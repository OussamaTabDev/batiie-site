import { SnailLogo } from "./logo";

/**
 * One-time load moment: the snail sits still (slow expectation)…
 * then dashes forward with its speed trails (fast surprise)…
 * and the curtain lifts onto the page.
 *
 * - Pure CSS choreography, so it plays even before hydration.
 * - Plays once per browser session (inline script + sessionStorage).
 * - Skipped entirely for prefers-reduced-motion users.
 */
export function LogoIntro() {
  return (
    <div
      id="batiie-intro"
      className="intro-overlay"
      aria-hidden="true"
      suppressHydrationWarning
    >
      <div className="intro-halo" />
      <div className="intro-snail">
        <SnailLogo size={128} />
      </div>
      {/*
        Runs synchronously during HTML parsing, before first paint:
        - repeat visitors get the overlay hidden pre-paint (no flash, no replay);
        - first visitors just get the flag stored — the CSS animation handles
          the rest and leaves the overlay hidden via animation-fill-mode.
        We hide with a class instead of removing the node so React hydration
        never recreates the element (which would replay the intro).
      */}
      <script
        dangerouslySetInnerHTML={{
          __html:
            "try{var e=document.getElementById('batiie-intro');" +
            "if(sessionStorage.getItem('batiie-intro')==='1'){e&&e.classList.add('intro-skip')}" +
            "else{sessionStorage.setItem('batiie-intro','1')}}catch(_){}",
        }}
      />
    </div>
  );
}
