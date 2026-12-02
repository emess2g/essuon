import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import About from "./About";
import Stack from "./Stack";
import Profile from "./Profile";
import Banner from "./Banner";
import Reveal from "./Reveal";
import { motion } from "framer-motion";
import rcc from "../assets/rcc-project.png";
import amazon from "../assets/amazon-project.png";
import forever from "../assets/forever.png";

const projects = [
  { name: "NetDocAI", category: "Networking", area: "Network Engineering · SaaS", detail: "A network configuration assurance platform for structured analysis, documentation and evidence-led findings.", stack: ["React", "FastAPI", "Python"], href: "/projects/netdocai" },
  { name: "Enterprise Network Simulation", category: "Networking", area: "Cisco Packet Tracer · Enterprise Networking", detail: "A two-site enterprise network featuring redundant routing, site-to-site VPN, layered security, centralized monitoring and dual-ISP connectivity.", stack: ["OSPF", "HSRP", "GRE/IPsec", "NAT", "ACLs"], href: "/projects/enterprise-network-simulation", img: "https://github.com/user-attachments/assets/ccba36de-85af-4c63-bc49-cfdee447b532" },
  { name: "CCNA Network Design & Implementation Lab", category: "Networking", area: "Cisco Packet Tracer · Network Design", detail: "A wired and wireless network topology focused on centralized management, secure segmentation, connectivity and scalability.", stack: ["Cisco Packet Tracer", "VLANs", "Network Design"], href: "/projects/ccna-network-lab" },
  { name: "RuralCodeCamp", category: "Software", area: "Design & Development", detail: "A digital-literacy initiative supporting young people in rural communities in Ghana.", stack: ["React", "Tailwind CSS", "JavaScript"], href: "https://ruralcodecamp.netlify.app/", img: rcc },
  { name: "Forever E-Commerce", category: "Software", area: "Frontend Development", detail: "An e-commerce frontend project exploring product presentation and core JavaScript interactions.", stack: ["JavaScript", "CSS", "HTML"], href: "https://emessbuy.netlify.app", img: forever },
  { name: "AmazonClone", category: "Software", area: "Frontend Development", detail: "A vanilla JavaScript project exploring DOM manipulation, browser storage and shipping-date interactions.", stack: ["JavaScript", "CSS", "HTML"], href: "https://emessamazon.netlify.app", img: amazon }
];

function ProjectCard({ project, index }) {
  const preview = project.img ? (
    <img src={project.img} alt={`${project.name} project preview`} loading="lazy" className="aspect-[16/9] w-full rounded-lg object-cover object-top" />
  ) : (
    <div className="flex aspect-[16/9] flex-col justify-between border border-white/5 bg-[#171717] p-5">
      <span className="text-xs tracking-widest text-white/40">PROJECT / {project.category.toUpperCase()}</span>
      <div><strong className="text-2xl font-semibold text-white">{project.name}</strong><p className="mt-2 text-sm text-white/50">Open the project case study</p></div>
      <span className="text-xs text-white/35">View project details ↗</span>
    </div>
  );
  const content = (
    <>
      <div className="overflow-hidden rounded-xl bg-[#212121]">{preview}</div>
      <div className="pt-3">
        <span className="text-xs text-[#a1a1aa]">{project.area}</span>
        <h3 className="mt-1 text-lg font-semibold text-white">{project.name}</h3>
        <p className="mt-2 text-sm leading-6 text-[#a1a1aa]">{project.detail}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5">{project.stack.map((item) => <li key={item} className="rounded-md bg-[#212121] px-2.5 py-1 text-xs text-white/75">{item}</li>)}</ul>
      </div>
    </>
  );
  const className = "block rounded-xl p-2 transition hover:bg-[#12100E] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50";
  return (
    <Reveal className="h-full" delay={(index % 2) * 0.06}>
      <motion.div whileHover={{ y: -3 }} transition={{ duration: 0.2, ease: "easeOut" }} className="h-full">
        {project.href.startsWith("/") ? <Link to={project.href} className={className}>{content}</Link> : <a href={project.href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>}
      </motion.div>
    </Reveal>
  );
}

export default function Home() {
  const [filter, setFilter] = useState("All");
  const visibleProjects = useMemo(() => filter === "All" ? projects : projects.filter((project) => project.category === filter), [filter]);

  return (
    <div>
      <Reveal><Profile /></Reveal>
      <section id="selected-projects" className="my-10 scroll-mt-6">
        <Reveal>
          <header className="mb-5 flex items-center justify-between gap-3">
            <div><p className="text-xs uppercase tracking-[0.16em] text-white/40">Selected work</p><h2 className="mt-1 text-xl font-semibold text-white">Projects</h2></div>
            <Link to="/projects" className="rounded-md bg-[#212121] px-3 py-2 text-sm text-[#a1a1aa] transition hover:bg-[#292929] hover:text-white">View all →</Link>
          </header>
          <div className="mb-5 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
            {["All", "Networking", "Software"].map((item) => <button key={item} type="button" onClick={() => setFilter(item)} aria-pressed={filter === item} className={`rounded-md border px-3 py-2 text-sm transition ${filter === item ? "border-white/25 bg-[#292929] text-white" : "border-white/10 text-white/55 hover:text-white"}`}>{item}</button>)}
          </div>
        </Reveal>
        <div className="grid gap-6 sm:grid-cols-2">{visibleProjects.map((project, index) => <ProjectCard key={project.name} project={project} index={index} />)}</div>
      </section>
      <Reveal><Stack /></Reveal>
      <Reveal><About /></Reveal>
      <Reveal><Banner /></Reveal>
    </div>
  );
}
