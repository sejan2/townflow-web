import { useState } from "react";
import {
  MessageSquare, Calendar, Vote, AlertTriangle, Droplet, BookOpen,
  Briefcase, Wrench, HandHeart, Brain, Camera, Sparkles, MapPin,
  Bell, Users, ShieldCheck, ArrowRight, Languages,
} from "lucide-react";

type Lang = "en" | "bn";

const t = {
  en: {
    nav: { features: "Features", ai: "AI", platform: "Platform", join: "Join", early: "Early Access" },
    hero: {
      badge: "v1.0 · Community OS",
      title1: "Your town.",
      title2: "Reimagined.",
      desc: "townflow is the AI-powered hyper-local network where neighbors connect, donors help, residents report, and life moves together — at the speed of light.",
      cta1: "Join the network",
      cta2: "Explore features",
      stats: [
        { v: "9+", l: "Modules" },
        { v: "AI", l: "Native" },
        { v: "24/7", l: "Realtime" },
      ],
    },
    pillars: {
      tag: "// Everything local",
      title: "Built for the way your town actually lives.",
      desc: "From the corner shop to city hall — one network, every connection.",
      items: [
        { title: "Community Feed", desc: "Share moments, ask questions, post notices — a hyper-local feed scoped to your neighborhood and town." },
        { title: "Events & Festivals", desc: "Festivals, weddings, sports matches, town hall meetings — discover, RSVP and host with ease." },
        { title: "Town Polls", desc: "Vote on local issues — new roads, school improvements, market timing — your voice, your town." },
        { title: "Report Problems", desc: "Pothole on your street? Streetlight out? Photo-report it directly to your local government." },
        { title: "Blood Donor Network", desc: "Urgent O-negative needed nearby? Smart alerts reach eligible donors in your area within seconds." },
        { title: "Digital Library", desc: "E-books, school resources, and local archives — learning anywhere, anytime." },
        { title: "Local Jobs", desc: "Shop assistants, tutors, drivers, office staff — find work close to home, post listings free." },
        { title: "Local Services", desc: "Plumbers, electricians, tailors, tiffin services — hire trusted neighbors with ratings & reviews." },
        { title: "Volunteer Hub", desc: "Join relief drives, tree plantation, clean-up campaigns — match with NGOs and youth groups." },
      ],
    },
    ai: {
      tag: "The Smart Edge",
      title: "A network that thinks ahead.",
      desc: "AI handles the boring work so neighbors can focus on each other.",
      items: [
        { title: "AI Photo Reporting", desc: "Snap a pothole or broken bridge — our AI identifies, tags GPS, and routes it to the right department automatically." },
        { title: "Smart Blood Dispatcher", desc: "AI matches urgent requests with the right donors by blood group, location and eligibility — no more spam alerts." },
        { title: "Conversational AI Assistant", desc: "Search and chat naturally: 'Where's the nearest doctor?' — get instant, context-aware local answers." },
      ],
    },
    platform: {
      tag: "// Platform-wide",
      title: "Safe. Local. Verified.",
      desc: "Every townflow feature runs on trusted identity, granular privacy, accurate maps, and admin tools for local governments.",
      items: [
        "ID-verified identity (optional)",
        "Smart push — only what matters",
        "Hyper-local map & geofencing",
        "Admin panel for local government",
      ],
      cards: [
        { t: "Town Pulse", v: "Real-time sentiment" },
        { t: "E-Voting", v: "Secure & verified" },
        { t: "Library", v: "Digital archives" },
        { t: "Volunteers", v: "Match & mobilize" },
      ],
    },
    cta: {
      badge: "Now boarding",
      title: "Your town is waiting.",
      desc: "Be among the first towns on townflow. Free for residents, always.",
      cta1: "Get Early Access",
      cta2: "See all features",
    },
    footer: "© 2026 townflow // all rights reserved",
  },
  bn: {
    nav: { features: "ফিচারস", ai: "এআই", platform: "প্ল্যাটফর্ম", join: "যোগ দিন", early: "আর্লি অ্যাক্সেস" },
    hero: {
      badge: "v1.0 · কমিউনিটি ওএস",
      title1: "আপনার শহর।",
      title2: "নতুনভাবে।",
      desc: "townflow হলো এআই-চালিত হাইপার-লোকাল নেটওয়ার্ক — প্রতিবেশীরা সংযুক্ত হন, দাতারা সাহায্য করেন, বাসিন্দারা রিপোর্ট করেন, এবং জীবন এক সাথে এগিয়ে চলে — আলোর গতিতে।",
      cta1: "নেটওয়ার্কে যোগ দিন",
      cta2: "ফিচারস দেখুন",
      stats: [
        { v: "৯+", l: "মডিউল" },
        { v: "এআই", l: "নেটিভ" },
        { v: "২৪/৭", l: "রিয়েলটাইম" },
      ],
    },
    pillars: {
      tag: "// সবকিছু স্থানীয়",
      title: "আপনার শহরের প্রকৃত জীবনের জন্য তৈরি।",
      desc: "পাড়ার দোকান থেকে সিটি হল পর্যন্ত — একটি নেটওয়ার্ক, প্রতিটি সংযোগ।",
      items: [
        { title: "কমিউনিটি ফিড", desc: "মুহূর্ত শেয়ার করুন, প্রশ্ন করুন, নোটিশ পোস্ট করুন — আপনার এলাকা ও শহরের জন্য হাইপার-লোকাল ফিড।" },
        { title: "ইভেন্ট ও উৎসব", desc: "উৎসব, বিয়ে, খেলার ম্যাচ, টাউন হল মিটিং — সহজেই খুঁজুন, RSVP দিন এবং আয়োজন করুন।" },
        { title: "টাউন পোল", desc: "স্থানীয় বিষয়ে ভোট দিন — নতুন রাস্তা, স্কুল উন্নয়ন, বাজারের সময় — আপনার কণ্ঠ, আপনার শহর।" },
        { title: "সমস্যা রিপোর্ট", desc: "রাস্তায় গর্ত? স্ট্রিটলাইট নষ্ট? ছবি দিয়ে সরাসরি স্থানীয় সরকারের কাছে রিপোর্ট করুন।" },
        { title: "রক্তদাতা নেটওয়ার্ক", desc: "জরুরি O-নেগেটিভ প্রয়োজন? স্মার্ট অ্যালার্ট কয়েক সেকেন্ডেই কাছের যোগ্য দাতাদের কাছে পৌঁছায়।" },
        { title: "ডিজিটাল লাইব্রেরি", desc: "ই-বুক, স্কুল রিসোর্স, এবং স্থানীয় আর্কাইভ — যেকোনো জায়গায়, যেকোনো সময় শিখুন।" },
        { title: "স্থানীয় চাকরি", desc: "দোকান সহকারী, টিউটর, ড্রাইভার, অফিস স্টাফ — বাড়ির কাছেই কাজ খুঁজুন, বিনামূল্যে পোস্ট করুন।" },
        { title: "স্থানীয় সেবা", desc: "প্লাম্বার, ইলেকট্রিশিয়ান, দর্জি, টিফিন সার্ভিস — রেটিং ও রিভিউ সহ বিশ্বস্ত প্রতিবেশী ভাড়া নিন।" },
        { title: "ভলান্টিয়ার হাব", desc: "ত্রাণ কর্মসূচি, বৃক্ষরোপণ, পরিচ্ছন্নতা অভিযানে যোগ দিন — NGO ও যুব গ্রুপের সাথে যুক্ত হন।" },
      ],
    },
    ai: {
      tag: "স্মার্ট এজ",
      title: "এমন একটি নেটওয়ার্ক যা আগেভাগেই ভাবে।",
      desc: "এআই একঘেয়ে কাজ সামলায়, যাতে প্রতিবেশীরা একে অপরের প্রতি মনোযোগ দিতে পারেন।",
      items: [
        { title: "এআই ফটো রিপোর্টিং", desc: "গর্ত বা ভাঙা ব্রিজের ছবি তুলুন — আমাদের এআই শনাক্ত করে, GPS ট্যাগ করে এবং সঠিক বিভাগে পাঠায়।" },
        { title: "স্মার্ট ব্লাড ডিসপ্যাচার", desc: "এআই রক্তের গ্রুপ, অবস্থান ও যোগ্যতা অনুযায়ী জরুরি অনুরোধকে সঠিক দাতার সাথে মেলায় — আর কোনো স্প্যাম নয়।" },
        { title: "কথোপকথনমূলক এআই সহকারী", desc: "স্বাভাবিকভাবে চ্যাট করুন: 'নিকটতম ডাক্তার কোথায়?' — তাৎক্ষণিক, প্রাসঙ্গিক স্থানীয় উত্তর পান।" },
      ],
    },
    platform: {
      tag: "// প্ল্যাটফর্ম-জুড়ে",
      title: "নিরাপদ। স্থানীয়। যাচাইকৃত।",
      desc: "townflow-এর প্রতিটি ফিচার চলে বিশ্বস্ত পরিচয়, সূক্ষ্ম গোপনীয়তা, নির্ভুল মানচিত্র এবং স্থানীয় সরকারের জন্য অ্যাডমিন টুলসের উপর।",
      items: [
        "এনআইডি-যাচাইকৃত পরিচয় (ঐচ্ছিক)",
        "স্মার্ট পুশ — শুধু যা গুরুত্বপূর্ণ",
        "হাইপার-লোকাল মানচিত্র ও জিওফেন্সিং",
        "স্থানীয় সরকারের জন্য অ্যাডমিন প্যানেল",
      ],
      cards: [
        { t: "টাউন পালস", v: "রিয়েল-টাইম সেন্টিমেন্ট" },
        { t: "ই-ভোটিং", v: "নিরাপদ ও যাচাইকৃত" },
        { t: "লাইব্রেরি", v: "ডিজিটাল আর্কাইভ" },
        { t: "ভলান্টিয়ার", v: "মিলান ও সংগঠিত করুন" },
      ],
    },
    cta: {
      badge: "এখনই বোর্ডিং",
      title: "আপনার শহর অপেক্ষা করছে।",
      desc: "townflow-এ প্রথম শহরগুলোর মধ্যে থাকুন। বাসিন্দাদের জন্য সবসময় বিনামূল্যে।",
      cta1: "আর্লি অ্যাক্সেস নিন",
      cta2: "সব ফিচার দেখুন",
    },
    footer: "© ২০২৬ townflow // সর্বস্বত্ব সংরক্ষিত",
  },
};

