import { useState, useEffect, useRef } from "react";

const skills = {
  Languages: ["Python", "Java", "C", "SQL", "JavaScript"],
  "ML / AI": ["TensorFlow", "PyTorch", "Scikit-learn", "OpenCV", "BERT"],
  "Web & APIs": ["ReactJS", "Flask", "FastAPI", "REST APIs", "HTML5", "CSS3"],
  "Databases & Tools": ["MongoDB", "Firebase", "Git", "Docker"],
  "Core CS": ["DSA", "DBMS", "System Design"],
};

const projects = [
  {
    title: "YouTube Comment Toxicity Classifier",
    period: "Jan 2026 – Present",
    stack: "Python · BERT · FastAPI · ReactJS · Docker",
    points: [
      "Fine-tuned BERT-base on 160,000+ YouTube comments achieving 92.4% F1-score",
      "Built real-time API processing 500 comments/sec with sub-200ms latency",
    ],
    accent: "#C084FC",
    icon: "🧠",
  },
  {
    title: "3D Avatar English Bot",
    period: "Oct 2025 – Present",
    stack: "ReactJS · MongoDB · JavaScript · NLP · 3D Rendering",
    points: [
      "Built interactive 3D avatar chatbot for English learning with speech recognition & NLP",
      "Won 3rd place at Codegnan Hackathon among 20+ teams",
    ],
    accent: "#38BDF8",
    icon: "🤖",
  },
  {
    title: "GraphLock — AI Inference Localization System",
    period: "2025",
    stack: "Python · FastAPI · NetworkX · React",
    points: [
      "Built root-cause identification engine for distributed AI pipelines",
      "Reduced fault detection time from 45 to 5 minutes; led end-to-end deployment at national hackathon",
    ],
    accent: "#34D399",
    icon: "🔍",
  },
];

const certifications = [
  { title: "AWS Generative AI Internship", org: "Amazon Web Services", period: "Jan – Mar 2026" },
  { title: "Google AI/ML Virtual Internship", org: "Google for Developers", period: "Apr – Jun 2025" },
  { title: "Cloud Computing Foundations", org: "Google Cloud", period: "Feb – Mar 2025" },
  { title: "Programming in Java", org: "IIT Kharagpur · NPTEL", period: "Jul – Oct 2024" },
];

const achievements = [
  { icon: "🥉", text: "3rd place — Codegnan National Hackathon 2025 for innovative AI chatbot solution among 50+ teams" },
  { icon: "🏆", text: "Finalist — Ideathon 2025 for designing FitTrack, an AI fitness app with real-time posture correction" },
];

function useInView(ref, threshold = 0.15) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return visible;
}

function FadeIn({ children, delay = 0, style = {} }) {
  const ref = useRef(null);
  const visible = useInView(ref);
  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(28px)",
        transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function TypeWriter({ text, speed = 60 }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text]);
  return <span>{displayed}<span style={{ animation: "blink 1s infinite", opacity: displayed.length < text.length ? 1 : 0 }}>|</span></span>;
}

function SkillPill({ label, delay }) {
  const [hovered, setHovered] = useState(false);
  return (
    <span
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "inline-block",
        padding: "5px 14px",
        borderRadius: 999,
        fontSize: 13,
        fontFamily: "'DM Mono', 'Courier New', monospace",
        letterSpacing: "0.02em",
        border: hovered ? "1px solid #a78bfa" : "1px solid rgba(167,139,250,0.3)",
        background: hovered ? "rgba(167,139,250,0.12)" : "rgba(167,139,250,0.05)",
        color: hovered ? "#e9d5ff" : "#c4b5fd",
        cursor: "default",
        transition: "all 0.25s ease",
        transform: hovered ? "scale(1.06)" : "scale(1)",
      }}
    >
      {label}
    </span>
  );
}

