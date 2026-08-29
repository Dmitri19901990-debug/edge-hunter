"use client";

import { useMemo, useState } from "react";

type Sport = "Футбол" | "Хоккей" | "Баскетбол" | "Теннис";

type Match = {
  sport: Sport;
  league: string;
  time: string;
  home: string;
  away: string;
  edge: number;
  trend: string;
  market: string;
  odds: number;
  confidence: number;
  status: "LIVE" | "Скоро";
};

const matches: Match[] = [
  {
    sport: "Футбол",
    league: "Premier League",
    time: "20:30",
    home: "Chelsea",
    away: "Liverpool",
    edge: 78,
    trend: "+4.6%",
    market: "Тотал больше 2.5",
    odds: 1.82,
    confidence: 86,
    status: "Скоро",
  },
  {
    sport: "Футбол",
    league: "La Liga",
    time: "21:00",
    home: "Barcelona",
    away: "Athletic Club",
    edge: 72,
    trend: "+3.9%",
    market: "Победа Barcelona",
    odds: 1.65,
    confidence: 82,
    status: "Скоро",
  },
  {
    sport: "Футбол",
    league: "Serie A",
    time: "21:45",
    home: "Milan",
    away: "Roma",
    edge: 69,
    trend: "+3.8%",
    market: "Обе забьют",
    odds: 1.74,
    confidence: 79,
    status: "Скоро",
  },
  {
    sport: "Футбол",
    league: "Bundesliga",
    time: "19:30",
    home: "Bayern",
    away: "Dortmund",
    edge: 67,
    trend: "+2.9%",
    market: "Тотал больше 3.0",
    odds: 1.91,
    confidence: 76,
    status: "LIVE",
  },
  {
    sport: "Футбол",
    league: "Ligue 1",
    time: "22:00",
    home: "PSG",
    away: "Lille",
    edge: 64,
    trend: "+2.4%",
    market: "PSG больше 1.5",
    odds: 1.7,
    confidence: 74,
    status: "Скоро",
  },
  {
    sport: "Хоккей",
    league: "KHL",
    time: "18:30",
    home: "СКА",
    away: "ЦСКА",
    edge: 71,
    trend: "+3.1%",
    market: "Тотал больше 4.5",
    odds: 1.87,
    confidence: 81,
    status: "Скоро",
  },
  {
    sport: "Баскетбол",
    league: "EuroLeague",
    time: "20:00",
    home: "Real Madrid",
    away: "Fenerbahce",
    edge: 66,
    trend: "+2.7%",
    market: "Тотал больше 162.5",
    odds: 1.9,
    confidence: 77,
    status: "Скоро",
  },
  {
    sport: "Теннис",
    league: "ATP",
    time: "20:15",
    home: "Player A",
    away: "Player B",
    edge: 63,
    trend: "+2.2%",
    market: "Тотал больше 22.5",
    odds: 1.84,
    confidence: 73,
    status: "Скоро",
  },
];

