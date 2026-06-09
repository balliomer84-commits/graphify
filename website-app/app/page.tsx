'use client'

import { SplineScene } from "@/components/ui/splite"
import { Card } from "@/components/ui/card"
import { Spotlight } from "@/components/ui/spotlight"
import { Badge } from "@/components/ui/badge"
import {
  Network,
  Link2,
  MessageSquare,
  ShieldCheck,
  RefreshCw,
  Globe,
  GitMerge,
  Plug,
  BarChart2,
  Download,
  Terminal,
  Copy,
  Check,
  Menu,
  X,
} from "lucide-react"
import { useState } from "react"

function GithubIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

const PLATFORMS = [
  "Claude Code", "Cursor", "Codex", "OpenCode", "Kilo Code",
  "GitHub Copilot CLI", "VS Code Copilot", "Aider", "Gemini CLI",
  "Amp", "Kiro IDE/CLI", "Factory Droid", "Trae", "OpenClaw",
  "Hermes", "Kimi Code", "Pi coding agent", "Devin CLI", "Google Antigravity",
]

const FEATURES = [
  { icon: Network,       title: "God Nodes",             desc: "Surfaces the most-connected concepts. Everything flows through these — found in seconds." },
  { icon: Link2,         title: "Surprising Connections", desc: "Links across files and modules, ranked by how unexpected they are." },
  { icon: MessageSquare, title: 'The "Why" Layer',        desc: '# NOTE:, # WHY:, # HACK: and docstrings become first-class graph nodes.' },
  { icon: ShieldCheck,   title: "Confidence Tags",        desc: "Every edge is marked EXTRACTED, INFERRED, or AMBIGUOUS — no guessing what's real." },
  { icon: RefreshCw,     title: "Incremental Updates",    desc: "Re-extract only changed files with --update. Hook into git for automatic rebuilds." },
  { icon: Globe,         title: "Interactive HTML Graph", desc: "Open graph.html in any browser. Click, filter by community, search by name." },
  { icon: GitMerge,      title: "Multi-graph Merge",      desc: "Combine graphs from multiple repos: graphify merge-graphs a.json b.json" },
  { icon: Plug,          title: "MCP Server",             desc: "Expose your graph as an MCP stdio server so any MCP-aware client can query it." },
  { icon: BarChart2,     title: "Call-flow Architecture", desc: "Export Mermaid architecture pages: graphify export callflow-html" },
]

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      onClick={() => {
        navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 1800)
      }}
      className="text-[var(--muted-foreground)] hover:text-emerald-400 transition-colors p-1 rounded"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
    </button>
  )
}