const pillarIcons = [MessageSquare, Calendar, Vote, AlertTriangle, Droplet, BookOpen, Briefcase, Wrench, HandHeart];
const aiIcons = [Camera, Sparkles, Brain];
const platformIcons = [ShieldCheck, Bell, MapPin, Users];

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const c = t[lang];
  const bnFont = lang === "bn" ? "font-bn" : "";

  return (
    <div className={`min-h-screen bg-background text-foreground overflow-x-hidden ${bnFont}`}>

      {/* Nav */}
      <header className="fixed top-0 inset-x-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-gradient-hero shadow-glow grid place-items-center text-primary-foreground font-bold font-mono">tf</div>
            <span className="font-display font-bold text-lg tracking-tight">townflow</span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm text-muted-foreground font-medium">
            <a href="#pillars" className="hover:text-primary transition-colors">{c.nav.features}</a>
            <a href="#ai" className="hover:text-primary transition-colors">{c.nav.ai}</a>
            <a href="#modules" className="hover:text-primary transition-colors">{c.nav.platform}</a>
            <a href="#cta" className="hover:text-primary transition-colors">{c.nav.join}</a>
          </nav>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === "en" ? "bn" : "en")}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-border bg-card/60 backdrop-blur text-xs font-semibold hover:border-primary/50 transition"
              aria-label="Toggle language"
            >
              <Languages className="w-3.5 h-3.5" />
              {lang === "en" ? "বাংলা" : "EN"}
            </button>
            <a href="#cta" className="hidden sm:inline-flex items-center gap-2 bg-gradient-hero text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-glow transition shadow-card">
              {c.nav.early} <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-24 bg-gradient-soft overflow-hidden">
        <div className="absolute inset-0 grid-bg opacity-40" />
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-primary/20 blur-3xl animate-pulse-glow" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-accent/20 blur-3xl animate-pulse-glow" />

        <div className="relative max-w-5xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card/60 backdrop-blur border border-border text-xs font-mono uppercase tracking-widest">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            {c.hero.badge}
          </span>
          <h1 className="mt-8 text-6xl md:text-8xl font-bold font-display leading-[0.95] tracking-tight">
            {c.hero.title1}<br />
            <span className="text-gradient">{c.hero.title2}</span>
          </h1>
          <p className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {c.hero.desc}
          </p>
          <div className="mt-10 flex flex-wrap gap-3 justify-center">
            <a href="#cta" className="px-7 py-3.5 rounded-lg bg-gradient-hero text-primary-foreground font-semibold shadow-elegant hover:shadow-glow transition-all">
              {c.hero.cta1}
            </a>
            <a href="#pillars" className="px-7 py-3.5 rounded-lg bg-card/60 backdrop-blur border border-border font-semibold hover:border-primary/50 transition">
              {c.hero.cta2}
            </a>
          </div>
          <div className="mt-16 grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {c.hero.stats.map((s) => (
              <div key={s.l} className="text-center">
                <div className="text-3xl md:text-4xl font-bold font-display text-gradient">{s.v}</div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground mt-1 font-mono">{s.l}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section id="pillars" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="text-xs font-mono uppercase tracking-widest text-primary">{c.pillars.tag}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold font-display">{c.pillars.title}</h2>
            <p className="mt-4 text-muted-foreground text-lg">{c.pillars.desc}</p>
          </div>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {c.pillars.items.map((p, i) => {
              const Icon = pillarIcons[i];
              return (
                <div key={p.title} className="group relative p-7 rounded-xl bg-card border border-border hover:border-primary/50 transition-all hover:-translate-y-1">
                  <div className="absolute inset-0 rounded-xl bg-gradient-hero opacity-0 group-hover:opacity-5 transition" />
                  <div className="relative w-12 h-12 rounded-lg bg-gradient-hero/10 border border-primary/30 grid place-items-center text-primary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="relative mt-5 text-xl font-bold font-display">{p.title}</h3>
                  <p className="relative mt-2 text-muted-foreground leading-relaxed text-sm">{p.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI Edge */}
      <section id="ai" className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-hero opacity-10" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        <div className="relative max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/40 bg-primary/5 backdrop-blur text-xs font-mono uppercase tracking-widest text-primary">
              <Sparkles className="w-3.5 h-3.5" /> {c.ai.tag}
            </span>
            <h2 className="mt-4 text-4xl md:text-5xl font-bold font-display">{c.ai.title}</h2>
            <p className="mt-4 text-muted-foreground text-lg">{c.ai.desc}</p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-5">
            {c.ai.items.map((a, i) => {
              const Icon = aiIcons[i];
              return (
                <div key={a.title} className="p-7 rounded-xl bg-card/70 backdrop-blur border border-primary/20 hover:border-primary/60 hover:shadow-glow transition">
                  <div className="w-12 h-12 rounded-lg bg-gradient-hero grid place-items-center text-primary-foreground shadow-glow">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="mt-5 text-xl font-bold font-display">{a.title}</h3>
                  <p className="mt-2 text-muted-foreground leading-relaxed text-sm">{a.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Platform */}
      <section id="modules" className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-primary">{c.platform.tag}</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-bold font-display">{c.platform.title}</h2>
            <p className="mt-4 text-muted-foreground text-lg">{c.platform.desc}</p>
            <ul className="mt-8 space-y-3">
              {c.platform.items.map((label, i) => {
                const Icon = platformIcons[i];
                return (
                  <li key={label} className="flex items-center gap-4 p-3 rounded-lg border border-border bg-card/50">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/30 grid place-items-center text-primary">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-medium">{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {c.platform.cards.map((card, i) => {
              const glow = i === 0 || i === 3;
              return (
                <div
                  key={i}
                  className={`p-6 rounded-xl border transition ${glow ? "bg-gradient-hero text-primary-foreground border-transparent shadow-glow" : "bg-card border-border"} ${i % 3 === 0 ? "translate-y-6" : ""}`}
                >
                  <div className="text-xs uppercase tracking-widest opacity-75 font-mono">{card.v}</div>
                  <div className="mt-2 text-2xl font-bold font-display">{card.t}</div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 px-6">
        <div className="max-w-5xl mx-auto p-12 md:p-16 rounded-2xl border border-primary/30 bg-card/60 backdrop-blur text-center shadow-elegant relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-primary/30 blur-3xl animate-pulse-glow" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-accent/30 blur-3xl animate-pulse-glow" />
          <span className="relative inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/40 text-xs font-mono uppercase tracking-widest text-primary">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" /> {c.cta.badge}
          </span>
          <h2 className="relative mt-6 text-4xl md:text-6xl font-bold font-display">{c.cta.title}</h2>
          <p className="relative mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{c.cta.desc}</p>
          <div className="relative mt-8 flex flex-wrap gap-3 justify-center">
            <a href="mailto:hello@townflow.app" className="px-7 py-3.5 rounded-lg bg-gradient-hero text-primary-foreground font-semibold shadow-glow hover:scale-105 transition">
              {c.cta.cta1}
            </a>
            <a href="#pillars" className="px-7 py-3.5 rounded-lg border border-border bg-card/60 backdrop-blur hover:border-primary/50 transition font-semibold">
              {c.cta.cta2}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-10 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-md bg-gradient-hero grid place-items-center text-primary-foreground font-bold font-mono text-xs">tf</div>
            <span className="font-display font-bold text-foreground">townflow</span>
            <span className="font-mono text-xs">— community.os</span>
          </div>
          <div className="font-mono text-xs">{c.footer}</div>
        </div>
      </footer>

    </div>
  );
}
