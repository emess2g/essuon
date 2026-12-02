import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import About from "./components/About";
import Contact from "./components/Contact";
import Home from "./components/Home";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Projects from "./components/Projects";
import Resume from "./components/Resume";
import NetDocAI from "./components/NetDocAI";
import CCNANetworkLab from "./components/CCNANetworkLab";
import EnterpriseNetworkSimulation from "./components/EnterpriseNetworkSimulation";

const pageMeta = {
  "/": ["Essuon Emmanuel | Network Engineering & Software Projects", "Explore practical network engineering, Cisco Packet Tracer labs and software projects by Essuon Emmanuel."],
  "/about": ["About | Essuon Emmanuel", "Learn about Essuon Emmanuel's interests in network engineering, software development and practical technology projects."],
  "/contact": ["Contact | Essuon Emmanuel", "Get in touch with Essuon Emmanuel about technology, networking, software projects and opportunities."],
  "/resume": ["Resume | Essuon Emmanuel", "IT Support and Junior Network Support CV for Essuon Emmanuel."],
  "/projects": ["Projects | Essuon Emmanuel", "Explore network engineering case studies, enterprise network simulations and software development projects."],
  "/projects/netdocai": ["NetDocAI Case Study | Essuon Emmanuel", "A case study of NetDocAI, a network configuration assurance and documentation platform."],
  "/projects/ccna-network-lab": ["CCNA Network Lab | Essuon Emmanuel", "A practical Cisco Packet Tracer network design and implementation lab."],
  "/projects/enterprise-network-simulation": ["Enterprise Network Simulation | Essuon Emmanuel", "A two-site enterprise network simulation using routing, redundancy, VPN and security technologies."]
};

function RouteMetadata() {
  const { pathname } = useLocation();
  useEffect(() => {
    const [title, description] = pageMeta[pathname] || pageMeta["/"];
    document.title = title;
    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement("meta");
      descriptionTag.name = "description";
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.content = description;
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = `https://essuon.vercel.app${pathname === "/" ? "/" : pathname}`;
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <div className="min-h-screen bg-[#0B0A09] print:bg-white">
      <div className="mx-auto max-w-2xl px-4 pb-8 pt-4 print:max-w-none print:px-0 print:py-0" id="main-content">
        <RouteMetadata />
        <div className="print:hidden"><Navbar /></div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/netdocai" element={<NetDocAI />} />
          <Route path="/projects/ccna-network-lab" element={<CCNANetworkLab />} />
          <Route path="/projects/enterprise-network-simulation" element={<EnterpriseNetworkSimulation />} />
        </Routes>
        <div className="print:hidden"><Footer /></div>
      </div>
    </div>
  );
}
