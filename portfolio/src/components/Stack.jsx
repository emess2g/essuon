import React from "react";

const groups = [
  {
    title: "Networking",
    items: ["Cisco Packet Tracer", "VLANs", "OSPF", "HSRP", "ACLs", "NAT", "VPNs"],
  },
  {
    title: "Development",
    items: ["JavaScript", "React", "Python", "FastAPI", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Backend & Tools",
    items: ["REST APIs", "Supabase", "PostgreSQL", "Git", "GitHub", "Vercel", "Render"],
  },
];

export default function Stack() {
  return (
    <section className="mb-8 mt-8">
      <header className="mb-5">
        <h2 className="text-xl font-semibold text-white">Technical Skills</h2>
        <p className="mt-1 text-sm text-[#a1a1a1]">Tools and technologies used across selected projects and practical labs.</p>
      </header>
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-2 text-sm font-medium text-white/75">{group.title}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item} className="rounded-md border border-white/10 bg-[#212121] px-3 py-2 text-xs text-white/75">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
