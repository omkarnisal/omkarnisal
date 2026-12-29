import React from 'react';
import Link from 'next/link';

export default function BuildingRnPage() {
  return (
    <div className="space-y-8 py-4 max-w-xl">
      <section className="space-y-2">
        <h1 className="text-xl font-bold tracking-tight text-neutral-900 font-mono">Building RN</h1>
        <p className="text-sm text-neutral-500 font-mono">what is on the bench right now.</p>
      </section>

      <hr />

      <section className="space-y-3 font-mono">
        <div className="flex justify-between items-baseline border-b border-neutral-100 pb-1">
          <h2 className="text-sm font-bold text-neutral-800">day 1 to day 100</h2>
          <span className="text-xs text-neutral-400">dec 2026 -</span>
        </div>
        <p className="text-sm text-neutral-700 leading-relaxed">
          one small electronics project a day after work. can bus, foc, buck converter,
          that kind of thing. failed on day 3 last time, lets see.
        </p>
        <div className="text-sm flex gap-4">
          <Link href="/projects" className="underline text-neutral-500 hover:text-neutral-900">[the list]</Link>
          <a href="https://x.com/gerr8rd" target="_blank" rel="noreferrer" className="underline text-neutral-500 hover:text-neutral-900">[daily posts]</a>
        </div>
      </section>

      <section className="space-y-3 font-mono">
        <div className="flex justify-between items-baseline border-b border-neutral-100 pb-1">
          <h2 className="text-sm font-bold text-neutral-800">Casual Sunday Ride</h2>
          <span className="text-xs text-neutral-400">ACTIVE</span>
        </div>
        <p className="text-sm text-neutral-700 leading-relaxed">
          bike game in the browser. anime style now, real 3d bike, fps first.
          town to beach to ghat to snow, and a moon portal because why not.
        </p>
        <a href="https://omkarnisal.github.io/Embedded-Projects/casual-sunday-ride/" target="_blank" rel="noreferrer" className="text-sm underline text-neutral-500 hover:text-neutral-900">[play]</a>
      </section>

      <section className="space-y-3 font-mono">
        <div className="flex justify-between items-baseline border-b border-neutral-100 pb-1">
          <h2 className="text-sm font-bold text-neutral-800">AI Desk Companion</h2>
          <span className="text-xs text-neutral-400">ACTIVE BUILD</span>
        </div>
        <p className="text-sm text-neutral-700 leading-relaxed">
          desk robot thing. real-time io on the mcu, heavy inference split off it,
          so voice replies dont take forever.
        </p>
        <div className="pt-1 text-sm">
          <Link href="/building-rn/ai-desk-companion" className="underline text-neutral-500 hover:text-neutral-900">
            [blueprint]
          </Link>
        </div>
      </section>
    </div>
  );
}
