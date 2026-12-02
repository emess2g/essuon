import React from "react";
import Reveal from "./Reveal";

export default function About() {
  return (
    <main className="mt-8">
      <Reveal>
        <header>
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">A little about me</p>
          <h1 className="mt-2 text-2xl font-semibold text-white">About</h1>
          <div className="mt-5 space-y-4 text-sm leading-7 text-[#a1a1a1]">
            <p>I enjoy exploring how technology solves practical problems, particularly through network infrastructure and software development. I learn by building, testing, documenting and improving real projects.</p>
            <p>My networking work includes Cisco Packet Tracer labs, enterprise network design, routing, switching, segmentation and troubleshooting. On the software side, I work with JavaScript, React and Python-based backend technologies.</p>
            <p>This portfolio brings together selected projects and the engineering decisions behind them. I value clear documentation, reliable implementation and being honest about what has—and has not—been tested.</p>
          </div>
        </header>
      </Reveal>
      <Reveal delay={0.08}>
        <div className="mt-8 rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <h2 className="text-lg font-semibold text-white">What I focus on</h2>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-white/65">
            <li><strong className="text-white/85">Network engineering:</strong> network design, routing, switching, security and troubleshooting.</li>
            <li><strong className="text-white/85">Software development:</strong> practical web applications, APIs and backend workflows.</li>
            <li><strong className="text-white/85">Technical growth:</strong> hands-on labs, documentation and continuous learning.</li>
          </ul>
        </div>
      </Reveal>
      <Reveal delay={0.12}><p className="mt-7 text-sm text-white/65">Interested in working together? <a href="/contact" className="text-white underline underline-offset-4 hover:text-white/75">Get in touch.</a></p></Reveal>
    </main>
  );
}
