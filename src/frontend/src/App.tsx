import {
  CheckCircle,
  ChevronRight,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SiFacebook, SiInstagram, SiWhatsapp, SiYoutube } from "react-icons/si";
import ccsLogo from "./ccs-logo.jpg";

// ─── Nav links ───────────────────────────────────────────────────────────────
const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Vision", href: "#vision" },
  { label: "Who We Serve", href: "#who-we-serve" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Services", href: "#services" },
  { label: "AI Tools", href: "#ai-tools" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why CCS", href: "#why-ccs" },
  { label: "Trust System", href: "#trust-system" },
  { label: "Business Model", href: "#business-model" },
  { label: "Contact", href: "#contact" },
];

// ─── CCS Card (light theme) ───────────────────────────────────────────────────
function CCSCard({
  icon,
  title,
  children,
  className = "",
}: {
  icon: string;
  title: string;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`bg-white border border-[#e8f0fe] rounded-xl p-6 card-hover hover-border-gold flex flex-col gap-3 shadow-card ${
        className
      }`}
    >
      <div className="w-12 h-12 rounded-xl bg-[#FFF8E1] flex items-center justify-center text-2xl shrink-0">
        {icon}
      </div>
      <h3 className="font-heading font-semibold text-base text-ccs-navy leading-snug">
        {title}
      </h3>
      {children && (
        <div className="text-[#556b8a] text-sm leading-relaxed">{children}</div>
      )}
    </div>
  );
}

// ─── Section Title ────────────────────────────────────────────────────────────
function SectionTitle({
  children,
  light = false,
}: { children: React.ReactNode; light?: boolean }) {
  return (
    <h2
      className={`font-heading font-bold text-3xl md:text-4xl text-center mb-4 ${
        light ? "text-white" : "text-ccs-navy"
      }`}
    >
      {children}
    </h2>
  );
}

function GoldDivider({ dark = false }: { dark?: boolean }) {
  return (
    <div
      className={`w-20 h-1 mx-auto mb-10 rounded-full ${
        dark ? "bg-[#FFC107]" : "bg-[#FFC107]"
      }`}
    />
  );
}

