import React from "react";

export default function Footer() {
  return (
    <footer className="mt-8 border-t border-white/15 pt-4">
      <div className="flex flex-col justify-between gap-3 text-sm text-[#a1a1a1] sm:flex-row sm:items-center">
        <p>© {new Date().getFullYear()} Essuon Emmanuel. All rights reserved.</p>
        <nav aria-label="Social links" className="flex items-center gap-4">
          <a
            href="https://www.linkedin.com/in/essuon-emmanuel-0b027a208/"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-white"
          >
            LinkedIn
          </a>
          <a
            href="https://x.com/emessCodes"
            target="_blank"
            rel="noreferrer"
            className="transition hover:text-white"
          >
            X
          </a>
          <a href="mailto:essuonemma84@gmail.com" className="transition hover:text-white">
            Email
          </a>
        </nav>
      </div>
    </footer>
  );
}
