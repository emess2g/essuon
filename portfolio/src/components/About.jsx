import React from "react";

const inputClass = "w-full border-0 border-b border-white/15 bg-transparent px-0 py-3 text-sm text-white/90 placeholder:text-white/40 focus:border-[#1A58B8] focus:outline-none";

export default function About() {
  return (
    <section className="mt-8 flex flex-col gap-5">
      <header>
        <h1 className="text-xl font-semibold text-white">About</h1>
        <div className="mt-4 space-y-3 text-sm leading-7 text-[#a1a1a1]">
          <p>
            I enjoy exploring how technology can solve practical problems, from designing and understanding computer networks to building useful web applications.
          </p>
          <p>
            My interests include network infrastructure, software development, backend systems and continuous technical learning. I value clear documentation, thoughtful problem-solving and learning by building and testing.
          </p>
          <p>
            This portfolio brings together selected projects, experiments and learning work. Feel free to get in touch about opportunities, collaboration or technology.
          </p>
        </div>
      </header>

      <div className="mt-3">
        <h2 className="mb-4 text-lg font-semibold text-white">Get in touch</h2>
        <form
          action="https://formbase.dev/s/dBB2b3ZULGWVSV8"
          method="POST"
          className="flex w-full flex-col gap-5"
        >
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">
            Name
            <input className={inputClass} type="text" name="name" autoComplete="name" placeholder="Your name" required />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">
            Email
            <input className={inputClass} type="email" name="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">
            Subject
            <input className={inputClass} type="text" name="subject" placeholder="How can I help?" required />
          </label>
          <label className="flex flex-col gap-1.5 text-sm text-[#a1a1a1]">
            Message
            <textarea className={inputClass + " min-h-32 resize-y"} name="message" placeholder="Write your message..." required />
          </label>
          <button
            className="mt-1 inline-flex h-10 w-full items-center justify-center rounded-md bg-[#212121] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#292929] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A58B8]"
            type="submit"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
