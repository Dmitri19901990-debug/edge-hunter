import { NextResponse } from "next/server";

export async function GET() {
  const apiKey = process.env.SPORTS_API_KEY;

  if (!apiKey) {
    return NextResponse.json(
      { error: "SPORTS_API_KEY не настроен в Vercel" },
      { status: 500 }
    );
  }

  try {
    const response = await fetch(
      "https://v3.football.api-sports.io/fixtures?next=20",
      {
        headers: {
          "x-apisports-key": apiKey,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return NextResponse.json(
        { error: `API-Sports вернул HTTP ${response.status}` },
        { status: response.status }
      );
    }

    const data = await response.json();

    const matches = (data.response ?? []).map((item: any) => ({
      id: item.fixture.id,
      league: item.league.name,
      country: item.league.country,
      time: new Date(item.fixture.date).toLocaleString("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
      }),
      home: item.teams.home.name,
      away: item.teams.away.name,
      status: item.fixture.status.short,
    }));

    return NextResponse.json({
      matches,
      source: "API-Sports",
      count: matches.length,
    });
  } catch (error) {
    console.error("API-Sports error:", error);

    return NextResponse.json(
      { error: "Ошибка соединения с API-Sports" },
      { status: 500 }
    );
  }
}
