import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useTransform,
  useScroll,
  useInView,
} from "framer-motion";
import { ArrowRight, Sparkles, Layers, Rocket, Check, Zap, Hexagon } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

// ── Network Node visual ──────────────────────────────────
function NodeGraph() {
  const nodes = [
    { x: 250, y: 60 },
    { x: 420, y: 150 },
    { x: 440, y: 330 },
    { x: 280, y: 430 },
    { x: 80, y: 350 },
    { x: 60, y: 150 },
    { x: 250, y: 250 },
  ];
  const edges = [[0,1],[1,2],[2,3],[3,4],[4,5],[5,0],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6]];

  return (
    <svg viewBox="0 0 500 500" className="w-full h-full">
      <defs>
        <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#3366ff" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#3366ff" stopOpacity="0" />
        </radialGradient>
        <filter id="blurGlow">
          <feGaussianBlur stdDeviation="4" />
          <feMerge><feMergeNode /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* Background blur glow */}
      <circle cx="250" cy="250" r="180" fill="url(#nodeGlow)" opacity="0.5">
        <animate attributeName="r" values="180;200;180" dur="5s" repeatCount="indefinite" />
      </circle>

      {/* Edges */}
      {edges.map(([a,b], i) => (
        <motion.line
          key={`${a}-${b}`}
          x1={nodes[a].x} y1={nodes[a].y}
          x2={nodes[b].x} y2={nodes[b].y}
          stroke="#3366ff"
          strokeWidth="1"
          opacity="0.2"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0.1, 0.35, 0.1] }}
          transition={{ duration: 3, delay: i * 0.12, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}

      {/* Nodes */}
      {nodes.map((n, i) => (
        <g key={i} filter="url(#blurGlow)">
          <motion.circle
            cx={n.x} cy={n.y} r="4"
            fill={i === 6 ? "#fff" : "#3366ff"}
            opacity={i === 6 ? 1 : 0.7}
            animate={{
              r: i === 6 ? [4, 6, 4] : [3, 5, 3],
              opacity: i === 6 ? [1, 0.8, 1] : [0.5, 0.9, 0.5],
            }}
            transition={{ duration: 3, delay: i * 0.2, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle cx={n.x} cy={n.y} r="3" fill={i === 6 ? "#fff" : "#3366ff"} />
        </g>
      ))}
    </svg>
  );
}

// ── Header ───────────────────────────────────────────────
function Header() {
  const { scrollY } = useScroll();
  const bg = useTransform(scrollY, [0, 60], ["rgba(6,9,18,0)", "rgba(6,9,18,0.92)"]);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease }}
      style={{ background: bg }}
      className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl border-b border-white/[0.04]"
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href="#" className="flex items-center gap-2.5 font-bold tracking-tight text-lg">
          <Hexagon className="w-7 h-7 text-[#3366ff]" strokeWidth={1.5} />
          Machten
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm text-white/50">
          <a href="#how" className="hover:text-[#3366ff] transition-colors">How It Works</a>
          <a href="#pricing" className="hover:text-[#3366ff] transition-colors">Pricing</a>
          <a href="#apply" className="hover:text-[#3366ff] transition-colors">Apply</a>
        </nav>
        <a
          href="#cta"
          className="px-5 py-2 rounded-full bg-white text-black text-sm font-semibold hover:bg-[#3366ff] hover:text-white transition-all"
        >
          Get Started
        </a>
      </div>
    </motion.header>
  );
}

// ── Reveal ───────────────────────────────────────────────
function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.75, delay, ease }}
    >
      {children}
    </motion.div>
  );
}

