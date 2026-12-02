import React from "react";
import { NavLink } from "react-router-dom";

const links = [
  { title: "Home", path: "/" },
  { title: "About", path: "/about" },
  { title: "Projects", path: "/projects" },
  { title: "Resume", path: "/resume" },
  { title: "Contact", path: "/contact" }
];

export default function Navbar() {
  return (
    <nav aria-label="Main navigation" className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
      <NavLink to="/" aria-label="Essuon Emmanuel home" className="text-sm font-semibold tracking-wide text-white">
        EE<span className="text-white/40">.</span>
      </NavLink>
      <div className="flex flex-wrap items-center gap-1 sm:gap-2">
        {links.map(({ title, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            className={({ isActive }) =>
              `rounded-md px-3 py-2 text-xs transition sm:text-sm ${isActive ? "bg-white/10 text-white" : "text-white/55 hover:bg-white/5 hover:text-white"}`
            }
          >
            {title}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