export default function Home() {
  const [sport, setSport] = useState("Все");
  const [minEdge, setMinEdge] = useState(60);
  const [sort, setSort] = useState("edge");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Match | null>(null);

  const filteredMatches = useMemo(() => {
    const result = matches.filter((match) => {
      const sportOk = sport === "Все" || match.sport === sport;

      const text =
        `${match.home} ${match.away} ${match.league} ${match.market}`.toLowerCase();

      const queryOk = text.includes(query.toLowerCase());

      return sportOk && queryOk && match.edge >= minEdge;
    });

    return [...result].sort((a, b) => {
      if (sort === "confidence") {
        return b.confidence - a.confidence;
      }

      if (sort === "odds") {
        return b.odds - a.odds;
      }

      return b.edge - a.edge;
    });
  }, [minEdge, query, sort, sport]);

  const averageEdge = filteredMatches.length
    ? Math.round(
        filteredMatches.reduce((sum, match) => sum + match.edge, 0) /
          filteredMatches.length
      )
    : 0;

  return (
    <main className="min-h-screen bg-[#050807] text-white">
      {/* HEADER */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#070b09]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-2xl font-black tracking-tight">
              EDGE<span className="text-emerald-400">HUNTER</span>
            </div>

            <div className="text-[10px] tracking-[0.28em] text-gray-500">
              SPORTS INTELLIGENCE PLATFORM
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-400">
              ● SYSTEM ONLINE
            </span>

            <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400">
              DATA ENGINE v1.1
            </span>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-10">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            Edge Hunter • Value Detection
          </div>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Найди <span className="text-emerald-400">реальное</span>
            <br />
            преимущество
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Система демонстрирует поиск статистических отклонений между
            модельной вероятностью и линией. Данные на этом этапе тестовые.
            Следующий этап — подключение реального источника спортивных данных.
          </p>
        </div>

        {/* FILTER PANEL */}
        <div className="mt-9 rounded-2xl border border-white/10 bg-[#0a0f0c] p-5 shadow-2xl">
          <div className="grid gap-5 md:grid-cols-[1fr_1.4fr_1fr] md:items-end">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Вид спорта
              </label>

              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#111713] px-4 py-3 text-sm outline-none focus:border-emerald-400/50"
              >
                <option>Все</option>
                <option>Футбол</option>
                <option>Хоккей</option>
                <option>Баскетбол</option>
                <option>Теннис</option>
              </select>
            </div>

            <div>
              <div className="mb-2 flex justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-gray-500">
                  Минимальный Edge
                </label>

                <span className="font-bold text-emerald-400">
                  {minEdge}%
                </span>
              </div>

              <input
                type="range"
                min="50"
                max="80"
                value={minEdge}
                onChange={(e) => setMinEdge(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>

            <button
              onClick={() => {
                setMinEdge(60);
                setQuery("");
                setSport("Все");
                setSort("edge");
              }}
              className="rounded-xl bg-emerald-400 px-7 py-3 font-black text-black transition hover:bg-emerald-300"
            >
              СКАНИРОВАТЬ РЫНКИ
            </button>
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-[1.5fr_1fr]">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Поиск команды, лиги или рынка..."
              className="rounded-xl border border-white/10 bg-[#111713] px-4 py-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-emerald-400/50"
            />

            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-white/10 bg-[#111713] px-4 py-3 text-sm outline-none"
            >
              <option value="edge">Сортировка: Edge</option>
              <option value="confidence">
                Сортировка: Confidence
              </option>
              <option value="odds">Сортировка: коэффициент</option>
            </select>
          </div>
        </div>

        {/* STATS */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Stat
            title="Возможностей найдено"
            value={filteredMatches.length}
          />

          <Stat
            title="Средний Edge"
            value={`${averageEdge}%`}
          />

          <Stat
            title="Статус анализа"
            value="ACTIVE"
          />
        </div>

        {/* OPPORTUNITIES */}
        <div className="mt-10">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                Top Opportunities
              </div>

              <h2 className="mt-1 text-2xl font-black">
                Лучшие возможности
              </h2>
            </div>

            <div className="text-xs text-gray-600">
              {filteredMatches.length} сигналов
            </div>
          </div>

          <div className="space-y-3">
            {filteredMatches.map((match) => (
              <button
                key={`${match.home}-${match.away}`}
                onClick={() => setSelected(match)}
                className="group w-full rounded-2xl border border-white/10 bg-[#0a0f0c] p-5 text-left transition hover:border-emerald-400/40 hover:bg-[#0d1510]"
              >
                <div className="grid gap-5 md:grid-cols-[1fr_1fr_auto_auto] md:items-center">
                  <div>
                    <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-gray-500">
                      <span className="rounded-md border border-white/10 px-2 py-1">
                        {match.sport}
                      </span>

                      <span>
                        {match.league} • {match.time}
                      </span>

                      {match.status === "LIVE" && (
                        <span className="rounded-full bg-red-500/15 px-2 py-1 font-bold text-red-400">
                          LIVE
                        </span>
                      )}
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
                      Рекомендуемый рынок
                    </div>

                    <div className="mt-1 font-bold">
                      {match.market}
                    </div>

                    <div className="mt-1 text-sm text-gray-500">
                      Коэффициент{" "}
                      <span className="text-white">
                        {match.odds}
                      </span>

                      <span className="ml-2 text-emerald-400">
                        {match.trend}
                      </span>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="text-xs uppercase tracking-wider text-gray-600">
                      Edge
                    </div>

                    <div className="text-3xl font-black text-emerald-400">
                      +{match.edge}%
                    </div>
                  </div>

                  <div className="min-w-24 text-center">
                    <div className="text-xs uppercase tracking-wider text-gray-600">
                      Confidence
                    </div>

                    <div className="mt-1 font-black">
                      {match.confidence}%
                    </div>
                  </div>
                </div>
              </button>
            ))}

            {!filteredMatches.length && (
              <div className="rounded-2xl border border-dashed border-white/10 p-12 text-center text-gray-500">
                По текущим фильтрам сигналов нет.
                <br />
                Уменьши минимальный Edge или измени вид спорта.
              </div>
            )}
          </div>
        </div>

        {/* HOW IT WORKS */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0a0f0c] p-6">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-gray-500">
            Как работает Edge Hunter
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-4">
            <Info
              number="01"
              title="Собираем данные"
              text="Команды, форма, голы, линии и статистические показатели."
            />

            <Info
              number="02"
              title="Ищем отклонения"
              text="Сравниваем модельную вероятность с текущим коэффициентом."
            />

            <Info
              number="03"
              title="Оцениваем Edge"
              text="Фильтруем наиболее интересные математические ситуации."
            />

            <Info
              number="04"
              title="Формируем сигнал"
              text="Показываем рынок, коэффициент и уровень уверенности."
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-8 text-center text-xs text-gray-600">
        EDGE HUNTER © 2026 • ANALYTICS • VALUE • DISCIPLINE
      </footer>

      {/* MODAL */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-emerald-400/20 bg-[#0a0f0c] p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-xs uppercase tracking-wider text-emerald-400">
                  Match Analysis
                </div>

                <h3 className="mt-2 text-2xl font-black">
                  {selected.home} — {selected.away}
                </h3>
              </div>

              <button
                onClick={() => setSelected(null)}
                className="rounded-lg border border-white/10 px-3 py-2 text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <ModalStat
                label="Edge"
                value={`+${selected.edge}%`}
              />

              <ModalStat
                label="Confidence"
                value={`${selected.confidence}%`}
              />

              <ModalStat
                label="Market"
                value={selected.market}
              />

              <ModalStat
                label="Odds"
                value={selected.odds.toString()}
              />
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-gray-400">
              Сигнал демонстрационный. Следующий этап — подключить
              реальные данные матчей, статистику и автоматический
              расчёт Edge. Edge не гарантирует результат.
            </div>

            <button
              onClick={() => setSelected(null)}
              className="mt-5 w-full rounded-xl bg-emerald-400 py-3 font-black text-black hover:bg-emerald-300"
            >
              ПОНЯТНО
            </button>
          </div>
        </div>
      )}
    </main>
  );
}

function Stat({
  title,
  value,
}: {
  title: string;
  value: string | number;
}) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-5">
      <div className="text-xs uppercase tracking-wider text-gray-600">
        {title}
      </div>

      <div className="mt-2 text-2xl font-black">
        {value}
      </div>
    </div>
  );
}

function Info({
  number,
  title,
  text,
}: {
  number: string;
  title: string;
  text: string;
}) {
  return (
    <div>
      <div className="text-sm font-black text-emerald-400">
        {number}
      </div>

      <div className="mt-2 font-bold">
        {title}
      </div>

      <p className="mt-2 text-sm leading-6 text-gray-500">
        {text}
      </p>
    </div>
  );
}

function ModalStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-white/10 bg-[#111713] p-4">
      <div className="text-xs text-gray-600">
        {label}
      </div>

      <div className="mt-1 font-black text-white">
        {value}
      </div>
    </div>
  );
}
