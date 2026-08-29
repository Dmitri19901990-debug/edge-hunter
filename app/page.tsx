"use client";

import { useMemo, useState } from "react";

type Match = {
  league: string;
  time: string;
  home: string;
  away: string;
  edge: number;
  trend: string;
  market: string;
  odds: number;
  confidence: number;
};

const matches: Match[] = [
  {
    league: "Premier League",
    time: "20:30",
    home: "Chelsea",
    away: "Liverpool",
    edge: 78,
    trend: "↑",
    market: "Тотал больше 2.5",
    odds: 1.82,
    confidence: 86,
  },
  {
    league: "La Liga",
    time: "21:00",
    home: "Barcelona",
    away: "Athletic Club",
    edge: 72,
    trend: "↑",
    market: "Обе забьют",
    odds: 1.76,
    confidence: 81,
  },
  {
    league: "Serie A",
    time: "21:45",
    home: "Milan",
    away: "Roma",
    edge: 69,
    trend: "↑",
    market: "Milan — победа",
    odds: 2.05,
    confidence: 78,
  },
  {
    league: "Bundesliga",
    time: "22:00",
    home: "Bayern",
    away: "Dortmund",
    edge: 84,
    trend: "↑↑",
    market: "Bayern больше 1.5",
    odds: 1.67,
    confidence: 89,
  },
  {
    league: "Ligue 1",
    time: "22:15",
    home: "PSG",
    away: "Lille",
    edge: 76,
    trend: "↑",
    market: "PSG — победа",
    odds: 1.58,
    confidence: 87,
  },
];