function GraphLogo() {
  return (
    <svg className="w-7 h-7 shrink-0" viewBox="0 0 48 48" aria-label="Graphify">
      <circle cx="24" cy="24" r="11" fill="none" stroke="#22c55e" strokeWidth=".4" opacity=".18"/>
      <line stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" opacity=".9" x1="24" y1="24" x2="10" y2="11"/>
      <line stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" opacity=".9" x1="24" y1="24" x2="39" y2="14"/>
      <line stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" opacity=".9" x1="24" y1="24" x2="38" y2="36"/>
      <line stroke="#4ade80" strokeWidth="1.2" strokeLinecap="round" opacity=".9" x1="24" y1="24" x2="11" y2="37"/>
      <line stroke="#22c55e" strokeWidth="1.1" strokeLinecap="round" opacity=".55" fill="none" x1="10" y1="11" x2="39" y2="14"/>
      <line stroke="#22c55e" strokeWidth="1.1" strokeLinecap="round" opacity=".55" fill="none" x1="38" y1="36" x2="11" y2="37"/>
      <circle fill="#040806" stroke="#22c55e" strokeWidth="1.3" cx="10" cy="11" r="2.6"/>
      <circle fill="#22c55e" cx="10" cy="11" r="1.1"/>
      <circle fill="#040806" stroke="#22c55e" strokeWidth="1.3" cx="39" cy="14" r="2.6"/>
      <circle fill="#22c55e" cx="39" cy="14" r="1.1"/>
      <circle fill="#040806" stroke="#f59e0b" strokeWidth="1.3" cx="38" cy="36" r="2.8"/>
      <circle fill="#f59e0b" cx="38" cy="36" r="1.25"/>
      <circle fill="#040806" stroke="#22c55e" strokeWidth="1.3" cx="11" cy="37" r="2.6"/>
      <circle fill="#22c55e" cx="11" cy="37" r="1.1"/>
      <circle fill="#0a1410" stroke="#4ade80" strokeWidth="1.6" cx="24" cy="24" r="4.4"/>
      <circle fill="#4ade80" cx="24" cy="24" r="1.8"/>
    </svg>
  )
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="relative z-10 min-h-screen">

      {/* ── NAV ── */}
      <nav className="sticky top-0 z-50 bg-[var(--background)]/80 backdrop-blur-md border-b border-[var(--border)]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2 font-bold text-[var(--foreground)] shrink-0">
            <GraphLogo />
            <span>Graphify</span>
          </div>

          {/* Desktop links */}
          <ul className="hidden md:flex gap-6 text-sm text-[var(--muted-foreground)]">
            {["Features", "Platforms", "Install"].map(l => (
              <li key={l}>
                <a href={`#${l.toLowerCase()}`} className="hover:text-emerald-400 transition-colors">
                  {l}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href="https://pypi.org/project/graphifyy/"
              className="flex items-center gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-[#021005] text-sm font-semibold px-3 py-1.5 rounded-md transition-colors"
            >
              <Download size={13} />
              <span className="hidden sm:inline">Install</span>
            </a>
            {/* Mobile menu toggle */}
            <button
              className="md:hidden text-[var(--muted-foreground)] hover:text-emerald-400 transition-colors p-1"
              onClick={() => setMenuOpen(o => !o)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {menuOpen && (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--background)]/95 px-4 py-4 flex flex-col gap-4">
            {["Features", "Platforms", "Install"].map(l => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="text-sm text-[var(--muted-foreground)] hover:text-emerald-400 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* ── HERO ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 sm:pt-16 pb-6 sm:pb-8">
        <Card className="w-full bg-black/[0.96] relative overflow-hidden border-[var(--border)]">
          <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

          {/* Stack vertically on mobile, side-by-side on md+ */}
          <div className="flex flex-col md:flex-row md:h-[560px]">

            {/* Left — text */}
            <div className="flex-1 p-6 sm:p-10 relative z-10 flex flex-col justify-center">
              <Badge variant="outline" className="mb-5 w-fit text-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                20+ AI coding assistants
              </Badge>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                Your codebase,<br />mapped as a<br />knowledge graph
              </h1>

              <p className="mt-4 text-neutral-400 max-w-sm text-sm leading-relaxed">
                Type{" "}
                <code className="text-emerald-400 font-mono bg-emerald-500/10 px-1.5 py-0.5 rounded">
                  /graphify .
                </code>{" "}
                in your AI assistant. Get a queryable knowledge graph of your entire project in seconds.
              </p>

              <div className="mt-6 flex gap-3 flex-wrap">
                <a
                  href="https://pypi.org/project/graphifyy/"
                  className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#021005] font-semibold px-4 py-2.5 rounded-lg transition-colors text-sm"
                >
                  <Download size={14} /> Install free
                </a>
                <a
                  href="https://github.com/safishamsi/graphify"
                  className="flex items-center gap-2 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 font-semibold px-4 py-2.5 rounded-lg transition-colors text-sm"
                >
                  <GithubIcon size={14} /> GitHub
                </a>
              </div>
            </div>

            {/* Right — 3D scene (hidden on very small screens to save space, shown sm+) */}
            <div className="flex-1 relative min-h-[280px] sm:min-h-[340px] md:min-h-0">
              <SplineScene
                scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>
      </section>

      {/* ── INSTALL STRIP ── */}
      <section id="install" className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-16">
        <div className="flex items-center gap-2 sm:gap-3 bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 sm:px-6 py-3 sm:py-4 font-mono text-xs sm:text-sm w-fit mx-auto max-w-full overflow-x-auto">
          <Terminal size={14} className="text-emerald-400 shrink-0" />
          <span className="text-[var(--muted-foreground)] shrink-0">$</span>
          <span className="text-emerald-400 whitespace-nowrap">uv tool install graphifyy</span>
          <CopyButton text="uv tool install graphifyy" />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mt-5">
          {[
            { name: "graph.html",      desc: "Interactive node graph — click, filter, search" },
            { name: "GRAPH_REPORT.md", desc: "God nodes, connections, suggested questions" },
            { name: "graph.json",      desc: "Full graph — query without re-reading files" },
          ].map(f => (
            <div key={f.name} className="bg-[var(--card)] border border-[var(--border)] rounded-xl px-4 py-3 w-full sm:w-56">
              <div className="font-mono text-xs text-emerald-400 mb-1">{f.name}</div>
              <div className="text-xs text-[var(--muted-foreground)]">{f.desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="text-xs font-bold tracking-widest uppercase text-emerald-500 mb-2">Features</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-3">
          Everything you need to understand a codebase
        </h2>
        <p className="text-[var(--muted-foreground)] mb-8 text-sm sm:text-base max-w-xl">
          Built for large, messy, real-world repositories — not toy examples.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <Card
              key={title}
              className="p-5 bg-[var(--card)] border-[var(--border)] hover:border-emerald-500/40 transition-colors group"
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-3 group-hover:bg-emerald-500/20 transition-colors">
                <Icon size={16} className="text-emerald-400" />
              </div>
              <h3 className="font-semibold text-[var(--foreground)] mb-1.5 text-sm">{title}</h3>
              <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* ── TERMINAL DEMO ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="bg-[#050d08] border border-[var(--border)] rounded-xl overflow-hidden">
          <div className="bg-[var(--card)] border-b border-[var(--border)] px-4 py-2.5 flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
            <span className="flex-1 text-center text-xs text-[var(--muted-foreground)]">graphify — your-project</span>
          </div>
          <pre className="p-4 sm:p-6 font-mono text-xs sm:text-sm leading-6 sm:leading-7 overflow-x-auto whitespace-pre-wrap break-words">
            <span className="text-[#3a5040]">$ </span>
            <span className="text-emerald-400">/graphify .</span>{"\n\n"}
            <span className="text-[#6b9b7a]">  Extracting  439 files …{"\n"}</span>
            <span className="text-[#6b9b7a]">  Building graph  (nodes: 1 247, edges: 4 831) …{"\n"}</span>
            <span className="text-[#6b9b7a]">  Clustering  12 communities …{"\n\n"}</span>
            <span className="text-amber-400">  ✓ graphify-out/graph.html{"\n"}</span>
            <span className="text-amber-400">  ✓ graphify-out/GRAPH_REPORT.md{"\n"}</span>
            <span className="text-amber-400">  ✓ graphify-out/graph.json{"\n\n"}</span>
            <span className="text-[#3a5040]">$ </span>
            <span className="text-emerald-400">/graphify query &quot;auth → database?&quot;</span>{"\n\n"}
            <span className="text-[#6b9b7a]">  Path: AuthService → TokenStore → DatabasePool{"\n"}</span>
            <span className="text-[#6b9b7a]">  via: session_id (EXTRACTED), pool_acquire (INFERRED)</span>
          </pre>
        </div>
      </section>

      {/* ── PLATFORMS ── */}
      <section id="platforms" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <div className="text-xs font-bold tracking-widest uppercase text-emerald-500 mb-2">Platforms</div>
        <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-3">
          Works in every AI coding assistant
        </h2>
        <p className="text-[var(--muted-foreground)] mb-6 text-sm">
          One install command per platform. Remove everything with{" "}
          <code className="font-mono text-emerald-400 bg-emerald-500/10 px-1 py-0.5 rounded text-xs">
            graphify uninstall
          </code>
        </p>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map(p => (
            <div
              key={p}
              className="flex items-center gap-1.5 bg-[var(--card)] border border-[var(--border)] rounded-lg px-2.5 py-1.5 text-xs text-[var(--foreground)]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
              {p}
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16 sm:pb-20">
        <Card className="bg-gradient-to-br from-[#061209] to-[#0a1e10] border-emerald-500/25 px-6 py-12 sm:p-16 text-center">
          <div className="text-xs font-bold tracking-widest uppercase text-emerald-500 mb-3">Get started</div>
          <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-3">
            Start mapping your codebase today
          </h2>
          <p className="text-[var(--muted-foreground)] mb-8 text-sm">
            Two commands. Your entire project as a knowledge graph.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center items-center">
            <a
              href="https://pypi.org/project/graphifyy/"
              className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#021005] font-semibold px-6 py-3 rounded-lg transition-colors w-full sm:w-auto justify-center"
            >
              <Download size={16} /> Install graphifyy
            </a>
            <a
              href="https://github.com/safishamsi/graphify"
              className="flex items-center gap-2 border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 font-semibold px-6 py-3 rounded-lg transition-colors w-full sm:w-auto justify-center"
            >
              <GithubIcon size={16} /> View on GitHub
            </a>
          </div>
        </Card>
      </section>

      {/* ── FOOTER ── */}
      <footer className="border-t border-[var(--border)] max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row gap-4 items-center justify-between text-xs sm:text-sm text-[var(--muted-foreground)]">
        <div>© 2026 Graphify · graphifylabs.ai</div>
        <div className="flex flex-wrap gap-4 justify-center">
          {[
            { label: "GitHub",   href: "https://github.com/safishamsi/graphify" },
            { label: "PyPI",     href: "https://pypi.org/project/graphifyy/" },
            { label: "X",        href: "https://x.com/graphifyy" },
            { label: "LinkedIn", href: "https://www.linkedin.com/in/safi-shamsi" },
          ].map(({ label, href }) => (
            <a key={label} href={href} className="hover:text-emerald-400 transition-colors">{label}</a>
          ))}
        </div>
      </footer>
    </main>
  )
}