// ─── Bullet Row ───────────────────────────────────────────────────────────────
function BulletRow({
  items,
  light = false,
}: { items: string[]; light?: boolean }) {
  return (
    <div className="flex flex-wrap justify-center gap-6 mt-10">
      {items.map((item) => (
        <div
          key={item}
          className={`flex items-center gap-2 text-sm font-medium ${
            light ? "text-white/90" : "text-[#556b8a]"
          }`}
        >
          <CheckCircle className="text-[#FFC107] w-4 h-4 shrink-0" />
          {item}
        </div>
      ))}
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-ccs-navy/95 backdrop-blur-md shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          type="button"
          className="flex items-center gap-2 shrink-0"
          data-ocid="nav.link"
          onClick={() => scrollTo("#home")}
        >
          <img
            src={ccsLogo}
            alt="CCS Logo"
            className="h-10 w-10 rounded-full object-cover border-2 border-[#FFC107]"
          />
          <span className="font-heading font-bold text-xl text-white">
            CCS <span className="text-[#FFC107]">Marketplace</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <button
              type="button"
              key={link.href}
              onClick={() => scrollTo(link.href)}
              data-ocid="nav.link"
              className="text-[11px] font-heading font-semibold uppercase tracking-wider text-white/70 hover:text-[#FFC107] transition-colors px-2 py-1 rounded whitespace-nowrap"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            data-ocid="nav.primary_button"
            className="hidden sm:block bg-[#FFC107] text-[#0B1F3A] font-heading font-bold text-sm px-5 py-2 rounded-lg hover:bg-[#e0a800] transition-all shrink-0"
          >
            Join Now
          </button>
          {/* Hamburger */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="xl:hidden text-white p-1"
            aria-label="Toggle menu"
            data-ocid="nav.toggle"
          >
            {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="xl:hidden bg-ccs-navy border-t border-white/10 px-4 py-4 flex flex-col gap-2"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-left text-sm font-heading font-semibold uppercase tracking-wider text-white/70 hover:text-[#FFC107] transition-colors py-2 border-b border-white/10 last:border-0"
              >
                {link.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="mt-2 bg-[#FFC107] text-[#0B1F3A] font-heading font-bold text-sm px-5 py-2 rounded-lg"
            >
              Join Now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection() {
  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center text-center px-4"
      style={{
        backgroundImage:
          "linear-gradient(rgba(11,31,58,0.82), rgba(11,31,58,0.75)), url('https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1920&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
      }}
    >
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="max-w-4xl mx-auto pt-24"
      >
        <p className="text-[#FFC107] text-xs sm:text-sm font-heading font-semibold uppercase tracking-[4px] mb-3">
          WELCOME TO GROUP OF KING KINGDOM
        </p>
        <p className="text-[#FFC107] text-lg sm:text-2xl font-heading font-bold uppercase tracking-[3px] mb-4">
          CCS MARKETPLACE
        </p>
        <h1 className="text-white font-heading font-black text-4xl sm:text-5xl md:text-6xl leading-tight mb-6">
          CCS – Complete Construction Solutions
        </h1>
        <p className="text-white/80 text-base sm:text-lg leading-relaxed mb-8 max-w-3xl mx-auto">
          A Complete Construction Ecosystem designed to solve every problem in
          building construction — from materials and services to workforce and
          smart management tools. Whether you are a House Owner, Contractor,
          Skilled Worker, Manufacturer, Supplier, Architect or Designer — CCS
          connects everyone on one powerful platform.
        </p>

        {/* Trust bullets */}
        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {[
            "All-in-One Construction Platform",
            "Verified Professionals & Suppliers",
            "Transparent Pricing",
            "Smart AI Tools for Management",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2 text-sm text-white/90"
            >
              <CheckCircle className="text-[#FFC107] w-4 h-4 shrink-0" />
              {item}
            </div>
          ))}
        </div>

        {/* CTAs */}
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            data-ocid="hero.primary_button"
            className="bg-[#FFC107] text-[#0B1F3A] font-heading font-bold px-8 py-4 rounded-lg text-base hover:bg-[#e0a800] hover:shadow-gold transition-all duration-300"
          >
            Start Your Project
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#marketplace")}
            data-ocid="hero.secondary_button"
            className="border-2 border-white text-white font-heading font-bold px-8 py-4 rounded-lg text-base hover:border-[#FFC107] hover:text-[#FFC107] transition-all duration-300"
          >
            Explore Marketplace
          </button>
        </div>
      </motion.div>

      {/* scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronRight className="text-[#FFC107] w-6 h-6 rotate-90" />
      </div>
    </section>
  );
}

// ─── ABOUT ────────────────────────────────────────────────────────────────────
function AboutSection() {
  const problems = [
    { icon: "⚠️", text: "Unverified and unreliable workers and contractors" },
    { icon: "💸", text: "High material costs with no price transparency" },
    { icon: "🔀", text: "Coordination issues between multiple parties" },
    { icon: "⏰", text: "Project delays due to poor planning and management" },
    { icon: "📦", text: "Lack of quality control on materials and workforce" },
  ];
  const solutions = [
    { icon: "✅", text: "Buy materials directly from verified manufacturers" },
    {
      icon: "👷",
      text: "Hire verified professionals with ratings and reviews",
    },
    { icon: "📊", text: "Manage your project digitally with AI-powered tools" },
    { icon: "📍", text: "Track project progress in real-time from anywhere" },
    { icon: "🚀", text: "One platform for every stakeholder in construction" },
  ];

  return (
    <section id="about" className="bg-ccs-lightblue py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>
            About CCS – Complete Construction Solutions
          </SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-3xl mx-auto mb-12 text-base leading-relaxed">
            CCS is India's first complete construction ecosystem platform. This
            is not just a website — it's a complete digital infrastructure for
            every stakeholder in construction. Our goal is to become the
            one-stop-shop for all construction needs across India and beyond.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Problems */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-[#e8f0fe] rounded-xl p-8 shadow-card"
          >
            <h3 className="font-heading font-bold text-xl text-ccs-navy mb-6 flex items-center gap-3">
              <span className="text-2xl">🔴</span> Problems We Solve
            </h3>
            <ul className="space-y-4">
              {problems.map((p) => (
                <li key={p.text} className="flex items-start gap-3">
                  <span className="text-xl shrink-0">{p.icon}</span>
                  <span className="text-[#556b8a] text-sm leading-relaxed">
                    {p.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Solutions */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-[#e8f0fe] rounded-xl p-8 shadow-card"
          >
            <h3 className="font-heading font-bold text-xl text-ccs-navy mb-6 flex items-center gap-3">
              <span className="text-2xl">🟢</span> Our Solutions
            </h3>
            <ul className="space-y-4">
              {solutions.map((s) => (
                <li key={s.text} className="flex items-start gap-3">
                  <span className="text-xl shrink-0">{s.icon}</span>
                  <span className="text-[#556b8a] text-sm leading-relaxed">
                    {s.text}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── VISION ───────────────────────────────────────────────────────────────────
function VisionSection() {
  return (
    <section id="vision" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Our Vision, Mission &amp; Core Values</SectionTitle>
          <GoldDivider />
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
          >
            <CCSCard icon="🔭" title="Our Vision">
              To become the most trusted and technologically advanced
              construction ecosystem platform in India and the world.
            </CCSCard>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <CCSCard icon="🎯" title="Our Mission">
              Simplify and digitize construction by connecting all stakeholders
              on one unified platform with transparency, efficiency, and trust.
            </CCSCard>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-white border border-[#e8f0fe] rounded-xl p-6 card-hover hover-border-gold flex flex-col gap-3 shadow-card">
              <div className="w-12 h-12 rounded-xl bg-[#FFF8E1] flex items-center justify-center text-2xl shrink-0">
                💎
              </div>
              <h3 className="font-heading font-semibold text-base text-ccs-navy">
                Core Values
              </h3>
              <ul className="space-y-1.5 text-sm text-[#556b8a]">
                {[
                  "Transparency",
                  "Trust & Reliability",
                  "Innovation",
                  "Customer First",
                  "Quality & Efficiency",
                  "Growth & Empowerment",
                ].map((v) => (
                  <li key={v} className="flex items-center gap-2">
                    <CheckCircle className="text-[#FFC107] w-3.5 h-3.5 shrink-0" />
                    {v}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── WHO WE SERVE ─────────────────────────────────────────────────────────────
function WhoWeServeSection() {
  const users = [
    {
      icon: "🏠",
      title: "House Owners",
      desc: "Find verified contractors, materials, and manage your home construction project with ease.",
    },
    {
      icon: "👷",
      title: "Contractors",
      desc: "Get projects, hire workers, manage timelines, and grow your business on CCS.",
    },
    {
      icon: "🔧",
      title: "Skilled Workers",
      desc: "Find daily/project work, showcase your skills, and earn more with CCS verification.",
    },
    {
      icon: "🏭",
      title: "Manufacturers/Brands",
      desc: "List your products, reach thousands of buyers, and build brand trust.",
    },
    {
      icon: "🏪",
      title: "Dealers/Suppliers",
      desc: "Expand your reach, manage inventory, and get more orders through CCS Marketplace.",
    },
    {
      icon: "📐",
      title: "Architects/Designers",
      desc: "Showcase portfolios, connect with clients, and collaborate with contractors.",
    },
    {
      icon: "🚛",
      title: "Transport & Equipment",
      desc: "Offer transportation and heavy equipment rental to construction projects.",
    },
  ];

  return (
    <section id="who-we-serve" className="bg-ccs-lightblue py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Who Can Use CCS?</SectionTitle>
          <GoldDivider />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {users.map((u, i) => (
            <motion.div
              key={u.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-ocid={`who-we-serve.item.${i + 1}`}
            >
              <CCSCard icon={u.icon} title={u.title}>
                {u.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── MARKETPLACE ──────────────────────────────────────────────────────────────
function MarketplaceSection() {
  const categories = [
    {
      icon: "🧱",
      title: "Building Materials",
      desc: "Cement, bricks, sand, steel, TMT bars, concrete blocks",
    },
    {
      icon: "🪨",
      title: "Stones & Flooring",
      desc: "Marble, granite, tiles, kota stone, slate",
    },
    {
      icon: "🚿",
      title: "Sanitary & Bathroom",
      desc: "Pipes, fittings, basins, toilets, showers",
    },
    {
      icon: "⚡",
      title: "Electrical",
      desc: "Wires, switches, panels, lights, fans",
    },
    {
      icon: "🔧",
      title: "Plumbing",
      desc: "Water pipes, valves, pumps, fittings",
    },
    {
      icon: "🔩",
      title: "Hardware",
      desc: "Screws, bolts, tools, safety equipment",
    },
    {
      icon: "🏗️",
      title: "Machinery & Equipment",
      desc: "Cranes, mixers, excavators, scaffolding",
    },
  ];

  return (
    <section id="marketplace" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Construction Materials Marketplace</SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-2xl mx-auto mb-10 text-base leading-relaxed">
            Browse thousands of verified construction materials from trusted
            suppliers. Compare prices, check quality ratings, and order directly
            — all in one place.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {categories.map((c, i) => (
            <motion.div
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-ocid={`marketplace.item.${i + 1}`}
            >
              <CCSCard icon={c.icon} title={c.title}>
                {c.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={[
            "✅ Verified Suppliers",
            "💰 Best Price & Quality",
            "🚚 Direct Purchase & Delivery Support",
          ]}
        />
      </div>
    </section>
  );
}

// ─── SERVICES ─────────────────────────────────────────────────────────────────
function ServicesSection() {
  const services = [
    {
      icon: "🏗️",
      title: "Contractors",
      desc: "Trusted building and civil contractors for residential and commercial projects",
    },
    {
      icon: "📐",
      title: "Architects & Designers",
      desc: "Creative professionals for planning, design, and 3D visualization",
    },
    {
      icon: "🔧",
      title: "Skilled Workers",
      desc: "Masons, plumbers, electricians, carpenters, painters and more",
    },
    {
      icon: "👷",
      title: "Engineers & Experts",
      desc: "Civil, structural, and project management engineers",
    },
    {
      icon: "🚛",
      title: "Transport & Equipment",
      desc: "Logistics, crane, JCB, and heavy equipment services",
    },
    {
      icon: "🎨",
      title: "Finishing Services",
      desc: "Interior design, painting, flooring, false ceiling, waterproofing",
    },
  ];

  return (
    <section id="services" className="bg-ccs-lightblue py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Construction Services &amp; Workforce</SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-2xl mx-auto mb-10 text-base leading-relaxed">
            Hire skilled professionals and specialized service providers for
            every stage of your construction project.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              data-ocid={`services.item.${i + 1}`}
            >
              <CCSCard icon={s.icon} title={s.title}>
                {s.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={[
            "Verified Professionals",
            "Easy Hiring",
            "Transparent Pricing",
            "Quality Work Guarantee",
          ]}
        />
      </div>
    </section>
  );
}

// ─── AI TOOLS ─────────────────────────────────────────────────────────────────
function AIToolsSection() {
  const tools = [
    {
      icon: "🤖",
      title: "Cost Estimator",
      desc: "Get instant AI-powered cost estimates for any construction project",
    },
    {
      icon: "📋",
      title: "BOQ Generator",
      desc: "Auto-generate Bill of Quantities for accurate material planning",
    },
    {
      icon: "📊",
      title: "Project Management",
      desc: "Track milestones, tasks, and progress in real-time",
    },
    {
      icon: "👥",
      title: "Attendance System",
      desc: "Digital attendance and payroll management for workers",
    },
    {
      icon: "📦",
      title: "Inventory Management",
      desc: "Track materials, stock levels, and procurement",
    },
    {
      icon: "📈",
      title: "Analytics Dashboard",
      desc: "Data-driven insights for project performance and costs",
    },
  ];

  return (
    <section id="ai-tools" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>
            AI Tools &amp; Smart Construction Management
          </SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-2xl mx-auto mb-10 text-base leading-relaxed">
            Leverage powerful AI-driven tools to plan smarter, manage
            efficiently, and complete your project on time and within budget.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {tools.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              data-ocid={`ai-tools.item.${i + 1}`}
            >
              <CCSCard icon={t.icon} title={t.title}>
                {t.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={[
            "Save Time & Cost",
            "Full Project Control",
            "Smart Planning",
            "Data-Driven Decisions",
          ]}
        />
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const steps = [
    {
      icon: "🔍",
      step: "01",
      title: "Search & Explore",
      desc: "Browse materials, services, or professionals by category, location, or keyword",
    },
    {
      icon: "⚖️",
      step: "02",
      title: "Compare & Select",
      desc: "Compare prices, ratings, reviews, and profiles to make informed decisions",
    },
    {
      icon: "🤝",
      step: "03",
      title: "Hire / Purchase",
      desc: "Book services or order materials directly with transparent pricing",
    },
    {
      icon: "📊",
      step: "04",
      title: "Manage Project",
      desc: "Use AI tools to track progress, manage workers, and control costs",
    },
    {
      icon: "⭐",
      step: "05",
      title: "Complete & Review",
      desc: "Rate your experience, share reviews, and build the community trust",
    },
  ];

  return (
    <section id="how-it-works" className="bg-ccs-lightblue py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>How CCS Works</SectionTitle>
          <GoldDivider />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {steps.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.1 }}
              data-ocid={`how-it-works.item.${i + 1}`}
              className="bg-white border border-[#e8f0fe] rounded-xl p-6 card-hover hover-border-gold flex flex-col gap-3 shadow-card"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-[#FFF8E1] flex items-center justify-center text-2xl">
                  {s.icon}
                </div>
                <span className="text-[#FFC107] font-heading font-black text-2xl opacity-50">
                  {s.step}
                </span>
              </div>
              <h3 className="font-heading font-semibold text-base text-ccs-navy">
                {s.title}
              </h3>
              <p className="text-[#556b8a] text-sm leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={["Simple Process", "Transparent System", "End-to-End Support"]}
        />
      </div>
    </section>
  );
}

// ─── WHY CCS ──────────────────────────────────────────────────────────────────
function WhyCCSSection() {
  const reasons = [
    {
      icon: "🌐",
      title: "All-in-One Platform",
      desc: "Materials, services, workforce, and tools — everything under one roof",
    },
    {
      icon: "✅",
      title: "Verified & Trusted",
      desc: "All professionals and suppliers go through strict verification",
    },
    {
      icon: "💰",
      title: "Transparent Pricing",
      desc: "No hidden costs — compare prices openly before you decide",
    },
    {
      icon: "🤖",
      title: "Smart AI Tools",
      desc: "Built-in management tools that save time and reduce errors",
    },
    {
      icon: "⏱️",
      title: "Time & Cost Saving",
      desc: "Reduce project delays and overspending with smart planning",
    },
    {
      icon: "🔄",
      title: "End-to-End Support",
      desc: "From planning to completion — we support every step",
    },
    {
      icon: "📈",
      title: "Business Growth",
      desc: "Grow your construction business with more leads, orders, and visibility",
    },
  ];

  return (
    <section id="why-ccs" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Why Choose CCS?</SectionTitle>
          <GoldDivider />
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {reasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-ocid={`why-ccs.item.${i + 1}`}
            >
              <CCSCard icon={r.icon} title={r.title}>
                {r.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={[
            "Trusted by Professionals",
            "Designed for Every User",
            "Built for Efficiency & Growth",
          ]}
        />
      </div>
    </section>
  );
}

// ─── TRUST SYSTEM ─────────────────────────────────────────────────────────────
function TrustSystemSection() {
  const trust = [
    {
      icon: "🏆",
      title: "Performance Ranking",
      desc: "Professionals ranked based on ratings, reviews, and project success rate",
    },
    {
      icon: "💎",
      title: "Platinum Performer",
      desc: "Top 1% of professionals — highest trust badge and maximum visibility",
    },
    {
      icon: "🥇",
      title: "Gold Performer",
      desc: "Top 5% — excellent track record and consistent quality delivery",
    },
    {
      icon: "🥈",
      title: "Silver Performer",
      desc: "Top 15% — good performance with growing reputation on the platform",
    },
    {
      icon: "✅",
      title: "Verified Profiles",
      desc: "All profiles are document-verified with skills and experience validation",
    },
    {
      icon: "🚀",
      title: "More Opportunities",
      desc: "Higher performers get priority listing, featured spots, and more project leads",
    },
  ];

  return (
    <section id="trust-system" className="bg-ccs-lightblue py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Top Performer &amp; Trust System</SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-2xl mx-auto mb-10 text-base leading-relaxed">
            CCS rewards quality and reliability. Our performance ranking system
            ensures the best professionals rise to the top, building trust
            across the ecosystem.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {trust.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              data-ocid={`trust-system.item.${i + 1}`}
            >
              <CCSCard icon={t.icon} title={t.title}>
                {t.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={[
            "Quality Assurance",
            "Trusted Network",
            "Better Opportunities for Professionals",
          ]}
        />
      </div>
    </section>
  );
}

// ─── BUSINESS MODEL ───────────────────────────────────────────────────────────
function BusinessModelSection() {
  const models = [
    {
      icon: "💼",
      title: "Product Commission (2-5%)",
      desc: "Small commission on every product sold through the marketplace",
    },
    {
      icon: "🛠️",
      title: "Service Commission (5-10%)",
      desc: "Commission on service bookings and professional hirings",
    },
    {
      icon: "⭐",
      title: "Featured Listings",
      desc: "Paid premium visibility for products and professional profiles",
    },
    {
      icon: "🤖",
      title: "AI Tool Subscriptions",
      desc: "Monthly/annual plans for advanced AI project management tools",
    },
    {
      icon: "🎓",
      title: "CCS Academy",
      desc: "Online training courses and certifications for construction professionals",
    },
    {
      icon: "🚛",
      title: "Transport & Equipment",
      desc: "Revenue from logistics and equipment rental facilitation",
    },
    {
      icon: "🏢",
      title: "Franchise Model",
      desc: "City-level franchise partnerships for regional expansion across India",
    },
  ];

  return (
    <section id="business-model" className="bg-white py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Business Model &amp; Revenue System</SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-2xl mx-auto mb-10 text-base leading-relaxed">
            CCS operates on a multi-stream revenue model designed for
            sustainable growth and value creation.
          </p>
        </motion.div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {models.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-ocid={`business-model.item.${i + 1}`}
            >
              <CCSCard icon={m.icon} title={m.title}>
                {m.desc}
              </CCSCard>
            </motion.div>
          ))}
        </div>
        <BulletRow
          items={[
            "Multiple Revenue Streams",
            "Scalable Business Model",
            "High Growth Potential",
          ]}
        />
      </div>
    </section>
  );
}

// ─── CONTACT ──────────────────────────────────────────────────────────────────
function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="bg-ccs-lightblue py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <SectionTitle>Contact Us</SectionTitle>
          <GoldDivider />
          <p className="text-[#556b8a] text-center max-w-xl mx-auto mb-12 text-base">
            Ready to transform your construction experience? Get in touch with
            us.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-4"
          >
            {/* Address */}
            <div className="bg-white border border-[#e8f0fe] rounded-xl p-5 flex items-start gap-4 shadow-card">
              <div className="p-2 bg-[#FFF8E1] rounded-xl shrink-0">
                <MapPin className="text-[#FFC107] w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#556b8a] font-semibold uppercase tracking-wider mb-1">
                  Address
                </p>
                <p className="text-ccs-navy text-sm font-medium">
                  RICCO Industrial Area, Sujangarh, Rajasthan – 331507, India
                </p>
              </div>
            </div>
            {/* Phone */}
            <div className="bg-white border border-[#e8f0fe] rounded-xl p-5 flex items-start gap-4 shadow-card">
              <div className="p-2 bg-[#FFF8E1] rounded-xl shrink-0">
                <Phone className="text-[#FFC107] w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#556b8a] font-semibold uppercase tracking-wider mb-1">
                  Phone
                </p>
                <div className="flex flex-col gap-1">
                  <a
                    href="tel:+917734920728"
                    className="text-ccs-navy text-sm font-medium hover:text-[#FFC107] transition-colors"
                  >
                    +91 7734920728
                  </a>
                  <a
                    href="tel:+917297963005"
                    className="text-ccs-navy text-sm font-medium hover:text-[#FFC107] transition-colors"
                  >
                    +91 7297963005
                  </a>
                </div>
              </div>
            </div>
            {/* Email */}
            <div className="bg-white border border-[#e8f0fe] rounded-xl p-5 flex items-start gap-4 shadow-card">
              <div className="p-2 bg-[#FFF8E1] rounded-xl shrink-0">
                <Mail className="text-[#FFC107] w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#556b8a] font-semibold uppercase tracking-wider mb-1">
                  Email
                </p>
                <a
                  href="mailto:ccsolutions0055@gmail.com"
                  className="text-ccs-navy text-sm font-medium hover:text-[#FFC107] transition-colors break-all"
                >
                  ccsolutions0055@gmail.com
                </a>
              </div>
            </div>
            {/* WhatsApp */}
            <div className="bg-white border border-[#e8f0fe] rounded-xl p-5 flex items-start gap-4 shadow-card">
              <div className="p-2 bg-[#FFF8E1] rounded-xl shrink-0">
                <MessageCircle className="text-[#FFC107] w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-[#556b8a] font-semibold uppercase tracking-wider mb-1">
                  WhatsApp
                </p>
                <a
                  href="https://wa.me/917734920728"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ccs-navy text-sm font-medium hover:text-[#FFC107] transition-colors"
                >
                  +91 7734920728
                </a>
              </div>
            </div>

            <div className="flex gap-4 pt-4">
              <a
                href="tel:+917734920728"
                data-ocid="contact.primary_button"
                className="flex-1 bg-[#FFC107] text-[#0B1F3A] font-heading font-bold py-3 rounded-lg text-sm hover:bg-[#e0a800] transition-all text-center"
              >
                Call Now
              </a>
              <a
                href="https://wa.me/917734920728"
                target="_blank"
                rel="noopener noreferrer"
                data-ocid="contact.secondary_button"
                className="flex-1 bg-green-500 text-white font-heading font-bold py-3 rounded-lg text-sm hover:bg-green-600 transition-all text-center flex items-center justify-center gap-2"
              >
                <SiWhatsapp className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white border border-[#e8f0fe] rounded-xl p-8 shadow-card"
          >
            {submitted ? (
              <div
                data-ocid="contact.success_state"
                className="flex flex-col items-center justify-center h-full gap-4 py-10"
              >
                <CheckCircle className="text-[#FFC107] w-16 h-16" />
                <p className="text-ccs-navy font-heading font-bold text-xl">
                  Message Sent!
                </p>
                <p className="text-[#556b8a] text-sm text-center">
                  Thank you for reaching out. We'll get back to you shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label
                    className="block text-xs font-semibold text-ccs-navy uppercase tracking-wider mb-2"
                    htmlFor="contact-name"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    data-ocid="contact.input"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-[#F4F8FC] border border-[#e8f0fe] rounded-xl px-4 py-3 text-ccs-navy text-sm focus:outline-none focus:border-[#FFC107] transition-colors placeholder:text-[#94a3b8]"
                    placeholder="Your full name"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold text-ccs-navy uppercase tracking-wider mb-2"
                    htmlFor="contact-email"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    data-ocid="contact.input"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-[#F4F8FC] border border-[#e8f0fe] rounded-xl px-4 py-3 text-ccs-navy text-sm focus:outline-none focus:border-[#FFC107] transition-colors placeholder:text-[#94a3b8]"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label
                    className="block text-xs font-semibold text-ccs-navy uppercase tracking-wider mb-2"
                    htmlFor="contact-message"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    data-ocid="contact.textarea"
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-[#F4F8FC] border border-[#e8f0fe] rounded-xl px-4 py-3 text-ccs-navy text-sm focus:outline-none focus:border-[#FFC107] transition-colors resize-none placeholder:text-[#94a3b8]"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <button
                  type="submit"
                  data-ocid="contact.submit_button"
                  className="w-full bg-[#FFC107] text-[#0B1F3A] font-heading font-bold py-3 rounded-lg text-sm hover:bg-[#e0a800] transition-all"
                >
                  Send Message
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const year = new Date().getFullYear();
  const hostname = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="bg-ccs-navy border-t border-white/10 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col items-center gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img
            src={ccsLogo}
            alt="CCS Logo"
            className="h-14 w-14 rounded-full object-cover border-2 border-[#FFC107]"
          />
          <span className="font-heading font-black text-2xl text-white">
            CCS <span className="text-[#FFC107]">Marketplace</span>
          </span>
        </div>
        <p className="text-white/60 text-sm text-center max-w-md">
          Complete Construction Solutions – One Platform for All Your
          Construction Needs.
        </p>

        {/* Social */}
        <div className="flex items-center gap-5">
          <a
            href="https://facebook.com"
            aria-label="Facebook"
            className="text-white/50 hover:text-[#FFC107] transition-colors"
          >
            <SiFacebook className="w-5 h-5" />
          </a>
          <a
            href="https://instagram.com"
            aria-label="Instagram"
            className="text-white/50 hover:text-[#FFC107] transition-colors"
          >
            <SiInstagram className="w-5 h-5" />
          </a>
          <a
            href="https://youtube.com"
            aria-label="YouTube"
            className="text-white/50 hover:text-[#FFC107] transition-colors"
          >
            <SiYoutube className="w-5 h-5" />
          </a>
        </div>

        <div className="w-full border-t border-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-3 text-xs text-white/50">
          <span>
            © {year} CCS Marketplace | Group of King Kingdom. All Rights
            Reserved.
          </span>
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${hostname}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#FFC107] transition-colors"
          >
            Built with ❤️ using caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <VisionSection />
        <WhoWeServeSection />
        <MarketplaceSection />
        <ServicesSection />
        <AIToolsSection />
        <HowItWorksSection />
        <WhyCCSSection />
        <TrustSystemSection />
        <BusinessModelSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
