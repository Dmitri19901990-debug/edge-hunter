"use client";

import { useEffect, useMemo, useState } from "react";

type Match = {
  id: number;
  league: string;
  country: string;
  time: string;
  home: string;
  away: string;
  status: string;
};

export default function Home() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [minEdge, setMinEdge] = useState(0);
  const [selected, setSelected] = useState<Match | null>(null);

  useEffect(() => {
    async function loadMatches() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/matches");

        if (!response.ok) {
          throw new Error("Не удалось получить данные");
        }

        const data = await response.json();
        setMatches(data.matches ?? []);
      } catch {
        setError("Не удалось загрузить реальные данные API-Sports");
      } finally {
        setLoading(false);
      }
    }

    loadMatches();
  }, []);

  const filteredMatches = useMemo(() => {
    const search = query.toLowerCase().trim();

    return matches.filter((match) => {
      const text =
        `${match.home} ${match.away} ${match.league} ${match.country}`.toLowerCase();

      return text.includes(search);
    });
  }, [matches, query]);

  return (
    <main className="min-h-screen bg-[#050807] text-white">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070b09]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-2xl font-black">
              EDGE<span className="text-emerald-400">HUNTER</span>
            </div>

            <div className="text-[10px] tracking-[0.28em] text-gray-500">
              SPORTS INTELLIGENCE PLATFORM
            </div>
          </div>

          <div className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-400">
            ● API-Sports
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-16 pt-10">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            Edge Hunter • Live Data
          </div>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Найди <span className="text-emerald-400">реальное</span>
            <br />
            преимущество
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Edge Hunter получает реальные футбольные матчи через API-Sports.
            Следующий слой системы — расчёт вероятностей, коэффициентов и Edge.
          </p>
        </div>

        <div className="mt-9 rounded-2xl border border-white/10 bg-[#0a0f0c] p-5">
          <div className="grid gap-4 md:grid-cols-[1fr_1fr_auto]">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск команды или лиги..."
              className="rounded-xl border border-white/10 bg-[#111713] px-4 py-3 text-sm outline-none placeholder:text-gray-600 focus:border-emerald-400/50"
            />

            <div>
              <div className="mb-2 flex justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Минимальный Edge
                </span>

                <span className="font-bold text-emerald-400">
                  {minEdge}%
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="80"
                value={minEdge}
                onChange={(e) => setMinEdge(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>

            <button
              onClick={() => {
                setQuery("");
                setMinEdge(0);
              }}
              className="rounded-xl bg-emerald-400 px-7 py-3 font-black text-black hover:bg-emerald-300"
            >
              СКАНИРОВАТЬ
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-5">
            <div className="text-xs uppercase tracking-wider text-gray-500">
              Матчей найдено
            </div>
            <div className="mt-2 text-3xl font-black">
              {loading ? "..." : filteredMatches.length}
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-5">
            <div className="text-xs uppercase tracking-wider text-gray-500">
              Источник
            </div>
            <div className="mt-2 text-xl font-black text-emerald-400">
              API-Sports
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-5">
            <div className="text-xs uppercase tracking-wider text-gray-500">
              Система
            </div>
            <div className="mt-2 text-xl font-black">
              {loading ? "LOADING" : error ? "ERROR" : "ONLINE"}
            </div>
          </div>
        </div>

        <div className="mt-10">
          <div className="mb-5">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
              Real Matches
            </div>

            <h2 className="mt-1 text-2xl font-black">
              Реальные матчи
            </h2>
          </div>

          {loading && (
            <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-12 text-center text-gray-400">
              Загружаем данные API-Sports...
            </div>
          )}

          {error && (
            <div className="rounded-2xl border border-red-400/20 bg-red-400/5 p-12 text-center text-red-400">
              {error}
            </div>
          )}

          {!loading && !error && filteredMatches.length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-12 text-center text-gray-500">
              Матчи не найдены.
            </div>
          )}

          <div className="space-y-3">
            {filteredMatches.map((match) => (
              <button
                key={match.id}
                onClick={() => setSelected(match)}
                className="w-full rounded-2xl border border-white/10 bg-[#0a0f0c] p-5 text-left transition hover:border-emerald-400/40 hover:bg-[#0d1510]"
              >
                <div className="grid gap-5 md:grid-cols-[1fr_1fr_auto] md:items-center">
                  <div>
                    <div className="mb-2 text-xs text-gray-500">
                      {match.country} • {match.league}
                    </div>

                    <div className="text-lg font-black">
                      {match.home}
                    </div>

                    <div className="text-lg font-black text-gray-400">
                      {match.away}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-600">
                      Начало
                    </div>

                    <div className="mt-1 font-bold">
                      {match.time}
                    </div>

                    <div className="mt-1 text-xs text-gray-500">
                      {match.status}
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xs uppercase tracking-wider text-gray-600">
                      Edge
                    </div>

                    <div className="text-3xl font-black text-gray-500">
                      —
                    </div>

                    <div className="text-[10px] text-gray-600">
                      расчёт следующим этапом
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {selected && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
            <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#0a0f0c] p-6">
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-xs text-emerald-400">
                    {selected.league}
                  </div>

                  <h3 className="mt-2 text-2xl font-black">
                    {selected.home}
                  </h3>

                  <h3 className="text-2xl font-black text-gray-400">
                    {selected.away}
                  </h3>
                </div>

                <button
                  onClick={() => setSelected(null)}
                  className="text-2xl text-gray-500 hover:text-white"
                >
                  ×
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#111713] p-4">
                  <div className="text-xs text-gray-500">Время</div>
                  <div className="mt-1 font-bold">{selected.time}</div>
                </div>

                <div className="rounded-xl bg-[#111713] p-4">
                  <div className="text-xs text-gray-500">Статус</div>
                  <div className="mt-1 font-bold">{selected.status}</div>
                </div>
              </div>

              <div className="mt-5 rounded-xl border border-emerald-400/10 bg-emerald-400/5 p-4 text-sm text-gray-400">
                Матч получен из API-Sports. Модуль вероятностей и Edge
                подключим следующим этапом.
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
