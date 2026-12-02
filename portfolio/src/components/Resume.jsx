import React from "react";
import Reveal from "./Reveal";

const skills = [
  ["Networking", "TCP/IP, OSI model, IPv4/IPv6, subnetting, switching, VLANs, inter-VLAN routing, STP, EtherChannel, static routing, OSPF and WLAN."],
  ["Network services & security", "DHCP, DNS, NAT, ACLs, port security and basic firewall concepts."],
  ["Tools", "Cisco IOS CLI, Cisco Packet Tracer, GNS3, Wireshark, ping and traceroute."],
  ["Operating systems", "Windows administration and basic Linux administration."],
  ["Additional", "Frontend development and web technologies."]
];

const projects = [
  {
    title: "Enterprise Network Design",
    platform: "Cisco Packet Tracer",
    summary: "Designed and configured a simulated multi-department enterprise network.",
    points: [
      "Created a network topology and segmented departments using VLANs.",
      "Configured inter-VLAN routing, static routes and OSPF.",
      "Configured DHCP, wireless access and ACL-based traffic controls.",
      "Tested inter-department connectivity and resolved routing and access issues."
    ]
  },
  {
    title: "Wireless LAN Deployment",
    platform: "Network Simulation",
    summary: "Built and tested a simulated WLAN for multiple user groups.",
    points: [
      "Configured WLANs and mapped wireless networks to VLANs.",
      "Configured access points and DHCP for wireless clients.",
      "Verified client connectivity and investigated connection issues."
    ]
  },
  {
    title: "Network Troubleshooting Lab",
    platform: "Cisco Packet Tracer / GNS3",
    summary: "Practised diagnosing common Layer 2 and Layer 3 faults in simulated environments.",
    points: [
      "Investigated VLAN and routing misconfigurations.",
      "Troubleshot DHCP address-allocation and connectivity issues.",
      "Used ping and traceroute to verify reachability and isolate faults."
    ]
  }
];

export default function Resume() {
  return (
    <main className="mx-auto mt-8 max-w-3xl pb-10 text-white">
      <div className="mb-8 flex flex-wrap items-start justify-between gap-4 print:hidden">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/40">Curriculum vitae</p>
          <h1 className="mt-2 text-2xl font-semibold">IT Support & Junior Network Support</h1>
        </div>
        <button type="button" onClick={() => window.print()} className="rounded-md bg-white px-4 py-2 text-sm font-semibold text-[#111] hover:bg-white/90">Print / Save as PDF</button>
      </div>

      <header className="border-b border-white/20 pb-5 print:border-slate-300">
        <h2 className="text-3xl font-bold tracking-tight">ESSUON EMMANUEL</h2>
        <p className="mt-1 text-sm font-semibold tracking-wide text-white/70 print:text-slate-700">IT SUPPORT | JUNIOR NETWORK SUPPORT</p>
        <p className="mt-3 text-sm text-white/65 print:text-slate-700">Accra, Ghana · +233 55 086 2954 · essuonemma84@gmail.com</p>
        <p className="mt-1 text-sm text-white/65 print:text-slate-700">
          <a className="underline underline-offset-4" href="https://github.com/emess2g">GitHub</a>
          {" · "}
          <a className="underline underline-offset-4" href="https://essuon.vercel.app/">Portfolio</a>
          {" · "}
          <a className="underline underline-offset-4" href="https://www.linkedin.com/in/essuon-emmanuel-0b027a208/">LinkedIn</a>
        </p>
      </header>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Professional Profile</h3>
        <p className="mt-3 text-sm leading-7 text-white/75 print:text-slate-800">Aspiring IT support and network support professional with practical experience gained through Cisco Packet Tracer and GNS3 labs. Familiar with TCP/IP, IPv4/IPv6 addressing, subnetting, VLANs, inter-VLAN routing, static routing, OSPF, DHCP, WLAN configuration and Layer 2/Layer 3 troubleshooting. Also trained in software development and frontend technologies. Currently preparing for the Cisco CCNA certification and seeking an entry-level opportunity to support users, troubleshoot technical issues and develop within an IT team.</p>
      </section></Reveal>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Core Competencies</h3>
        <ul className="mt-3 grid gap-2 text-sm text-white/75 sm:grid-cols-2 print:text-slate-800">
          {["IT support and technical troubleshooting", "Network configuration and administration", "TCP/IP, IPv4/IPv6 and subnetting", "Switching, VLANs and inter-VLAN routing", "Static routing and OSPF fundamentals", "DHCP, DNS, NAT and ACL fundamentals", "WLAN configuration and connectivity", "Windows and basic Linux administration", "Network fault isolation and documentation"].map((item) => <li key={item}>• {item}</li>)}
        </ul>
      </section></Reveal>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Technical Skills</h3>
        <div className="mt-3 space-y-3 text-sm leading-6 text-white/75 print:text-slate-800">
          {skills.map(([name, detail]) => <p key={name}><strong className="text-white print:text-slate-900">{name}:</strong> {detail}</p>)}
        </div>
      </section></Reveal>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Technical Projects</h3>
        <div className="mt-3 space-y-5">
          {projects.map((project) => (
            <article key={project.title}>
              <h4 className="text-sm font-semibold">{project.title} <span className="font-normal text-white/55 print:text-slate-600">| {project.platform}</span></h4>
              <p className="mt-1 text-sm italic text-white/65 print:text-slate-700">{project.summary}</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-6 text-white/75 print:text-slate-800">{project.points.map((point) => <li key={point}>{point}</li>)}</ul>
            </article>
          ))}
        </div>
      </section></Reveal>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Education & Training</h3>
        <ul className="mt-3 space-y-2 text-sm text-white/75 print:text-slate-800">
          <li><strong className="text-white print:text-slate-900">Central Code Coast</strong> — Software Development / Web Technologies | Jan 2023 – Feb 2024</li>
          <li><strong className="text-white print:text-slate-900">Meta Front-End Development | Coursera</strong> — Front-End Development | Apr 2023 – Jul 2023</li>
          <li><strong className="text-white print:text-slate-900">Aggrey Memorial Senior High School</strong> — Secondary Education / WASSCE | Sep 2017 – May 2020</li>
        </ul>
      </section></Reveal>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Certification</h3>
        <p className="mt-3 text-sm text-white/75 print:text-slate-800"><strong className="text-white print:text-slate-900">Cisco Certified Network Associate (CCNA) — In Progress</strong> | Currently preparing for the certification examination.</p>
      </section></Reveal>

      <Reveal><section className="mt-6">
        <h3 className="border-b border-white/20 pb-2 text-sm font-bold uppercase tracking-wider print:border-slate-300">Professional Strengths</h3>
        <p className="mt-3 text-sm leading-6 text-white/75 print:text-slate-800">Analytical problem-solving · Clear communication · Adaptability · Team collaboration · Attention to detail · Continuous learning</p>
      </section></Reveal>
    </main>
  );
}
