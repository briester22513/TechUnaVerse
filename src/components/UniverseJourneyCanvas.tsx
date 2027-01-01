"use client";
import dynamic from "next/dynamic";

const UniverseJourney = dynamic(() => import("./UniverseJourney"), {
  ssr: false,
  loading: () => (
    <div role="status" style={{ minHeight: "180px" }} className="p-6">Loading the interactive universe…</div>
  ),
});

export default function UniverseJourneyCanvas() {
  return <UniverseJourney />;
}
