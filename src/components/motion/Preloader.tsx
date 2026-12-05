"use client";

import { useEffect, useState } from "react";
import Typewriter from "./Typewriter";

/** Welcome screen: the title types out, then the subheading, then it fades away. */
export default function Preloader() {
  const [off, setOff] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => {
      setOff(true);
      document.documentElement.setAttribute("data-pre-done", "1");
      window.dispatchEvent(new Event("titled:pre-done"));
    }, reduce ? 900 : 3500);
    return () => clearTimeout(t);
  }, []);

  return (
    <div id="pre" className={off ? "off" : ""} aria-hidden="true">
      <div className="pre-box">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/mark.png" alt="" />
        <Typewriter as="p" text="Welcome To Titled Solar" delay={400} speed={50} className="mt-7 whitespace-nowrap font-head text-[clamp(19px,6vw,34px)] font-bold text-midnight" />
        <Typewriter as="p" text="Powering homes and businesses" delay={1800} speed={28} className="mt-3 max-w-[88vw] text-xs font-semibold uppercase tracking-widest text-orange" />
        <i />
      </div>
    </div>
  );
}