// ── Hero ─────────────────────────────────────────────────
function Hero() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const ref = useRef<HTMLElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - r.left);
    mouseY.set(e.clientY - r.top);
  };

  return (
    <section ref={ref} onMouseMove={handleMove} className="relative min-h-screen flex items-center overflow-hidden">
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] rounded-full bg-[radial-gradient(circle,rgba(51,102,255,0.14)_0%,transparent_55%)] blur-3xl" />
        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] rounded-full bg-[radial-gradient(circle,rgba(51,102,255,0.1)_0%,transparent_65%)] blur-3xl" />
      </div>

      <motion.div
        className="pointer-events-none absolute -z-10 w-[450px] h-[450px] rounded-full bg-[radial-gradient(circle,rgba(51,102,255,0.22),transparent_65%)] blur-2xl"
        style={{
          x: useTransform(mouseX, (v) => v - 225),
          y: useTransform(mouseY, (v) => v - 225),
        }}
      />

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center w-full pt-16">
        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.06] text-xs text-white/60 mb-8">
              <Sparkles className="w-3 h-3 text-[#3366ff]" />
              For marketing & creative agencies
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="text-[clamp(2.4rem,5.5vw,4.8rem)] font-extrabold leading-[1.04] tracking-[-0.03em]">
              Sell AI.<br />
              <span className="text-[#3366ff]">Ship it too.</span>
            </h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-7 text-lg text-white/50 max-w-lg leading-relaxed">
              Your clients want AI-powered work. Stop turning down projects. We handle the build — you keep the relationship and the margin.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex items-center gap-4 flex-wrap">
              <a href="#pricing" className="group inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#3366ff] text-white font-semibold hover:bg-[#2550dd] transition-all shadow-[0_0_32px_rgba(51,102,255,0.5)]">
                See Pricing
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#how" className="px-6 py-3.5 rounded-full border border-white/10 text-white/70 hover:bg-white/5 hover:text-white transition-all">
                How It Works
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mt-6 text-sm text-white/30">White-label. Fixed price. 14 days or less.</p>
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.3, delay: 0.4, ease }}
          className="relative aspect-square max-w-[440px] mx-auto w-full"
        >
          <NodeGraph />
        </motion.div>
      </div>
    </section>
  );
}

