import React from "react";

export default function Banner() {
  return (
    <section className="mt-8 rounded-lg bg-[#191615] shadow-sm">
      <div className="space-y-2 p-6">
        <h2 className="text-xl font-semibold leading-tight text-white">Let's connect</h2>
        <p className="text-sm leading-6 text-[#a1a1a1]">
          Interested in technology, networking or software projects? Follow along or get in touch to exchange ideas and discuss opportunities.
        </p>
      </div>
      <div className="flex items-center gap-3 px-6 pb-6">
        <a
          href="https://x.com/emessCodes"
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-10 items-center justify-center rounded-md bg-[#212121] px-4 text-sm font-medium text-white transition hover:bg-[#292929]"
        >
          Follow on X ↗
        </a>
        <a
          href="mailto:essuonemma84@gmail.com"
          className="inline-flex h-10 items-center justify-center rounded-md border border-white/15 px-4 text-sm font-medium text-white/80 transition hover:bg-white/5"
        >
          Send an email
        </a>
      </div>
    </section>
  );
}
