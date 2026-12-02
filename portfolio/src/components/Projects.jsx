import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import rcc from "../assets/rcc-project.png";
import amazon from "../assets/amazon-project.png";
import forever from "../assets/forever.png";

const groups = [
  { title: "Networking Projects", description: "Network design, configuration and assurance work.", items: [
    { name: "NetDocAI", detail: "Network configuration assurance and evidence-led documentation.", tags: ["React", "FastAPI", "Python"], href: "/projects/netdocai", label: "Network Engineering · SaaS" },
    { name: "Enterprise Network Simulation", detail: "A two-site enterprise network featuring redundant routing, site-to-site VPN, layered security, centralized monitoring and dual-ISP connectivity.", tags: ["OSPF", "HSRP", "GRE/IPsec", "NAT", "ACLs"], href: "/projects/enterprise-network-simulation", img: "https://github.com/user-attachments/assets/ccba36de-85af-4c63-bc49-cfdee447b532", label: "Cisco Packet Tracer · Enterprise Networking" },
    { name: "CCNA Network Design & Implementation Lab", detail: "A wired and wireless Packet Tracer topology focused on centralized management, secure segmentation, connectivity and scalability.", tags: ["Cisco Packet Tracer", "VLANs", "Network Design"], href: "/projects/ccna-network-lab", label: "Cisco Packet Tracer · Network Design" }
  ]},
  { title: "Software Projects", description: "Frontend development and practical web application work.", items: [
    { name: "RuralCodeCamp", detail: "A digital-literacy initiative supporting young people in rural communities in Ghana.", tags: ["React", "Tailwind CSS", "JavaScript"], href: "https://ruralcodecamp.netlify.app/", img: rcc, label: "Design & Development" },
    { name: "Forever E-Commerce", detail: "An e-commerce frontend project exploring product presentation and JavaScript interactions.", tags: ["JavaScript", "CSS", "HTML"], href: "https://emessbuy.netlify.app", img: forever, label: "Frontend Development" },
    { name: "AmazonClone", detail: "A vanilla JavaScript project exploring DOM manipulation, browser storage and shipping-date interactions.", tags: ["JavaScript", "CSS", "HTML"], href: "https://emessamazon.netlify.app", img: amazon, label: "Frontend Development" }
  ]}
];

function Project({ p, index }) {
  const content = (
    <>
      <div className="overflow-hidden rounded-xl bg-[#212121]">{p.img ? <img src={p.img} alt={p.name + " project preview"} loading="lazy" className="aspect-[16/9] w-full object-cover object-top" /> : <div className="flex aspect-[16/9] flex-col justify-between bg-[#171717] p-5"><span className="text-xs tracking-widest text-white/40">PROJECT OVERVIEW</span><strong className="text-2xl text-white">{p.name === "NetDocAI" ? "NetDocAI" : "CCNA Lab"}</strong><span className="text-xs text-white/40">Open case study →</span></div>}</div>
      <div className="pt-3"><span className="text-xs text-[#a1a1aa]">{p.label}</span><h3 className="mt-1 text-lg font-semibold text-white">{p.name}</h3><p className="mt-2 text-sm leading-6 text-[#a1a1aa]">{p.detail}</p><ul className="mt-3 flex flex-wrap gap-1.5">{p.tags.map(t => <li key={t} className="rounded-md bg-[#212121] px-2.5 py-1 text-xs text-white/75">{t}</li>)}</ul></div>
    </>
  );
  return (
    <Reveal className="h-full" delay={(index % 2) * 0.06}>
      <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2, ease: "easeOut" }}>
        {p.href.startsWith("/") ? <Link to={p.href} className="block rounded-xl p-2 transition hover:bg-[#12100E]">{content}</Link> : <a href={p.href} target="_blank" rel="noopener noreferrer" className="block rounded-xl p-2 transition hover:bg-[#12100E]">{content}</a>}
      </motion.div>
    </Reveal>
  );
}

export default function Projects() {
  return (
    <main className="py-3">
      <Reveal><header className="mb-10"><h1 className="text-center text-2xl font-semibold text-white">Projects</h1><p className="mt-3 text-center text-sm text-[#a1a1aa]">A collection of networking labs and software projects.</p></header></Reveal>
      {groups.map(group => <section key={group.title} className="mb-12"><Reveal><header className="mb-5"><h2 className="text-xl font-semibold text-white">{group.title}</h2><p className="mt-1 text-sm text-[#a1a1aa]">{group.description}</p></header></Reveal><div className="grid gap-6 sm:grid-cols-2">{group.items.map((p, index) => <Project key={p.name} p={p} index={index} />)}</div></section>)}
    </main>
  );
}
