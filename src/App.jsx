import React, { useMemo, useState } from "react";
import { Search, ExternalLink, Coffee, Code2, Heart, Sparkles, Mail, CheckCircle2, ArrowRight, Filter } from "lucide-react";

const apps = [
  {
    title: "FrogFocus",
    category: "Productivity",
    tagline: "Prioritize visually. Finish what matters.",
    description: "A simple visual focus tool for choosing the few tasks that deserve your energy today.",
    status: "Ready",
    gumroad: "https://melody8784.gumroad.com/l/ddiga",
    tags: ["Focus", "Tasks", "ABCDE"],
    votes: 24,
  },
  {
    title: "Recurring Expense & Paycheck Tracker",
    category: "Money",
    tagline: "Know where your paycheck is going before it disappears.",
    description: "Track recurring bills, income timing, and monthly financial pressure in one clean view.",
    status: "Ready",
    gumroad: "https://melody8784.gumroad.com/l/ckaev",
    tags: ["Budget", "Bills", "Clarity"],
    votes: 31,
  },
  {
    title: "Conception Planning Execution",
    category: "Planning",
    tagline: "Turn a task into a concept, plan, and execution list.",
    description: "A structured thinking tool for breaking vague ideas into clear next steps.",
    status: "Beta",
    gumroad: "https://melody8784.gumroad.com/l/cdbtll",
    tags: ["Planning", "AI", "Execution"],
    votes: 29,
  },
  {
    title: "100 Day Together Respect Random Pick",
    category: "Relationships",
    tagline: "Small prompts for better conversations and mutual respect.",
    description: "Randomly choose relationship reflection prompts and small actions to do together.",
    status: "Ready",
    gumroad: "https://melody8784.gumroad.com/l/zfsug",
    tags: ["Respect", "Reflection", "Couples"],
    votes: 27,
  },
  {
    title: "VideoNoteTaker",
    category: "Learning",
    tagline: "Capture useful notes while watching videos.",
    description: "A simple note-taking system for turning videos into ideas, lessons, and action items.",
    status: "Coming Soon",
    gumroad: "https://melody8784.gumroad.com/l/znkik",
    tags: ["Learning", "Notes", "Videos"],
    votes: 18,
  },
  {
    title: "LearnAndReviewApp",
    category: "Learning",
    tagline: "Learn key ideas through review and reflection.",
    description: "A lightweight study tool for saving, reviewing, and strengthening important concepts.",
    status: "Ready",
    gumroad: "https://melody8784.gumroad.com/l/wbmmz",
    tags: ["Study", "Review", "Memory"],
    votes: 21,
  },
  {
    title: "Minimal Task Manager",
    category: "Productivity",
    tagline: "A calm task manager for simple daily progress.",
    description: "A clean CRUD task tracker without the noise of large productivity platforms.",
    status: "Ready",
    gumroad: "https://melody8784.gumroad.com/l/cdhtz",
    tags: ["Tasks", "CRUD", "Simple"],
    votes: 20,
  },
  {
    title: "Confident Asking & Boundary Play",
    category: "Relationships",
    tagline: "Practice asking clearly without overexplaining.",
    description: "A communication practice tool for boundaries, requests, and confidence-building scripts.",
    status: "Beta",
    gumroad: "https://melody8784.gumroad.com/l/vfsgzy",
    tags: ["Boundaries", "Confidence", "Practice"],
    votes: 16,
  },
  {
    title: "PowerOfThree",
    category: "Productivity",
    tagline: "Choose three meaningful things and move forward.",
    description: "A focused daily tool for narrowing attention to three important actions.",
    status: "Ready",
    gumroad: "https://melody8784.gumroad.com/l/qgdcqp",
    tags: ["Focus", "Daily", "Momentum"],
    votes: 22,
  },
];

const categories = ["All", "Productivity", "Planning", "Learning", "Relationships", "Money"];

function Badge({ children }) {
  return <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">{children}</span>;
}