// ── Stats ────────────────────────────────────────────────
function Stats() {
  const stats = [
    { v: "14d", l: "Time to Ship" },
    { v: "50%", l: "Avg Agency Margin" },
    { v: "0", l: "Engineers to Hire" },
    { v: "100%", l: "White-Label" },
  ];
  return (
    <section className="py-24 px-6 border-y border-white/[0.04]">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div
            key={s.l}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.06, ease }}
            className="text-center"
          >
            <div className="text-5xl md:text-6xl font-extrabold tracking-tight text-[#3366ff]">{s.v}</div>
            <div className="mt-2 text-xs text-white/40 uppercase tracking-widest">{s.l}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ── How it works ─────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      num: "01",
      icon: Layers,
      title: "You sell the project.",
      body: "Same clients, same pitch — just add 'AI-powered' to your offerings. We stay invisible behind your brand.",
    },
    {
      num: "02",
      icon: Zap,
      title: "We build in 14 days.",
      body: "Send us a brief. We return production-ready code, deployed to your Vercel. Your client sees your team at work.",
    },
    {
      num: "03",
      icon: Rocket,
      title: "You invoice. You profit.",
      body: "Flat rate from us. You charge your client whatever you want. Average agency marks up 2-3x.",
    },
  ];
  return (
    <section id="how" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-24 text-center max-w-3xl mx-auto">
            You shouldn't need<br />
            <span className="text-white/30">a dev team to sell AI work.</span>
          </h2>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((s, i) => (
            <motion.div
              key={s.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease }}
              className="p-8 rounded-2xl border border-white/[0.05] bg-white/[0.01] hover:border-[#3366ff]/25 hover:bg-white/[0.02] transition-all duration-300 group"
            >
              <div className="text-xs font-mono text-[#3366ff] mb-4 tracking-wider">{s.num}</div>
              <div className="w-10 h-10 rounded-xl bg-[#3366ff]/10 flex items-center justify-center mb-5 group-hover:bg-[#3366ff]/20 transition-colors">
                <s.icon className="w-5 h-5 text-[#3366ff]" />
              </div>
              <h3 className="text-lg font-bold tracking-tight mb-3">{s.title}</h3>
              <p className="text-white/45 text-sm leading-relaxed">{s.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── Builds ───────────────────────────────────────────────
function Builds() {
  const items = [
    "AI-powered landing pages",
    "Custom web applications",
    "Client dashboards + BI",
    "Chatbot integrations",
    "Automated email workflows",
    "Data visualization tools",
    "Headless CMS + editor",
    "E-commerce storefronts",
  ];
  return (
    <section className="py-32 px-6 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <Reveal>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-8">
              What you can offer<br />
              <span className="text-white/30">starting next week.</span>
            </h2>
            <p className="text-white/45 leading-relaxed max-w-md">
              Brief us on Monday. Deliver to your client on Monday. Your name on it, our code under the hood.
            </p>
          </Reveal>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-3"
          >
            {items.map((s, i) => (
              <motion.div
                key={s}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05, ease }}
                className="flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/[0.04] bg-white/[0.01] text-sm text-white/60 hover:text-white hover:border-[#3366ff]/25 transition-all"
              >
                <Check className="w-3.5 h-3.5 text-[#3366ff] shrink-0" />
                {s}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ── Pricing ──────────────────────────────────────────────
function Pricing() {
  const tiers = [
    {
      name: "Landing Page",
      price: "$2,500",
      desc: "One page. Perfectly crafted.",
      features: ["Custom design from brief", "Mobile responsive", "Framer Motion animations", "Deployed to your Vercel", "3 revision rounds"],
    },
    {
      name: "Full Site",
      price: "$7,500",
      desc: "Multi-page site with CMS.",
      features: ["Up to 5 pages", "Headless CMS setup", "Custom component library", "SEO optimization", "Post-launch support", "Performance audit"],
      featured: true,
    },
    {
      name: "Web App",
      price: "$15,000",
      desc: "Full stack. Agency-grade.",
      features: ["React / Next.js app", "Database + auth", "API integrations", "Admin dashboard", "CI/CD pipeline", "30 day warranty"],
    },
  ];
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-center">
            Flat rates.<br />
            <span className="text-white/30">You set the client price.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-white/40 text-center max-w-lg mx-auto mb-20 leading-relaxed">
            What we charge you. Not what you charge them. Average agencies mark up 2-3x and pocket the difference.
          </p>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease }}
              className={`rounded-2xl border p-8 relative ${
                t.featured
                  ? "border-[#3366ff]/40 bg-[#3366ff]/[0.04] shadow-[0_0_60px_rgba(51,102,255,0.12)]"
                  : "border-white/[0.05] bg-white/[0.01]"
              }`}
            >
              {t.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#3366ff] text-white text-xs font-bold tracking-wider uppercase">
                  Most Popular
                </div>
              )}
              <div className="text-sm font-semibold text-white/80 mb-2">{t.name}</div>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-4xl font-extrabold tracking-tight">{t.price}</span>
                <span className="text-white/30 text-sm">/ flat</span>
              </div>
              <p className="text-white/40 text-sm mt-3 mb-8">{t.desc}</p>
              <ul className="space-y-3 mb-8">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-white/60">
                    <Check className="w-3.5 h-3.5 text-[#3366ff] shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#cta"
                className={`block text-center py-3 rounded-full font-semibold text-sm transition-all ${
                  t.featured
                    ? "bg-[#3366ff] text-white hover:bg-[#2550dd]"
                    : "border border-white/10 text-white/80 hover:bg-white/5"
                }`}
              >
                Apply Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ── CTA ──────────────────────────────────────────────────
function CTA() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const handleMove = (e: React.MouseEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - r.left);
    mouseY.set(e.clientY - r.top);
  };
  return (
    <section id="cta" className="py-32 px-6" onMouseMove={handleMove}>
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.85, ease }}
        className="max-w-5xl mx-auto rounded-3xl p-12 md:p-20 text-center relative overflow-hidden border border-[#3366ff]/20"
        style={{ background: "radial-gradient(ellipse at center, rgba(51,102,255,0.18) 0%, rgba(6,9,18,0.98) 70%)" }}
      >
        <motion.div
          className="pointer-events-none absolute -z-10 w-[400px] h-[400px] rounded-full bg-[radial-gradient(circle,rgba(51,102,255,0.35),transparent_60%)] blur-2xl"
          style={{ x: useTransform(mouseX, (v) => v - 200), y: useTransform(mouseY, (v) => v - 200) }}
        />
        <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight">
          Your next project.<br />
          <span className="text-[#3366ff]">Shipped by next Monday.</span>
        </h2>
        <p className="mt-6 text-lg text-white/45 max-w-lg mx-auto">
          Send a brief. Get a working site in 14 days. Pay nothing until you see it.
        </p>
        <div className="mt-10 flex items-center justify-center gap-4">
          <a
            href="mailto:hello@machten.dev"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#3366ff] text-white font-bold hover:bg-[#2550dd] transition-all text-lg shadow-[0_0_48px_rgba(51,102,255,0.45)]"
          >
            Get a Quote
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        <p className="mt-6 text-sm text-white/25">No commitment. No sales call required. Just send a brief.</p>
      </motion.div>
    </section>
  );
}

// ── Footer ───────────────────────────────────────────────
function Footer() {
  return (
    <footer className="py-14 px-6 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-white/30">
        <div className="flex items-center gap-2 font-semibold text-white/45">
          <Hexagon className="w-5 h-5 text-[#3366ff]" strokeWidth={1.5} />
          Machten © 2026
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-[#3366ff] transition-colors">Privacy</a>
          <a href="#" className="hover:text-[#3366ff] transition-colors">Terms</a>
          <span>hello@machten.dev</span>
        </div>
      </div>
    </footer>
  );
}

// ── App ──────────────────────────────────────────────────
export default function App() {
  return (
    <div className="bg-[#060912] text-white min-h-screen">
      <Header />
      <Hero />
      <Stats />
      <HowItWorks />
      <Builds />
      <Pricing />
      <CTA />
      <Footer />
    </div>
  );
}
