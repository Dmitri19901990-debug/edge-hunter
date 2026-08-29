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
    trend: "+",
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
    trend: "+",
    market: "Победа Barcelona",
    odds: 1.65,
    confidence: 82,
  },
  {
    league: "Serie A",
    time: "21:45",
    home: "Milan",
    away: "Roma",
    edge: 69,
    trend: "+3.8%",
    market: "Обе забьют",
    odds: 1.74,
    confidence: 79,
  },
  {
    league: "Bundesliga",
    time: "19:30",
    home: "Bayern",
    away: "Dortmund",
    edge: 67,
    trend: "+2.9%",
    market: "Тотал больше 3.0",
    odds: 1.91,
    confidence: 76,
  },
  {
    league: "Ligue 1",
    time: "22:00",
    home: "PSG",
    away: "Lille",
    edge: 64,
    trend: "+2.4%",
    market: "PSG больше 1.5",
    odds: 1.70,
    confidence: 74,
  },
];

export default function Home() {
  const [sport, setSport] = useState("Все");
  const [minEdge, setMinEdge] = useState(60);
  const [selected, setSelected] = useState<Match | null>(null);

  const filteredMatches = useMemo(
    () => matches.filter((match) => match.edge >= minEdge),
    [minEdge]
  );

  return (
    <main className="min-h-screen bg-[#050807] text-white">
      <header className="border-b border-white/10 bg-[#070b09]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div>
            <div className="text-2xl font-black tracking-tight">
              EDGE<span className="text-emerald-400">HUNTER</span>
            </div>
            <div className="text-xs tracking-[0.25em] text-gray-500">
              SPORTS INTELLIGENCE PLATFORM
            </div>
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold text-emerald-400">
              ● SYSTEM ONLINE
            </span>
            <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-gray-400">
              DATA ENGINE v1.0
            </span>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-6 pb-10 pt-12">
        <div className="max-w-3xl">
          <div className="mb-4 inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-emerald-400">
            Edge Hunter • Value Detection
          </div>

          <h1 className="text-4xl font-black leading-tight md:text-6xl">
            Найди{" "}
            <span className="text-emerald-400">реальное</span>
            <br />
            преимущество
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-gray-400">
            Аналитическая платформа для поиска рынков, где статистическая
            вероятность отличается от букмекерской линии.
          </p>
        </div>

        <div className="mt-10 rounded-2xl border border-white/10 bg-[#0a0f0c] p-5 shadow-2xl">
          <div className="grid gap-5 md:grid-cols-[1fr_1.5fr_auto] md:items-end">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-gray-500">
                Вид спорта
              </label>

              <select
                value={sport}
                onChange={(e) => setSport(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#111713] px-4 py-3 text-sm outline-none"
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
              onClick={() => setMinEdge(60)}
              className="rounded-xl bg-emerald-400 px-7 py-3 font-black text-black transition hover:bg-emerald-300"
            >
              СКАНИРОВАТЬ РЫНКИ
            </button>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Stat title="Матчей найдено" value={filteredMatches.length} />
          <Stat title="Средний Edge" value="70%" />
          <Stat title="Статус анализа" value="ACTIVE" />
        </div>

        <div className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <div>
              <div className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-400">
                Top Opportunities
              </div>
              <h2 className="mt-1 text-2xl font-black">
                Лучшие возможности
              </h2>
            </div>

            <div className="text-xs text-gray-600">
              {sport === "Все" ? "Все виды спорта" : sport}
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
                    <div className="mb-2 text-xs text-gray-500">
                      {match.league} • {match.time}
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

                    <div className="mt-1 font-bold text-white">
                      {match.market}
                    </div>

                    <div className="mt-1 text-sm text-gray-500">
                      Коэффициент{" "}
                      <span className="text-white">{match.odds}</span>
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
          </div>
        </div>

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
              text="Фильтруем только наиболее интересные математические ситуации."
            />
            <Info
              number="04"
              title="Формируем сигнал"
              text="Показываем рынок, коэффициент и уровень уверенности."
            />
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-gray-600">
        EDGE HUNTER © 2026 • ANALYTICS • VALUE • DISCIPLINE
      </footer>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-5">
          <div className="w-full max-w-lg rounded-2xl border border-emerald-400/20 bg-[#0a0f0c] p-7 shadow-2xl">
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
              <ModalStat label="Edge" value={`+${selected.edge}%`} />
              <ModalStat
                label="Confidence"
                value={`${selected.confidence}%`}
              />
              <ModalStat label="Market" value={selected.market} />
              <ModalStat
                label="Odds"
                value={selected.odds.toString()}
              />
            </div>

            <div className="mt-5 rounded-xl border border-white/10 bg-black/20 p-4 text-sm leading-6 text-gray-400">
              Сигнал демонстрационный. Следующий этап — подключить реальные
              данные матчей, статистику и автоматический расчёт Edge.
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

function Stat({ title, value }: { title: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-[#0a0f0c] p-5">
      <div className="text-xs uppercase tracking-wider text-gray-600">
        {title}
      </div>
      <div className="mt-2 text-2xl font-black">{value}</div>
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
      <div className="text-sm font-black text-emerald-400">{number}</div>
      <div className="mt-2 font-bold">{title}</div>
      <p className="mt-2 text-sm leading-6 text-gray-500">{text}</p>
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
      <div className="text-xs text-gray-600">{label}</div>
      <div className="mt-1 font-black text-white">{value}</div>
    </div>
  );
}