function ProjectCard({ p, delay }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const visible = useInView(ref, 0.1);
  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: `opacity 0.65s ease ${delay}ms, transform 0.65s ease ${delay}ms`,
        background: hovered
          ? "rgba(255,255,255,0.06)"
          : "rgba(255,255,255,0.03)",
        border: `1px solid ${hovered ? p.accent + "55" : "rgba(255,255,255,0.08)"}`,
        borderRadius: 16,
        padding: "24px 28px",
        position: "relative",
        overflow: "hidden",
        cursor: "default",
        transition: "all 0.3s ease",
        boxShadow: hovered ? `0 8px 32px ${p.accent}18` : "none",
      }}
    >
      <div style={{
        position: "absolute", top: 0, left: 0, width: "100%", height: 2,
        background: hovered ? `linear-gradient(90deg, transparent, ${p.accent}, transparent)` : "transparent",
        transition: "all 0.3s",
      }} />
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 10 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 24 }}>{p.icon}</span>
          <div>
            <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600, color: "#f1f5f9", fontFamily: "'Playfair Display', Georgia, serif" }}>{p.title}</h3>
            <span style={{ fontSize: 12, color: "#64748b", fontFamily: "'DM Mono', monospace" }}>{p.period}</span>
          </div>
        </div>
      </div>
      <p style={{ margin: "8px 0 12px", fontSize: 12, color: p.accent, fontFamily: "'DM Mono', monospace", letterSpacing: "0.03em" }}>{p.stack}</p>
      <ul style={{ margin: 0, paddingLeft: 18, listStyle: "none" }}>
        {p.points.map((pt, i) => (
          <li key={i} style={{ display: "flex", gap: 8, alignItems: "flex-start", marginBottom: 6 }}>
            <span style={{ color: p.accent, marginTop: 2, flexShrink: 0 }}>▸</span>
            <span style={{ fontSize: 14, color: "#94a3b8", lineHeight: 1.6 }}>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function NavDot({ label, active, onClick }) {
  return (
    <button onClick={onClick} title={label} style={{
      width: active ? 28 : 8,
      height: 8,
      borderRadius: 999,
      border: "none",
      background: active ? "#a78bfa" : "rgba(167,139,250,0.3)",
      cursor: "pointer",
      padding: 0,
      transition: "all 0.3s ease",
    }} />
  );
}

const SECTIONS = ["hero", "about", "skills", "projects", "certifications", "achievements", "contact"];

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const sectionRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
      const offsets = SECTIONS.map(id => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 80) };
      });
      const closest = offsets.reduce((a, b) => a.top < b.top ? a : b);
      setActiveSection(closest.id);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const bg = "linear-gradient(135deg, #0a0a0f 0%, #0d0d1a 40%, #080814 100%)";

  return (
    <div style={{ background: bg, minHeight: "100vh", color: "#e2e8f0", fontFamily: "'Inter', 'Segoe UI', sans-serif", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=DM+Mono:wght@400;500&family=Inter:wght@300;400;500;600&display=swap');
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-10px)} }
        @keyframes pulse-ring { 0%{transform:scale(0.9);opacity:1} 100%{transform:scale(1.4);opacity:0} }
        @keyframes shimmer { 0%{background-position:-200% 0} 100%{background-position:200% 0} }
        @keyframes orbit { from{transform:rotate(0deg) translateX(120px) rotate(0deg)} to{transform:rotate(360deg) translateX(120px) rotate(-360deg)} }
        html { scroll-behavior: smooth; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: #0a0a0f; }
        ::-webkit-scrollbar-thumb { background: #3730a3; border-radius: 4px; }
        section { scroll-margin-top: 72px; }
      `}</style>

      {/* Ambient orbs */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, overflow: "hidden" }}>
        <div style={{ position: "absolute", top: "8%", left: "15%", width: 420, height: 420, borderRadius: "50%", background: "radial-gradient(circle, rgba(109,40,217,0.08) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", top: "45%", right: "10%", width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(56,189,248,0.06) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", bottom: "15%", left: "30%", width: 280, height: 280, borderRadius: "50%", background: "radial-gradient(circle, rgba(52,211,153,0.05) 0%, transparent 70%)" }} />
      </div>

      {/* Navbar */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        padding: "0 40px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        height: 64,
        background: scrolled ? "rgba(10,10,15,0.9)" : "transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "none",
        transition: "all 0.4s ease",
      }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 20, color: "#a78bfa", letterSpacing: "0.02em" }}>KL</span>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {["About", "Skills", "Projects", "Contact"].map(s => (
            <button key={s} onClick={() => scrollTo(s.toLowerCase())} style={{
              background: "none", border: "none", color: activeSection === s.toLowerCase() ? "#a78bfa" : "#64748b",
              fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, cursor: "pointer",
              padding: "6px 14px", borderRadius: 8,
              transition: "color 0.2s",
            }}>{s}</button>
          ))}
          <a href="mailto:likhithram06@gmail.com" style={{
            padding: "7px 18px", borderRadius: 8, fontSize: 13, fontWeight: 500,
            background: "rgba(167,139,250,0.12)", border: "1px solid rgba(167,139,250,0.3)",
            color: "#c4b5fd", textDecoration: "none", transition: "all 0.2s",
          }}>Hire me</a>
        </div>
      </nav>

      {/* Nav dots */}
      <div style={{ position: "fixed", right: 24, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 8, zIndex: 100 }}>
        {SECTIONS.map(s => <NavDot key={s} label={s} active={activeSection === s} onClick={() => scrollTo(s)} />)}
      </div>

      {/* ── HERO ── */}
      <section id="hero" style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "0 40px", position: "relative", zIndex: 1 }}>
        <div style={{ maxWidth: 800, textAlign: "center" }}>
          <div style={{ marginBottom: 20 }}>
            <span style={{
              fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase",
              color: "#a78bfa", fontFamily: "'DM Mono', monospace",
              padding: "6px 16px", border: "1px solid rgba(167,139,250,0.3)", borderRadius: 999,
            }}>
              Available for opportunities
            </span>
          </div>

          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(42px, 7vw, 80px)", fontWeight: 700,
            lineHeight: 1.1, margin: "0 0 8px",
            color: "#f8fafc",
            letterSpacing: "-0.02em",
          }}>
            Kasani Likhith
          </h1>
          <h2 style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "clamp(36px, 5.5vw, 64px)", fontWeight: 400, fontStyle: "italic",
            margin: "0 0 24px", lineHeight: 1.15,
            background: "linear-gradient(135deg, #a78bfa, #38bdf8)",
            WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          }}>
            Ram Prasad
          </h2>

          <p style={{ fontSize: 18, color: "#94a3b8", marginBottom: 8, fontWeight: 300 }}>
            <TypeWriter text="Aspiring AI/ML Engineer · Full-Stack Developer" speed={55} />
          </p>
          <p style={{ fontSize: 15, color: "#64748b", marginBottom: 40, fontFamily: "'DM Mono', monospace" }}>
            B.Tech CSE (AI & ML) · PVP Siddhartha Institute of Technology · CGPA 8.2
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => scrollTo("projects")} style={{
              padding: "13px 32px", borderRadius: 10, border: "none",
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              color: "#fff", fontSize: 15, fontWeight: 500, cursor: "pointer",
              boxShadow: "0 4px 24px rgba(124,58,237,0.35)",
              transition: "transform 0.2s, box-shadow 0.2s",
            }}
              onMouseEnter={e => { e.target.style.transform = "scale(1.04)"; e.target.style.boxShadow = "0 6px 32px rgba(124,58,237,0.5)"; }}
              onMouseLeave={e => { e.target.style.transform = "scale(1)"; e.target.style.boxShadow = "0 4px 24px rgba(124,58,237,0.35)"; }}
            >
              View Projects
            </button>
            <a href="mailto:likhithram06@gmail.com" style={{
              padding: "13px 32px", borderRadius: 10,
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#e2e8f0", fontSize: 15, fontWeight: 500, textDecoration: "none",
              background: "rgba(255,255,255,0.04)",
              transition: "all 0.2s",
              display: "inline-block",
            }}
              onMouseEnter={e => { e.target.style.background = "rgba(255,255,255,0.08)"; }}
              onMouseLeave={e => { e.target.style.background = "rgba(255,255,255,0.04)"; }}
            >
              Contact Me
            </a>
          </div>

          <div style={{ display: "flex", gap: 24, justifyContent: "center", marginTop: 56 }}>
            {[
              { label: "CGPA", value: "8.2" },
              { label: "Projects", value: "3+" },
              { label: "Internships", value: "2" },
              { label: "Hackathons", value: "Top 3" },
            ].map((s, i) => (
              <div key={i} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 24, fontWeight: 700, color: "#a78bfa", fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#475569", letterSpacing: "0.12em", textTransform: "uppercase", fontFamily: "'DM Mono', monospace" }}>{s.label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 64, animation: "float 3s ease-in-out infinite" }}>
            <svg width="24" height="32" viewBox="0 0 24 32" fill="none" style={{ opacity: 0.4 }}>
              <rect x="8" y="0" width="8" height="20" rx="4" fill="#a78bfa" />
              <polygon points="0,18 12,32 24,18" fill="#a78bfa" />
            </svg>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 48 }}>
            <div style={{ width: 32, height: 2, background: "#7c3aed" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#7c3aed", fontFamily: "'DM Mono', monospace" }}>01 · About</span>
          </div>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <FadeIn delay={100}>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 4vw, 48px)", fontWeight: 700, lineHeight: 1.2, margin: "0 0 24px", color: "#f1f5f9" }}>
              Building intelligent<br /><em style={{ color: "#a78bfa" }}>real-world</em> systems
            </h2>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#94a3b8", marginBottom: 20 }}>
              I'm a B.Tech CSE (AI & ML) student at PVP Siddhartha Institute of Technology, Vijayawada, passionate about crafting intelligent solutions at the intersection of deep learning, full-stack development, and scalable API design.
            </p>
            <p style={{ fontSize: 16, lineHeight: 1.8, color: "#94a3b8" }}>
              From fine-tuning BERT models to deploying distributed AI pipelines, I thrive in turning complex ideas into production-grade systems — with hands-on internship experience at both <span style={{ color: "#c4b5fd" }}>AWS</span> and <span style={{ color: "#38bdf8" }}>Google</span>.
            </p>
          </FadeIn>

          <FadeIn delay={200}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {[
                { icon: "🎓", title: "Education", desc: "B.Tech CSE (AI & ML)\n2023 – 2027" },
                { icon: "📍", title: "Location", desc: "Vijayawada\nAndhra Pradesh, India" },
                { icon: "📧", title: "Email", desc: "likhithram06\n@gmail.com" },
                { icon: "📱", title: "Phone", desc: "+91 9700238000" },
              ].map((item, i) => (
                <div key={i} style={{
                  padding: "20px", borderRadius: 12,
                  background: "rgba(255,255,255,0.03)",
                  border: "1px solid rgba(255,255,255,0.07)",
                  transition: "all 0.3s",
                }}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
                  <div style={{ fontSize: 12, color: "#a78bfa", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 4 }}>{item.title}</div>
                  <div style={{ fontSize: 13, color: "#94a3b8", whiteSpace: "pre-line", lineHeight: 1.5 }}>{item.desc}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: "#38bdf8" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#38bdf8", fontFamily: "'DM Mono', monospace" }}>02 · Skills</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700, margin: "0 0 48px", color: "#f1f5f9" }}>
            Technical Arsenal
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          {Object.entries(skills).map(([cat, items], ci) => (
            <FadeIn key={cat} delay={ci * 80}>
              <div style={{ display: "flex", gap: 24, alignItems: "flex-start" }}>
                <div style={{
                  minWidth: 140, paddingTop: 4,
                  fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase",
                  color: "#475569", fontFamily: "'DM Mono', monospace",
                }}>
                  {cat}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {items.map((sk, si) => <SkillPill key={sk} label={sk} delay={si * 40} />)}
                </div>
              </div>
              {ci < Object.keys(skills).length - 1 && <div style={{ marginTop: 24, height: 1, background: "rgba(255,255,255,0.04)" }} />}
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: "#34d399" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#34d399", fontFamily: "'DM Mono', monospace" }}>03 · Projects</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700, margin: "0 0 48px", color: "#f1f5f9" }}>
            Work that matters
          </h2>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 20 }}>
          {projects.map((p, i) => <ProjectCard key={i} p={p} delay={i * 120} />)}
        </div>
      </section>

      {/* ── CERTIFICATIONS ── */}
      <section id="certifications" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: "#f59e0b" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#f59e0b", fontFamily: "'DM Mono', monospace" }}>04 · Certifications</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700, margin: "0 0 48px", color: "#f1f5f9" }}>
            Credentials & Internships
          </h2>
        </FadeIn>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
          {certifications.map((c, i) => (
            <FadeIn key={i} delay={i * 100}>
              <div style={{
                padding: "22px 24px",
                borderRadius: 14,
                background: "rgba(255,255,255,0.03)",
                border: "1px solid rgba(245,158,11,0.2)",
                position: "relative",
                overflow: "hidden",
              }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, #f59e0b, transparent)" }} />
                <div style={{ fontSize: 11, color: "#f59e0b", fontFamily: "'DM Mono', monospace", marginBottom: 8, letterSpacing: "0.1em" }}>{c.period}</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#f1f5f9", marginBottom: 4, lineHeight: 1.4 }}>{c.title}</div>
                <div style={{ fontSize: 13, color: "#64748b" }}>{c.org}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── ACHIEVEMENTS ── */}
      <section id="achievements" style={{ padding: "100px 40px", maxWidth: 1100, margin: "0 auto", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: "#f472b6" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#f472b6", fontFamily: "'DM Mono', monospace" }}>05 · Achievements</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(28px, 3.5vw, 42px)", fontWeight: 700, margin: "0 0 48px", color: "#f1f5f9" }}>
            Recognition
          </h2>
        </FadeIn>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {achievements.map((a, i) => (
            <FadeIn key={i} delay={i * 120}>
              <div style={{
                display: "flex", gap: 20, alignItems: "flex-start",
                padding: "22px 28px", borderRadius: 14,
                background: "rgba(244,114,182,0.04)",
                border: "1px solid rgba(244,114,182,0.15)",
              }}>
                <span style={{ fontSize: 32, flexShrink: 0 }}>{a.icon}</span>
                <p style={{ margin: 0, fontSize: 16, color: "#cbd5e1", lineHeight: 1.7 }}>{a.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "100px 40px 120px", maxWidth: 700, margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <FadeIn>
          <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
            <div style={{ width: 32, height: 2, background: "#a78bfa" }} />
            <span style={{ fontSize: 12, letterSpacing: "0.2em", textTransform: "uppercase", color: "#a78bfa", fontFamily: "'DM Mono', monospace" }}>06 · Contact</span>
            <div style={{ width: 32, height: 2, background: "#a78bfa" }} />
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(32px, 5vw, 56px)", fontWeight: 700, margin: "0 0 20px", color: "#f1f5f9", lineHeight: 1.15 }}>
            Let's build something<br /><em style={{ color: "#a78bfa" }}>extraordinary</em>
          </h2>
          <p style={{ fontSize: 17, color: "#64748b", marginBottom: 40, lineHeight: 1.7 }}>
            Open to internships, full-time roles, and exciting collaborations in AI/ML and full-stack engineering.
          </p>

          <div style={{ display: "flex", gap: 16, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="mailto:likhithram06@gmail.com" style={{
              padding: "14px 32px", borderRadius: 10, fontSize: 15, fontWeight: 500,
              background: "linear-gradient(135deg, #7c3aed, #4f46e5)",
              color: "#fff", textDecoration: "none",
              boxShadow: "0 4px 24px rgba(124,58,237,0.35)",
              transition: "all 0.2s",
            }}>likhithram06@gmail.com</a>
            <a href="tel:+919700238000" style={{
              padding: "14px 32px", borderRadius: 10, fontSize: 15, fontWeight: 500,
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              color: "#e2e8f0", textDecoration: "none",
              transition: "all 0.2s",
            }}>+91 9700238000</a>
          </div>

          <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 40 }}>
            {["LinkedIn", "GitHub", "LeetCode", "CodeChef"].map((platform) => (
              <span key={platform} style={{
                fontSize: 13, color: "#475569", fontFamily: "'DM Mono', monospace",
                cursor: "default", transition: "color 0.2s",
              }}
                onMouseEnter={e => e.target.style.color = "#a78bfa"}
                onMouseLeave={e => e.target.style.color = "#475569"}
              >{platform}</span>
            ))}
          </div>
        </FadeIn>
      </section>

      {/* Footer */}
      <footer style={{ textAlign: "center", padding: "24px 40px 32px", borderTop: "1px solid rgba(255,255,255,0.05)", position: "relative", zIndex: 1 }}>
        <p style={{ margin: 0, fontSize: 12, color: "#334155", fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em" }}>
          © 2025 Kasani Likhith Ram Prasad · Vijayawada, Andhra Pradesh
        </p>
      </footer>
    </div>
  );
}