function AppCard({ app, onVote }) {
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white shadow-sm">
          <Code2 size={22} />
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">{app.status}</span>
      </div>

      <p className="mb-2 text-sm font-semibold text-indigo-600">{app.category}</p>
      <h3 className="text-xl font-bold tracking-tight text-slate-950">{app.title}</h3>
      <p className="mt-2 text-sm font-semibold text-slate-700">{app.tagline}</p>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{app.description}</p>

      <div className="mt-5 flex flex-wrap gap-2">
        {app.tags.map((tag) => (
          <Badge key={tag}>{tag}</Badge>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <a
          href={app.gumroad}
          target="_blank"
          rel="noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
        >
          View App <ExternalLink size={16} />
        </a>
        <button
          onClick={() => onVote(app.title)}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-800 transition hover:border-indigo-300 hover:bg-indigo-50"
        >
          Vote <Heart size={16} />
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-slate-500">{app.votes} people interested</p>
    </article>
  );
}

export default function App() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selectedVotes, setSelectedVotes] = useState([]);

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;
    const email = form.email.value;
    const vote = form.vote.value;

    const response = await fetch("/api/vote", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        vote,
        source: "portfolio-page",
      }),
    });

    if (response.ok) {
      alert("Thank you! Your vote was submitted.");
      form.reset();
    } else {
      alert("Something went wrong. Please try again.");
    }
  }

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const matchesCategory = category === "All" || app.category === category;
      const searchText = `${app.title} ${app.category} ${app.tagline} ${app.description} ${app.tags.join(" ")}`.toLowerCase();
      const matchesSearch = searchText.includes(query.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, query]);

  function handleVote(title) {
    setSelectedVotes((current) => (current.includes(title) ? current.filter((item) => item !== title) : [...current, title]));
  }

  const voteText = selectedVotes.length ? selectedVotes.join(", ") : "No apps selected yet";

  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <nav className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <Sparkles size={20} />
            </div>
            <div>
              <p className="font-bold leading-tight">Small App Studio</p>
              <p className="text-xs text-slate-500">Tools for clearer daily life</p>
            </div>
          </a>

          <div className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
            <a href="#apps" className="hover:text-slate-950">Apps</a>
            <a href="#vote" className="hover:text-slate-950">Vote</a>
            <a href="#about" className="hover:text-slate-950">About</a>
          </div>
        </div>
      </nav>

      <section id="top" className="mx-auto grid max-w-7xl gap-10 px-5 pb-16 pt-16 lg:grid-cols-[1.05fr_.95fr] lg:items-center lg:pt-24">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            <CheckCircle2 size={16} className="text-emerald-600" />
            A growing portfolio of practical desktop tools
          </div>

          <h1 className="max-w-4xl text-5xl font-black tracking-tight text-slate-950 md:text-6xl">
            Small apps for focus, planning, learning, and everyday clarity.
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            I build simple tools that solve real problems: organizing tasks, tracking money, reviewing ideas, improving communication, and turning scattered thoughts into clear next steps.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#apps" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-6 py-4 font-semibold text-white shadow-sm transition hover:bg-slate-800">
              Browse the Apps <ArrowRight size={18} />
            </a>
            <a href="#vote" className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-4 font-semibold text-slate-800 transition hover:bg-slate-50">
              Help Pick What Releases Next
            </a>
          </div>
        </div>

        <div className="rounded-[2rem] border border-slate-200 bg-white p-4 shadow-xl">
          <div className="rounded-[1.5rem] bg-slate-950 p-6 text-white">
            <p className="text-sm font-medium text-slate-300">Current release board</p>
            <div className="mt-6 space-y-4">
              {apps.slice(0, 4).map((app, index) => (
                <div key={app.title} className="flex items-center justify-between rounded-2xl bg-white/10 p-4">
                  <div>
                    <p className="text-sm text-slate-400">#{index + 1}</p>
                    <p className="font-semibold">{app.title}</p>
                  </div>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-950">{app.votes} votes</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="apps" className="mx-auto max-w-7xl px-5 py-10">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-indigo-600">App Portfolio</p>
            <h2 className="text-3xl font-black tracking-tight text-slate-950 md:text-4xl">Explore the tools</h2>
            <p className="mt-3 max-w-2xl text-slate-600">Pick the apps you would most like to see released with the full app, walkthrough, and code.</p>
          </div>

          <div className="flex w-full flex-col gap-3 md:w-auto md:min-w-[360px]">
            <label className="relative block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search apps..."
                className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
              />
            </label>
          </div>
        </div>

        <div className="mb-8 flex flex-wrap gap-2">
          <span className="inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-slate-500"><Filter size={16} /> Filter:</span>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${category === item ? "bg-slate-950 text-white" : "bg-white text-slate-600 hover:bg-slate-100"}`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredApps.map((app) => (
            <AppCard key={app.title} app={app} onVote={handleVote} />
          ))}
        </div>
      </section>

      <section id="vote" className="mx-auto max-w-7xl px-5 py-16">
        <div className="grid gap-6 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm md:grid-cols-[1fr_.9fr] md:p-10">
          <div>
            <p className="mb-2 text-sm font-bold uppercase tracking-widest text-indigo-600">Help shape the roadmap</p>
            <h2 className="text-3xl font-black tracking-tight text-slate-950">Which apps should I release next?</h2>
            <p className="mt-4 leading-7 text-slate-600">
              Select the tools you want most. I’ll use the feedback to decide which apps get full walkthroughs, code releases, videos, and upgraded versions first.
            </p>
            <div className="mt-6 rounded-2xl bg-slate-50 p-4 text-sm text-slate-700">
              <p className="font-bold">Your picks:</p>
              <p className="mt-1">{voteText}</p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl bg-slate-950 p-6 text-white"
          >
            <label className="text-sm font-semibold text-slate-300">Your email</label>
            <input
              name="email"
              type="email"
              required
              className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-white/10"
              placeholder="you@example.com"
            />
            <label className="mt-4 block text-sm font-semibold text-slate-300">What should I build/release next?</label>
            <textarea
              name="vote"
              required
              className="mt-2 min-h-28 w-full rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-white outline-none placeholder:text-slate-400 focus:ring-4 focus:ring-white/10"
              placeholder="Tell me which app you want and why..."
            />
            <button
              type="submit"
              className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-slate-950 transition hover:bg-slate-100">
              Send My Vote <Mail size={18} />
            </button>
            <p className="mt-3 text-xs leading-5 text-slate-400">For now this is a front-end form. Connect it later to Google Forms, Formspree, Airtable, or your existing Google Sheets lead setup.</p>
          </form>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-5 pb-16">
        <div className="rounded-[2rem] bg-slate-100 p-8 md:p-10">
          <p className="mb-2 text-sm font-bold uppercase tracking-widest text-indigo-600">About the builder</p>
          <h2 className="text-3xl font-black tracking-tight text-slate-950">I build small practical systems, then share the process.</h2>
          <p className="mt-4 max-w-3xl leading-8 text-slate-600">
            These apps started as personal tools for focus, organization, reflection, money clarity, and better conversations. Now I’m turning them into a public portfolio so people can help decide which tools should become full releases, tutorials, and downloadable products.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a href="https://buymeacoffee.com/michelled09" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3 font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50">
              Follow on Buy Me a Coffee <Coffee size={18} />
            </a>
            <a href="https://melody8784.gumroad.com" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-2 rounded-2xl bg-slate-950 px-5 py-3 font-semibold text-white shadow-sm transition hover:bg-slate-800">
              Visit Gumroad Store <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white px-5 py-8 text-center text-sm text-slate-500">
        <p>Small App Studio — practical tools for clearer thinking, better planning, and everyday momentum.</p>
      </footer>
    </main>
  );
}
