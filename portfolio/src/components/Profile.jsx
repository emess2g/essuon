import React from "react";
import img from "../assets/img.jpg";
import verifiedBadge from "../assets/verified-badge.webp";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/essuon-emmanuel-0b027a208/" },
  { label: "X", href: "https://x.com/emessCodes" },
  { label: "GitHub", href: "https://github.com/emess2g" }
];

export default function Profile() {
  return (
    <section aria-labelledby="profile-name" className="mt-6">
      <div className="flex items-center gap-4">
        <img src={img} alt="Portrait of Essuon Emmanuel" className="h-20 w-20 shrink-0 rounded-full object-cover sm:h-24 sm:w-24" />
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 id="profile-name" className="text-xl font-semibold text-white sm:text-2xl">Essuon Emmanuel</h1>
            <img src={verifiedBadge} alt="Verified profile" className="h-5 w-5 object-contain" />
          </div>
          <p className="mt-1 text-sm font-medium leading-6 text-white/75">Network Engineering · Software Development</p>
          <div className="mt-3 flex flex-wrap gap-3">
            {socialLinks.map(({ label, href }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" className="text-xs text-white/50 underline-offset-4 transition hover:text-white hover:underline">
                {label}
              </a>
            ))}
            <a href="mailto:essuonemma84@gmail.com" className="text-xs text-white/50 underline-offset-4 transition hover:text-white hover:underline">Email</a>
          </div>
        </div>
      </div>
      <p className="mt-5 max-w-xl text-sm leading-7 text-[#a1a1a1]">
        I build practical technology solutions, explore network infrastructure and develop software applications through hands-on projects. This portfolio documents what I design, build, test and learn.
      </p>
      <div className="mt-5 flex flex-wrap gap-3">
        <a href="#selected-projects" className="inline-flex h-10 items-center rounded-md bg-white px-4 text-sm font-semibold text-[#111] transition hover:bg-white/90">Explore projects</a>
        <a href="/contact" className="inline-flex h-10 items-center rounded-md border border-white/15 px-4 text-sm font-medium text-white/80 transition hover:bg-white/5">Get in touch</a>
      </div>
    </section>
  );
}