export default function Home() {
  const [minEdge, setMinEdge] = useState(60);
  const [league, setLeague] = useState("Все лиги");
  const [selected, setSelected] = useState<Match | null>(null);

  const leagues = ["Все лиги", ...Array.from(new Set(matches.map((m) => m.league)))];

  const filtered = useMemo(() => {
    return matches.filter(
      (match) =>
        match.edge >= minEdge &&
        (league === "Все лиги" || match.league === league)
    );
  }, [minEdge, league]);

  return (
    <main className="min-h-screen bg-[#050708] text-white">
      {/* HEADER */}
      <header className="border-b border-white/10 bg-[#080a0b]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-black tracking-tight">
              EDGE<span className="text-[#00ff85]">HUNTER</span>
            </div>
            <div className="mt-1 text-xs uppercase tracking-[0.25em] text-zinc-500">
              Sports Intelligence Platform
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden rounded-full border border-[#00ff85]/20 bg-[#00ff85]/5 px-4 py-2 text-xs text-[#00ff85] sm:block">
              ● SYSTEM ONLINE
            </div>

            <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm hover:bg-white/10">
              RU
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-8 pt-10">
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#0b1110] to-[#080909] p-8 shadow-2xl">
          <div className="max-w-3xl">
            <div className="mb-4 inline-flex rounded-full border border-[#00ff85]/20 bg-[#00ff85]/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#00ff85]">
              Edge Scanner v1.0
            </div>

            <h1 className="text-4xl font-black tracking-tight sm:text-6xl">
              Найди{" "}
              <span className="text-[#00ff85]">реальное преимущество</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-zinc-400">
              Аналитическая система для поиска потенциально интересных
              спортивных рынков. Сравниваем коэффициенты, тренды и модельную
              оценку Edge.
            </p>
          </div>

          {/* FILTERS */}
          <div className="mt-8 grid gap-4 lg:grid-cols-[1fr_1fr_2fr]">
            <div>
              <label className="mb-2 block text-xs uppercase tracking-wider text-zinc-500">
                Лига
              </label>

              <select
                value={league}
                onChange={(e) => setLeague(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-sm outline-none focus:border-[#00ff85]/50"
              >
                {leagues.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-2 block text-xs uppercase tracking-wider text-zinc-500">
                Минимальный Edge
              </label>

              <div className="flex h-[46px] items-center rounded-xl border border-white/10 bg-black/40 px-4">
                <input
                  type="range"
                  min="50"
                  max="90"
                  value={minEdge}
                  onChange={(e) => setMinEdge(Number(e.target.value))}
                  className="w-full accent-[#00ff85]"
                />

                <span className="ml-4 w-12 text-right font-bold text-[#00ff85]">
                  {minEdge}%
                </span>
              </div>
            </div>

            <div className="flex items-end">
              <button
                onClick={() => setMinEdge(60)}
                className="h-[46px] w-full rounded-xl bg-[#00ff85] px-6 font-bold text-black transition hover:brightness-110"
              >
                ⚡ СКАНИРОВАТЬ РЫНКИ
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="mx-auto grid max-w-7xl gap-4 px-6 pb-8 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/10 bg-[#0a0d0c] p-5">
          <div className="text-xs uppercase tracking-wider text-zinc-500">
            Найдено событий
          </div>
          <div className="mt-2 text-3xl font-black">{filtered.length}</div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0a0d0c] p-5">
          <div className="text-xs uppercase tracking-wider text-zinc-500">
            Средний Edge
          </div>
          <div className="mt-2 text-3xl font-black text-[#00ff85]">
            {filtered.length
              ? Math.round(
                  filtered.reduce((sum, item) => sum + item.edge, 0) /
                    filtered.length
                )
              : 0}
            %
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0a0d0c] p-5">
          <div className="text-xs uppercase tracking-wider text-zinc-500">
            Система
          </div>
          <div className="mt-2 text-3xl font-black">ACTIVE</div>
        </div>
      </section>

      {/* MATCHES */}
      <section className="mx-auto max-w-7xl px-6 pb-16">
        <div className="mb-5 flex items-end justify-between">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#00ff85]">
              Top Opportunities
            </div>
            <h2 className="mt-1 text-2xl font-black">Лучшие возможности</h2>
          </div>

          <div className="text-sm text-zinc-500">
            Edge ≥ {minEdge}%
          </div>
        </div>

        <div className="grid gap-4">
          {filtered.map((match) => (
            <button
              key={`${match.home}-${match.away}`}
              onClick={() => setSelected(match)}
              className="group rounded-2xl border border-white/10 bg-[#0a0d0c] p-5 text-left transition hover:border-[#00ff85]/40 hover:bg-[#0d1210]"
            >
              <div className="grid gap-5 lg:grid-cols-[150px_1fr_170px_150px] lg:items-center">
                {/* LEAGUE */}
                <div>
                  <div className="text-xs text-zinc-500">{match.league}</div>
                  <div className="mt-2 font-mono text-sm text-zinc-300">
                    {match.time}
                  </div>
                </div>

                {/* TEAMS */}
                <div>
                  <div className="text-lg font-bold">
                    {match.home}
                    <span className="mx-3 text-zinc-600">vs</span>
                    {match.away}
                  </div>

                  <div className="mt-2 text-sm text-zinc-500">
                    {match.market}
                  </div>
                </div>

                {/* EDGE */}
                <div>
                  <div className="mb-2 flex justify-between text-xs text-zinc-500">
                    <span>EDGE</span>
                    <span className="text-[#00ff85]">{match.trend}</span>
                  </div>

                  <div className="h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-[#00ff85]"
                      style={{ width: `${match.edge}%` }}
                    />
                  </div>

                  <div className="mt-2 text-xl font-black text-[#00ff85]">
                    {match.edge}%
                  </div>
                </div>

                {/* ODDS */}
                <div className="lg:text-right">
                  <div className="text-xs uppercase tracking-wider text-zinc-500">
                    Коэффициент
                  </div>
                  <div className="mt-1 text-2xl font-black">
                    {match.odds.toFixed(2)}
                  </div>
                  <div className="mt-1 text-xs text-zinc-500">
                    Confidence {match.confidence}%
                  </div>
                </div>
              </div>
            </button>
          ))}

          {filtered.length === 0 && (
            <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-zinc-500">
              Нет событий с таким уровнем Edge.
            </div>
          )}
        </div>
      </section>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5 backdrop-blur-sm">
          <div className="w-full max-w-2xl rounded-3xl border border-white/10 bg-[#0b0e0d] p-7 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-[#00ff85]">
                  Edge Analysis
                </div>
                <h3 className="mt-2 text-3xl font-black">
                  {selected.home} vs {selected.away}
                </h3>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-xl border border-white/10 px-3 py-2 text-zinc-400 hover:bg-white/5"
              >
                ✕
              </button>
            </div>

            <div className="mt-7 grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-black/30 p-4">
                <div className="text-xs text-zinc-500">EDGE</div>
                <div className="mt-2 text-3xl font-black text-[#00ff85]">
                  {selected.edge}%
                </div>
              </div>

              <div className="rounded-2xl bg-black/30 p-4">
                <div className="text-xs text-zinc-500">ODDS</div>
                <div className="mt-2 text-3xl font-black">
                  {selected.odds.toFixed(2)}
                </div>
              </div>

              <div className="rounded-2xl bg-black/30 p-4">
                <div className="text-xs text-zinc-500">CONFIDENCE</div>
                <div className="mt-2 text-3xl font-black">
                  {selected.confidence}%
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black/20 p-5">
              <div className="text-xs uppercase tracking-wider text-zinc-500">
                Рекомендуемый рынок
              </div>
              <div className="mt-2 text-xl font-bold">
                {selected.market}
              </div>
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-6 w-full rounded-xl bg-[#00ff85] py-3 font-bold text-black hover:brightness-110"
            >
              ЗАКРЫТЬ АНАЛИЗ
            </button>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-7 text-center text-xs uppercase tracking-[0.2em] text-zinc-600">
        EDGE HUNTER © 2026 · ANALYTICS · VALUE · DISCIPLINE
      </footer>
    </main>
  );
}
