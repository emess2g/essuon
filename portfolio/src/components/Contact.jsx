import React from "react";
import Reveal from "./Reveal";

const fieldClass = "w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-sm text-white/90 placeholder:text-white/40 focus:border-white/60 focus:outline-none";

export default function Contact() {
  return (
    <main className="mt-8 pb-8">
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-white/40">Start a conversation</p>
        <h1 className="mt-2 text-2xl font-semibold text-white">Get in touch</h1>
        <p className="mt-4 max-w-xl text-sm leading-7 text-[#a1a1a1]">For opportunities, collaboration or questions about my networking and software projects, send me a message. You can also email me directly at <a className="text-white underline underline-offset-4" href="mailto:essuonemma84@gmail.com">essuonemma84@gmail.com</a>.</p>
      </Reveal>
      <Reveal delay={0.08}>
        <form action="https://formbase.dev/s/dBB2b3ZULGWVSV8" method="POST" className="mt-8 flex w-full flex-col gap-5">
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">Name<input className={fieldClass} type="text" name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">Email<input className={fieldClass} type="email" name="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">Subject<input className={fieldClass} type="text" name="subject" placeholder="What would you like to discuss?" required /></label>
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">Message<textarea className={fieldClass + " min-h-36 resize-y"} name="message" placeholder="Write your message..." required /></label>
          <button className="mt-1 inline-flex h-11 items-center justify-center rounded-md bg-white px-4 text-sm font-semibold text-[#111] transition hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60" type="submit">Send message</button>
        </form>
      </Reveal>
    </main>
  );
}
