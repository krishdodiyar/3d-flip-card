import FlipCard from "./components/FlipCard";
import TiltCard from "./components/TiltCard";

/* ---------- Card 1: Travel destination (horizontal flip) ---------- */
const TravelCard = () => (
  <FlipCard
    className="h-[420px] w-full"
    front={
      <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl shadow-cyan-500/20 ring-1 ring-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
        <div className="absolute top-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Featured · Hover to flip
        </div>
        <div className="absolute right-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-slate-900">
          ★ 4.9
        </div>
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">
            Switzerland
          </p>
          <h3 className="mt-2 text-3xl font-bold">The Alps</h3>
          <p className="mt-1 text-sm text-white/70">
            Snow-capped peaks & alpine villages
          </p>
        </div>
      </div>
    }
    back={
      <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-cyan-500 via-blue-600 to-indigo-700 p-7 text-white shadow-2xl shadow-cyan-500/30 ring-1 ring-white/10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-100/80">
            Trip Details
          </p>
          <h3 className="mt-2 text-2xl font-bold">7-Day Alpine Escape</h3>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Hike legendary trails, ride cog railways to glacial viewpoints, and
            stay in handpicked mountain chalets.
          </p>
          <ul className="mt-5 space-y-2 text-sm">
            {[
              "Private guided hikes",
              "Helicopter glacier tour",
              "Boutique chalet stays",
              "All meals included",
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <svg
                  className="h-4 w-4 text-cyan-200"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.7 5.3a1 1 0 010 1.4l-8 8a1 1 0 01-1.4 0l-4-4a1 1 0 011.4-1.4L8 12.6l7.3-7.3a1 1 0 011.4 0z"
                    clipRule="evenodd"
                  />
                </svg>
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs text-white/70">From</p>
            <p className="text-3xl font-extrabold">
              $2,499
              <span className="text-sm font-normal text-white/70">/pp</span>
            </p>
          </div>
          <button className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-blue-700 shadow-lg transition hover:scale-105 hover:bg-cyan-50">
            Book Now →
          </button>
        </div>
      </div>
    }
  />
);

/* ---------- Card 2: Team member (vertical flip) ---------- */
const TeamCard = () => (
  <FlipCard
    direction="vertical"
    className="h-[420px] w-full"
    front={
      <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-rose-100 via-orange-50 to-amber-100 p-6 shadow-2xl shadow-rose-300/30 ring-1 ring-rose-200">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-rose-300/40 blur-2xl" />
        <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-amber-300/40 blur-2xl" />
        <div className="relative animate-float">
          <div className="absolute inset-0 -m-2 rounded-full bg-gradient-to-tr from-rose-500 via-orange-400 to-amber-400 blur-md opacity-70" />
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80"
            alt="Maya Chen"
            className="relative h-36 w-36 rounded-full border-4 border-white object-cover shadow-xl"
          />
        </div>
        <h3 className="mt-6 text-2xl font-bold text-slate-900">Maya Chen</h3>
        <p className="mt-1 text-sm font-medium text-rose-600">
          Lead Product Designer
        </p>
        <p className="mt-4 max-w-[230px] text-center text-xs text-slate-600">
          Crafting joyful interfaces since 2014. Coffee enthusiast, dog mom,
          weekend ceramicist.
        </p>
        <span className="absolute bottom-5 text-[10px] uppercase tracking-[0.2em] text-slate-500">
          ↕ Hover to flip
        </span>
      </div>
    }
    back={
      <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-slate-900 p-7 text-white shadow-2xl ring-1 ring-white/10">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-rose-400">
            Connect
          </p>
          <h3 className="mt-2 text-2xl font-bold">Get in touch</h3>
          <div className="mt-6 space-y-3 text-sm">
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-rose-500/20 text-rose-300">
                ✉
              </span>
              <span className="text-slate-200">maya@studio.dev</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-orange-500/20 text-orange-300">
                ☎
              </span>
              <span className="text-slate-200">+1 (415) 555-0142</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
              <span className="grid h-9 w-9 place-items-center rounded-lg bg-amber-500/20 text-amber-300">
                ⌖
              </span>
              <span className="text-slate-200">San Francisco, CA</span>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-3">
          {["𝕏", "in", "ⓘ", "𝔻"].map((s) => (
            <button
              key={s}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-sm font-semibold transition hover:scale-110 hover:bg-rose-500"
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    }
  />
);

/* ---------- Card 3: Product (horizontal flip, dark glass) ---------- */
const ProductCard = () => (
  <FlipCard
    className="h-[420px] w-full"
    front={
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-violet-600 via-fuchsia-600 to-pink-600 p-6 text-white shadow-2xl shadow-fuchsia-500/30 ring-1 ring-white/20">
        <div className="absolute inset-0 bg-grid opacity-50" />
        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-pink-400/30 blur-3xl animate-glow" />
        <div className="relative z-10 flex items-center justify-between">
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
            NEW · v2.0
          </span>
          <span className="text-2xl">🎧</span>
        </div>
        <div className="relative z-10 flex flex-1 items-center justify-center">
          <div className="relative animate-float">
            <div className="absolute inset-0 -m-6 rounded-full bg-white/20 blur-2xl" />
            <div className="relative grid h-40 w-40 place-items-center rounded-full bg-gradient-to-br from-white/30 to-white/5 ring-1 ring-white/40 backdrop-blur-lg">
              <span className="text-7xl drop-shadow-2xl">🎧</span>
            </div>
          </div>
        </div>
        <div className="relative z-10">
          <h3 className="text-2xl font-bold">Aurora Pro</h3>
          <p className="mt-1 text-sm text-white/80">
            Spatial audio · 40h battery
          </p>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-extrabold">$349</span>
            <span className="text-sm text-white/60 line-through">$429</span>
          </div>
        </div>
      </div>
    }
    back={
      <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-slate-950 p-7 text-white shadow-2xl ring-1 ring-fuchsia-500/30">
        <h3 className="text-xl font-bold">
          <span className="bg-gradient-to-r from-fuchsia-400 to-pink-300 bg-clip-text text-transparent">
            Aurora Pro
          </span>{" "}
          Specs
        </h3>
        <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
          {[
            { label: "Drivers", value: "40mm Dyn." },
            { label: "ANC", value: "Adaptive" },
            { label: "Battery", value: "40 hours" },
            { label: "Codec", value: "LDAC · aptX" },
            { label: "Weight", value: "248 g" },
            { label: "IP rating", value: "IPX4" },
          ].map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10"
            >
              <p className="text-[10px] uppercase tracking-wider text-fuchsia-300/70">
                {spec.label}
              </p>
              <p className="mt-1 font-semibold">{spec.value}</p>
            </div>
          ))}
        </div>
        <div className="mt-5 rounded-xl bg-gradient-to-r from-fuchsia-500/20 to-pink-500/20 p-3 ring-1 ring-fuchsia-400/30">
          <p className="text-xs text-fuchsia-200">
            ✦ Free shipping & 60-day trial included
          </p>
        </div>
        <button className="mt-auto w-full rounded-2xl bg-gradient-to-r from-fuchsia-500 to-pink-500 py-3 text-sm font-bold shadow-lg shadow-fuchsia-500/40 transition hover:scale-[1.02]">
          Add to cart — $349
        </button>
      </div>
    }
  />
);

/* ---------- Card 4: Stats (vertical flip) ---------- */
const StatsCard = () => (
  <FlipCard
    direction="vertical"
    className="h-[420px] w-full"
    front={
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-500 via-teal-600 to-cyan-700 p-7 text-white shadow-2xl shadow-emerald-500/30 ring-1 ring-white/10">
        <div className="absolute -bottom-16 -right-10 h-56 w-56 rounded-full bg-cyan-300/30 blur-3xl" />
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-200">
            Q4 2025 Report
          </p>
          <h3 className="mt-2 text-2xl font-bold">Revenue Growth</h3>
        </div>
        <div className="relative z-10">
          <p className="text-6xl font-extrabold bg-gradient-to-r from-white to-emerald-200 bg-clip-text text-transparent animate-shimmer">
            +247%
          </p>
          <p className="mt-2 text-sm text-emerald-100/80">
            year-over-year, all segments
          </p>
        </div>
        <div className="relative z-10 flex items-end justify-between gap-1 h-20">
          {[35, 50, 42, 65, 58, 78, 70, 90, 85, 100].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t bg-gradient-to-t from-white/20 to-white/70"
              style={{ height: `${h}%` }}
            />
          ))}
        </div>
      </div>
    }
    back={
      <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-white p-7 text-slate-900 shadow-2xl ring-1 ring-slate-200">
        <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">
          Breakdown
        </p>
        <h3 className="mt-2 text-2xl font-bold">By segment</h3>
        <div className="mt-5 flex-1 space-y-4">
          {[
            { label: "Enterprise", value: 82, color: "from-emerald-400 to-teal-500" },
            { label: "Mid-market", value: 64, color: "from-teal-400 to-cyan-500" },
            { label: "SMB", value: 47, color: "from-cyan-400 to-sky-500" },
            { label: "Self-serve", value: 91, color: "from-sky-400 to-blue-500" },
          ].map((s) => (
            <div key={s.label}>
              <div className="flex justify-between text-xs font-medium">
                <span className="text-slate-700">{s.label}</span>
                <span className="text-slate-500">+{s.value}%</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${s.color}`}
                  style={{ width: `${s.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 rounded-2xl bg-emerald-50 p-3 text-xs text-emerald-900 ring-1 ring-emerald-100">
          📈 On track to exceed FY25 targets by 18%
        </div>
      </div>
    }
  />
);

/* ---------- Card 5: Recipe (horizontal flip) ---------- */
const RecipeCard = () => (
  <FlipCard
    className="h-[420px] w-full"
    front={
      <div className="relative h-full w-full overflow-hidden rounded-3xl shadow-2xl shadow-amber-500/20 ring-1 ring-white/10">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent" />
        <div className="absolute top-5 left-5 rounded-full bg-amber-400 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-amber-950">
          Vegetarian
        </div>
        <div className="absolute bottom-0 p-6 text-white">
          <h3 className="text-3xl font-bold leading-tight">
            Wood-Fired
            <br />
            Margherita
          </h3>
          <div className="mt-3 flex items-center gap-4 text-xs text-white/80">
            <span>⏱ 25 min</span>
            <span>🍕 Serves 4</span>
            <span>● Easy</span>
          </div>
        </div>
      </div>
    }
    back={
      <div className="flex h-full w-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-amber-50 to-orange-100 p-7 text-amber-950 shadow-2xl ring-1 ring-amber-200">
        <p className="text-xs uppercase tracking-[0.2em] text-amber-700">
          Ingredients
        </p>
        <h3 className="mt-1 text-xl font-bold">You'll need</h3>
        <ul className="mt-4 flex-1 space-y-2 text-sm">
          {[
            ["00 flour", "500g"],
            ["San Marzano tomatoes", "400g"],
            ["Fresh mozzarella", "250g"],
            ["Fresh basil", "1 bunch"],
            ["Extra virgin olive oil", "3 tbsp"],
            ["Sea salt", "to taste"],
          ].map(([item, amt]) => (
            <li
              key={item}
              className="flex items-center justify-between border-b border-amber-200/60 pb-1.5"
            >
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-600" />
                {item}
              </span>
              <span className="font-semibold text-amber-700">{amt}</span>
            </li>
          ))}
        </ul>
        <button className="mt-4 w-full rounded-full bg-amber-900 py-2.5 text-sm font-semibold text-amber-50 transition hover:bg-amber-950">
          View full recipe →
        </button>
      </div>
    }
  />
);

/* ---------- Card 6: Quote (vertical flip) ---------- */
const QuoteCard = () => (
  <FlipCard
    direction="vertical"
    className="h-[420px] w-full"
    front={
      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-3xl bg-slate-900 p-7 text-white shadow-2xl ring-1 ring-white/10">
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute -top-20 -left-10 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl" />
        <div className="absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-pink-500/20 blur-3xl" />
        <div className="relative z-10">
          <span className="text-7xl leading-none text-indigo-400/60">"</span>
        </div>
        <div className="relative z-10">
          <p className="text-lg font-medium leading-relaxed">
            Design isn't just what it looks like. Design is how it{" "}
            <span className="bg-gradient-to-r from-indigo-300 to-pink-300 bg-clip-text text-transparent">
              works
            </span>
            .
          </p>
        </div>
        <div className="relative z-10 flex items-center gap-3">
          <div className="h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-pink-400" />
          <div>
            <p className="text-sm font-semibold">Steve Jobs</p>
            <p className="text-xs text-white/60">Co-founder, Apple Inc.</p>
          </div>
        </div>
      </div>
    }
    back={
      <div className="flex h-full w-full flex-col justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-600 p-7 text-white shadow-2xl ring-1 ring-white/10">
        <p className="text-xs uppercase tracking-[0.3em] text-white/70">
          The full quote
        </p>
        <p className="mt-4 text-base font-light leading-relaxed italic">
          "Most people make the mistake of thinking design is what it looks like.
          People think it's this veneer — that the designers are handed this box
          and told, 'Make it look good!' That's not what we think design is.
          It's not just what it looks like and feels like. Design is how it
          works."
        </p>
        <p className="mt-5 text-sm text-white/80">— Steve Jobs, 2003</p>
        <div className="mt-6 flex gap-2">
          <button className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium backdrop-blur transition hover:bg-white/25">
            ♡ Save
          </button>
          <button className="rounded-full bg-white/15 px-4 py-2 text-xs font-medium backdrop-blur transition hover:bg-white/25">
            ↗ Share
          </button>
        </div>
      </div>
    }
  />
);

/* ---------- Main App ---------- */
export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 text-white">
      {/* Ambient background orbs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
        <div className="absolute top-1/2 -right-40 h-96 w-96 rounded-full bg-fuchsia-600/15 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-96 w-96 rounded-full bg-cyan-600/15 blur-3xl" />
        <div className="absolute inset-0 bg-grid opacity-40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-16 sm:py-24">
        {/* Header */}
        <header className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium backdrop-blur">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Interactive · Hover any card to explore
          </div>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight sm:text-7xl">
            <span className="bg-gradient-to-r from-white via-indigo-200 to-fuchsia-300 bg-clip-text text-transparent">
              3D Flip Cards
            </span>
          </h1>
          <p className="mt-5 text-lg text-slate-300 sm:text-xl">
            A collection of cards with perspective tilt, smooth flip animations,
            and revealed content on the reverse side.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-xs">
            {[
              "↔ Horizontal flip",
              "↕ Vertical flip",
              "✦ Mouse-tracking tilt",
              "◐ Perspective depth",
            ].map((f) => (
              <span
                key={f}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-slate-200 backdrop-blur"
              >
                {f}
              </span>
            ))}
          </div>
        </header>

        {/* Section: Flip cards */}
        <section className="mt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-indigo-300">
                01 · Flip animations
              </p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
                Hover to reveal the other side
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <TravelCard />
            <TeamCard />
            <ProductCard />
            <StatsCard />
            <RecipeCard />
            <QuoteCard />
          </div>
        </section>

        {/* Section: Perspective tilt cards */}
        <section className="mt-28">
          <div className="mb-8">
            <p className="text-xs uppercase tracking-[0.3em] text-fuchsia-300">
              02 · Perspective tilt
            </p>
            <h2 className="mt-2 text-3xl font-bold sm:text-4xl">
              Move your cursor across these
            </h2>
            <p className="mt-2 max-w-2xl text-slate-400">
              Each card responds to cursor position in real time, with a subtle
              specular highlight tracking your mouse for a glossy, tactile feel.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            <TiltCard className="rounded-3xl">
              <div className="relative h-72 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-600 to-fuchsia-600 p-8 shadow-2xl shadow-indigo-500/30 ring-1 ring-white/10">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="relative">
                  <span className="text-4xl">🚀</span>
                  <h3 className="mt-4 text-2xl font-bold">Ship faster</h3>
                  <p className="mt-2 text-sm text-white/80">
                    Deploy globally in seconds with our edge-first
                    infrastructure.
                  </p>
                </div>
                <div className="absolute bottom-6 right-6 text-xs font-semibold text-white/60">
                  →
                </div>
              </div>
            </TiltCard>

            <TiltCard className="rounded-3xl">
              <div className="relative h-72 overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-400 via-teal-500 to-cyan-600 p-8 shadow-2xl shadow-emerald-500/30 ring-1 ring-white/10">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="relative">
                  <span className="text-4xl">🌱</span>
                  <h3 className="mt-4 text-2xl font-bold">Scale calmly</h3>
                  <p className="mt-2 text-sm text-white/85">
                    Autoscaling that adapts to your traffic, not your budget.
                  </p>
                </div>
                <div className="absolute bottom-6 right-6 text-xs font-semibold text-white/60">
                  →
                </div>
              </div>
            </TiltCard>

            <TiltCard className="rounded-3xl">
              <div className="relative h-72 overflow-hidden rounded-3xl bg-gradient-to-br from-orange-400 via-rose-500 to-pink-600 p-8 shadow-2xl shadow-rose-500/30 ring-1 ring-white/10">
                <div className="absolute inset-0 bg-grid opacity-30" />
                <div className="relative">
                  <span className="text-4xl">🔒</span>
                  <h3 className="mt-4 text-2xl font-bold">Stay secure</h3>
                  <p className="mt-2 text-sm text-white/85">
                    SOC 2 Type II, end-to-end encryption, zero-trust networking.
                  </p>
                </div>
                <div className="absolute bottom-6 right-6 text-xs font-semibold text-white/60">
                  →
                </div>
              </div>
            </TiltCard>
          </div>
        </section>

        {/* Footer */}
        <footer className="mt-28 border-t border-white/10 pt-8 text-center text-sm text-slate-400">
          <p>
            Built with React, Tailwind CSS, and pure CSS 3D transforms · No
            animation libraries
          </p>
        </footer>
      </div>
    </div>
  );
}
