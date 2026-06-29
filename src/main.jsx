import React, { useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import logoUrl from "../images/logo.png";
import dashboardImg from "../images/1012324822498854605.jpg";
import boardImg from "../images/1077697385836599187.jpg";
import embeddedImg from "../images/1084312047810595964.jpg";
import siliconCityImg from "../images/1139903355715238131.jpg";
import dataChipImg from "../images/1151514198495470483.jpg";
import securityImg from "../images/459367230764116387.jpg";
import visionImg from "../images/891290582523669965.jpg";
import chipCoreImg from "../images/905153225113498034.jpg";
import connectedImg from "../images/https___pin_it_2sy6f422d.jpg";
import thermometerImg from "../images/novelthermometer.jpg";
import teamDiscussionImg from "../images/teamdiscussion1.jpg";
import globalTeamImg from "../images/teamdiscussion2.jpg";
import "./styles.css";

const routes = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About Us" },
  { path: "/semicon-services", label: "Semicon Services" },
  { path: "/embedded-services", label: "Embedded Services" },
  { path: "/contact", label: "Contact" }
];

const worlds = [
  {
    tag: "RTL",
    title: "Logic written like city law",
    body: "Clean digital architecture, synthesizable RTL, low-power intent, and integration discipline for SoCs that need to behave predictably at scale.",
    image: boardImg
  },
  {
    tag: "VERIFY",
    title: "Simulated futures before silicon exists",
    body: "UVM environments, assertions, coverage strategy, regressions, and debug flows that expose failure paths while they are still affordable to change.",
    image: dashboardImg
  },
  {
    tag: "DFT",
    title: "Test corridors through the silicon maze",
    body: "Scan, ATPG, BIST, JTAG, fault simulation, and coverage planning for chips that can be inspected, trusted, and manufactured.",
    image: dataChipImg
  },
  {
    tag: "GDSII",
    title: "A skyline compressed into a die",
    body: "Floorplanning, place and route, CTS, routing closure, STA, DRC, LVS, and physical signoff shaped around timing, power, and yield.",
    image: siliconCityImg
  }
];

const semiconWorlds = [
  ["ASIC Realms", "Architecture, microarchitecture, RTL, SoC integration, CDC, lint, UPF, synthesis, and implementation readiness.", chipCoreImg],
  ["Verification Oracles", "SystemVerilog, UVM, ABV, simulation plans, coverage closure, and regression worlds that stress the design before tapeout.", dashboardImg],
  ["DFT Gateways", "Production test paths, scan strategy, ATPG, BIST, JTAG, fault models, vector generation, and manufacturability checks.", dataChipImg],
  ["Physical Cities", "RTL-to-GDSII flow, floorplans, clock networks, timing closure, routing, extraction, and signoff for complex silicon geography.", siliconCityImg]
];

const embeddedWorlds = [
  ["Signal Theatre", "Audio, video, camera, encoding, image processing, real-time streaming, and multimedia pipelines for expressive devices.", embeddedImg],
  ["Vehicle Intelligence", "AUTOSAR-aware development, ADAS support, infotainment, telematics, EV software, and safety-oriented embedded workflows.", connectedImg],
  ["Wireless Atmosphere", "5G, LTE Advanced, Wi-Fi, BLE, RF systems, IoT connectivity, protocol stacks, and reliable data movement.", boardImg],
  ["Sensor Mythology", "Edge AI, sensor fusion, IoT analytics, device management, LoRaWAN, NB-IoT, and field-ready intelligence.", thermometerImg]
];

const codexSteps = [
  "Specification",
  "Architecture",
  "RTL and firmware",
  "Verification",
  "Physical closure",
  "Prototype validation",
  "Production readiness"
];

