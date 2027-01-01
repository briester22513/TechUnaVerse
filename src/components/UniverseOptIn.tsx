"use client";
import { Component, useState, type ReactNode } from "react";
import Link from "next/link";
import UniverseJourneyCanvas from "./UniverseJourneyCanvas";

class JourneyBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? <p role="status">The interactive scene could not load. The links above remain available.</p> : this.props.children; }
}

export default function UniverseOptIn() {
  const [active, setActive] = useState(false);
  const [notice, setNotice] = useState("");
  function start() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setNotice("Your reduced-motion preference is enabled. Please use the static links instead.");
      return;
    }
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2");
      if (!gl) { setNotice("WebGL is unavailable. Explore the static links above."); return; }
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setNotice(""); setActive(true);
    } catch { setNotice("Interactive graphics are unavailable. Explore the static links above."); }
  }
  return <><section className="una-wrap py-8">
    <div className="flex flex-wrap gap-4 mb-5"><Link href="/divisions" className="inline-flex items-center min-h-[44px] underline text-white">Explore our ventures</Link><Link href="/work" className="inline-flex items-center min-h-[44px] underline text-white">Selected work</Link><Link href="/services" className="inline-flex items-center min-h-[44px] underline text-white">Services</Link><Link href="/contact" className="inline-flex items-center min-h-[44px] underline text-white">Contact</Link></div>
    <ul className="flex flex-wrap gap-4 mb-5" aria-label="Explore individual ventures">{[["techunaverse-ai","TechUnaVerse AI"],["una-studios","UNA Studios"],["una","UNA Apparel"],["builduna","BuildUNA"],["una-makers-lab","UNA Makers Lab"]].map(([slug,label]) => <li key={slug}><Link className="inline-flex items-center min-h-[44px] underline text-white" href={`/divisions/${slug}`}>{label}</Link></li>)}</ul>
    <button type="button" className="una-btn border-white" onClick={() => { if(active) setActive(false); else start(); }}>{active ? "Close interactive universe" : "Start interactive universe"}</button>
    {notice && <p role="status" className="mt-4">{notice}</p>}
  </section>{active && <JourneyBoundary><UniverseJourneyCanvas /></JourneyBoundary>}</>;
}