function navigate(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function Link({ to, children, className, current }) {
  return (
    <a
      href={to}
      className={className}
      aria-current={current ? "page" : undefined}
      onClick={(event) => {
        event.preventDefault();
        navigate(to);
      }}
    >
      {children}
    </a>
  );
}

function Header({ currentPath }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [currentPath]);

  return (
    <header className="site-header">
      <Link to="/" className="brand">
        <img src={logoUrl} alt="Global Semicon Services logo" />
      </Link>
      <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((value) => !value)}>
        <span></span><span></span><span></span>
      </button>
      <nav id="site-nav" className={`site-nav${open ? " is-open" : ""}`} aria-label="Primary navigation">
        {routes.map((route) => (
          <Link key={route.path} to={route.path} current={currentPath === route.path}>
            {route.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div>
        <img src={logoUrl} alt="Global Semicon Services logo" />
        <p>Silicon design, embedded intelligence, and secure engineering delivery for teams building the next machine civilization.</p>
      </div>
      <nav aria-label="Footer navigation">
        {routes.map((route) => <Link key={route.path} to={route.path}>{route.label === "Contact" ? "Contact Us" : route.label}</Link>)}
      </nav>
      <div>
        <h3>Signal</h3>
        <a href="mailto:info@globalsemiconservices.com">info@globalsemiconservices.com</a>
        <p className="copyright">© 2026 Global Semicon Services. All rights reserved.</p>
      </div>
    </footer>
  );
}

function Reveal({ children, className = "", as: Tag = "div", ...props }) {
  return <Tag className={`reveal ${className}`.trim()} {...props}>{children}</Tag>;
}

function Eyebrow({ children }) {
  return <p className="eyebrow">{children}</p>;
}

function PageHero({ eyebrow, title, body, image }) {
  return (
    <section className="page-hero" style={{ "--scene": `url(${image})` }}>
      <Reveal className="page-hero-inner">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{body}</p>
      </Reveal>
    </section>
  );
}

function SceneCard({ item, large = false }) {
  const [tag, title, body, image] = Array.isArray(item)
    ? [undefined, item[0], item[1], item[2]]
    : [item.tag, item.title, item.body, item.image];

  return (
    <article className={`scene-card reveal${large ? " large" : ""}`}>
      <img src={image} alt="" loading="lazy" />
      <div>
        {tag && <span>{tag}</span>}
        <h3>{title}</h3>
        <p>{body}</p>
      </div>
    </article>
  );
}

function SceneGrid({ items, large = false }) {
  return (
    <div className={`scene-grid${large ? " large" : ""}`}>
      {items.map((item) => <SceneCard key={Array.isArray(item) ? item[0] : item.title} item={item} large={large} />)}
    </div>
  );
}

function VisualStatement({ eyebrow, title, body, image, reverse = false, children }) {
  return (
    <section className={`visual-statement${reverse ? " reverse" : ""}`}>
      <Reveal className="statement-image">
        <img src={image} alt="" loading="lazy" />
      </Reveal>
      <Reveal className="statement-copy">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
        <p>{body}</p>
        {children}
      </Reveal>
    </section>
  );
}

function Home() {
  return (
    <>
      <section className="hero" style={{ "--scene": `url(${siliconCityImg})` }}>
        <div className="hero-image" aria-hidden="true"></div>
        <div className="hero-shade"></div>
        <Reveal className="hero-content">
          <Eyebrow>Semiconductor futures lab</Eyebrow>
          <h1>Where silicon cities learn to think.</h1>
          <p>Global Semicon Services builds the hidden architecture behind intelligent products: chip logic, verification worlds, physical implementation, embedded software, and secure collaboration systems.</p>
        </Reveal>
        <Reveal className="hero-rail">
          <div className="hero-actions">
            <Link className="button primary" to="/semicon-services">Enter Silicon Stack</Link>
            <Link className="button secondary" to="/embedded-services">Embedded Worlds</Link>
          </div>
          <div className="orbit-panel">
            <div><strong>RTL</strong><span>Machine logic</span></div>
            <div><strong>DFT</strong><span>Trust pathways</span></div>
            <div><strong>GDSII</strong><span>Physical cities</span></div>
            <div><strong>FW</strong><span>Device behavior</span></div>
          </div>
        </Reveal>
      </section>

      <VisualStatement
        eyebrow="The council layer"
        title="Engineering teams gathered around one luminous system."
        body="The imagery is the model: architects, verification leads, layout engineers, and firmware teams sitting around the same glowing problem. We turn scattered design intent into one governed technical universe."
        image={teamDiscussionImg}
      >
        <Link className="text-link" to="/about">Meet the operating model</Link>
      </VisualStatement>

      <section className="chapter">
        <Reveal className="chapter-heading">
          <Eyebrow>Four worlds of delivery</Eyebrow>
          <h2>Each service is a region in the same silicon civilization.</h2>
        </Reveal>
        <SceneGrid items={worlds} />
      </section>

      <section className="cinema-band" style={{ "--scene": `url(${chipCoreImg})` }}>
        <Reveal className="cinema-copy">
          <Eyebrow>Lifecycle city</Eyebrow>
          <h2>From first law to final mask, the chip becomes a mapped world.</h2>
          <p>Specifications become neighborhoods, interfaces become transit lines, timing closure becomes traffic control, and test strategy becomes the civic infrastructure that keeps the silicon alive after release.</p>
        </Reveal>
      </section>

      <VisualStatement
        eyebrow="Talent forge"
        title="Training that feels like entering mission control."
        body="Our learning paths use the same mental model as real delivery: observe the system, isolate the signal, close the loop, and move the design closer to production."
        image={dashboardImg}
        reverse
      >
        <div className="codex-steps">
          {codexSteps.map((step) => <span key={step}>{step}</span>)}
        </div>
      </VisualStatement>
    </>
  );
}

function About() {
  return (
    <>
      <PageHero
        eyebrow="About the studio"
        title="A global engineering council for silicon-era products."
        body="We pair disciplined semiconductor execution with the visual imagination of future systems: secure, connected, intelligent, and production-ready."
        image={globalTeamImg}
      />
      <VisualStatement
        eyebrow="Trust architecture"
        title="Security is not a paragraph. It is part of the world design."
        body="Access control, confidentiality, milestone clarity, and quality ownership are built into the engagement from the beginning, so customer teams can collaborate without losing command of sensitive work."
        image={securityImg}
      />
      <section className="chapter tight">
        <Reveal className="chapter-heading">
          <Eyebrow>Why teams choose us</Eyebrow>
          <h2>Built for difficult programs that need calm execution.</h2>
        </Reveal>
        <div className="signal-grid">
          {[
            ["Continuity", "One delivery language across architecture, RTL, physical design, embedded systems, and validation."],
            ["Visibility", "Progress reporting, milestone reviews, and evidence-driven communication."],
            ["Specialists", "Engineers across digital, analog, DFT, FPGA, back-end, firmware, and connected systems."],
            ["Flexibility", "Support models aligned to roadmap pressure, project stage, and time-zone reality."]
          ].map(([title, body]) => <Reveal key={title} className="signal-tile"><strong>{title}</strong><span>{body}</span></Reveal>)}
        </div>
      </section>
      <section className="cinema-band" style={{ "--scene": `url(${visionImg})` }}>
        <Reveal className="cinema-copy">
          <Eyebrow>Vision systems</Eyebrow>
          <h2>We help teams see the design before the design can fail.</h2>
          <p>That means planning, verification, physical awareness, and validation discipline long before the prototype becomes expensive.</p>
          <Link className="button primary" to="/contact">Open a Project Signal</Link>
        </Reveal>
      </section>
    </>
  );
}

function SemiconServices() {
  return (
    <>
      <PageHero
        eyebrow="Silicon domains"
        title="ASIC, FPGA, DFT, verification, and physical design as one cinematic stack."
        body="The chip is treated like a living map: logic, clocks, tests, memories, interfaces, power intent, and signoff routes all need one coherent geography."
        image={dataChipImg}
      />
      <section className="chapter">
        <Reveal className="chapter-heading">
          <Eyebrow>Semicon services</Eyebrow>
          <h2>Specialized workstreams with one delivery atmosphere.</h2>
        </Reveal>
        <SceneGrid items={semiconWorlds} large />
      </section>
      <VisualStatement
        eyebrow="Physical imagination"
        title="A floorplan is a city plan with electricity as weather."
        body="We support the full physical-design journey: floorplanning, placement, CTS, routing, STA, DRC, LVS, extraction, low-power checks, and signoff closure."
        image={siliconCityImg}
        reverse
      />
    </>
  );
}

function EmbeddedServices() {
  return (
    <>
      <PageHero
        eyebrow="Embedded mythos"
        title="Firmware and systems for connected machines with a pulse."
        body="Embedded work is where silicon begins to act in the world: sensing, streaming, communicating, deciding, updating, and surviving real environments."
        image={embeddedImg}
      />
      <section className="chapter">
        <Reveal className="chapter-heading">
          <Eyebrow>Embedded services</Eyebrow>
        </Reveal>
        <SceneGrid items={embeddedWorlds} large />
      </section>
      <section className="cinema-band" style={{ "--scene": `url(${connectedImg})` }}>
        <Reveal className="cinema-copy">
          <Eyebrow>Connected systems</Eyebrow>
          <h2>Vehicles, sensors, networks, and products speaking in one protocol sky.</h2>
          <p>We combine SoC awareness, firmware craft, wireless knowledge, multimedia pipelines, and validation habits for devices that must operate beyond the lab.</p>
          <Link className="button primary" to="/contact">Discuss an Embedded Program</Link>
        </Reveal>
      </section>
    </>
  );
}

function Contact() {
  return (
    <>
      <PageHero
        eyebrow="Open a signal"
        title="Bring us the map of your next machine."
        body="Send the problem shape: chip stage, embedded target, verification need, tool flow, timeline, or team gap. We will respond with a practical engineering path."
        image={teamDiscussionImg}
      />
      <section className="contact-stage">
        <Reveal className="contact-visual">
          <img src={globalTeamImg} alt="" loading="lazy" />
          <div>
            <Eyebrow>Signal room</Eyebrow>
            <h2>Start with a focused brief.</h2>
            <p>We are best when the question is hard, technical, and tied to delivery.</p>
            <a className="contact-mail" href="mailto:info@globalsemiconservices.com">info@globalsemiconservices.com</a>
          </div>
        </Reveal>
        <Reveal as="form" className="contact-form" action="mailto:info@globalsemiconservices.com" method="post" encType="text/plain">
          <label>Name<input name="name" type="text" autoComplete="name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" required /></label>
          <label>Interest<select name="interest" required defaultValue=""><option value="">Select one</option><option>Semicon Services</option><option>Embedded Services</option><option>Training Programs</option><option>Partnership</option></select></label>
          <label>Message<textarea name="message" rows="6" required></textarea></label>
          <button className="button primary" type="submit">Send Message</button>
        </Reveal>
      </section>
    </>
  );
}

function App() {
  const [path, setPath] = useState(() => window.location.pathname.replace(/\/$/, "") || "/");
  const pages = useMemo(() => ({
    "/": <Home />,
    "/about": <About />,
    "/semicon-services": <SemiconServices />,
    "/embedded-services": <EmbeddedServices />,
    "/contact": <Contact />
  }), []);

  useEffect(() => {
    const handleRoute = () => setPath(window.location.pathname.replace(/\/$/, "") || "/");
    window.addEventListener("popstate", handleRoute);
    return () => window.removeEventListener("popstate", handleRoute);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      revealItems.forEach((item) => item.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.16 });

    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [path]);

  const currentPath = pages[path] ? path : "/";

  return (
    <>
      <Header currentPath={currentPath} />
      <main>{pages[path] || <Home />}</main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
