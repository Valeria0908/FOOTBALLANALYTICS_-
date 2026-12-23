
"use client";

import Sidebar from "@/components/layout/sidebar";
import { StatusBadge } from "@/components/status-badge";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type ApiTeam = {
  id: string;
  name: string;
};

type ApiMatch = {
  id: string;
  matchDate: string;
  kickoffAt: string | null;
  roundNumber: number | null;
  status: "SCHEDULED" | "FINISHED" | "POSTPONED";
  homeScore: number | null;
  awayScore: number | null;
  competition: { name: string };
  season: { name: string };
  homeTeam: ApiTeam;
  awayTeam: ApiTeam;
};

type TeamMatch = {
  id: string;
  matchDate: string;
  homeScore: number | null;
  awayScore: number | null;
  homeTeam: ApiTeam;
  awayTeam: ApiTeam;
};

type FormResult = {
  match: TeamMatch;
  opponent: string;
  score: string;
  result: "W" | "D" | "L";
  date: string;
};

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("uk-UA", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

function getStatus(status: ApiMatch["status"]) {
  if (status === "FINISHED") return "Finished";
  if (status === "POSTPONED") return "Upcoming";
  return "Upcoming";
}

function getForm(matches: TeamMatch[], teamId: string): FormResult[] {
  return matches.map((match) => {
    const isHome = match.homeTeam.id === teamId;
    const teamScore = isHome ? match.homeScore : match.awayScore;
    const opponentScore = isHome ? match.awayScore : match.homeScore;

    let result: FormResult["result"] = "D";

    if (teamScore !== null && opponentScore !== null) {
      if (teamScore > opponentScore) result = "W";
      if (teamScore < opponentScore) result = "L";
    }

    return {
      match,
      opponent: isHome ? match.awayTeam.name : match.homeTeam.name,
      score: `${teamScore} : ${opponentScore}`,
      result,
      date: formatDate(match.matchDate),
    };
  });
}

function getTeamStatistics(matches: TeamMatch[], teamId: string) {
  let wins = 0;
  let draws = 0;
  let losses = 0;
  let goalsFor = 0;
  let goalsAgainst = 0;

  matches.forEach((match) => {
    const isHome = match.homeTeam.id === teamId;

    const teamScore = isHome ? match.homeScore : match.awayScore;
    const opponentScore = isHome ? match.awayScore : match.homeScore;

    if (teamScore === null || opponentScore === null) return;

    goalsFor += teamScore;
    goalsAgainst += opponentScore;

    if (teamScore > opponentScore) wins++;
    else if (teamScore < opponentScore) losses++;
    else draws++;
  });

  return {
    wins,
    draws,
    losses,
    goalsFor,
    goalsAgainst,
  };
}




function TeamForm({
  title,
  teamId,
  matches,
  loading,
  period,
  onPeriodChange,
}: {
  title: string;
  teamId: string;
  matches: TeamMatch[];
  loading: boolean;
  period: number;
  onPeriodChange: (value: number) => void;
}) {
  const form = getForm(matches, teamId);

  const wins = form.filter((item) => item.result === "W").length;
  const draws = form.filter((item) => item.result === "D").length;
  const losses = form.filter((item) => item.result === "L").length;

  const goalsFor = matches.reduce((total, match) => {
    if (match.homeTeam.id === teamId) {
      return total + (match.homeScore ?? 0);
    }
    return total + (match.awayScore ?? 0);
  }, 0);

  const goalsAgainst = matches.reduce((total, match) => {
    if (match.homeTeam.id === teamId) {
      return total + (match.awayScore ?? 0);
    }
    return total + (match.homeScore ?? 0);
  }, 0);

  return (
    <section className="rounded-2xl border border-[#29394A] bg-[#142131] p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-bold">{title}</h2>

        <select
          value={period}
          onChange={(event) => onPeriodChange(Number(event.target.value))}
          className="rounded-lg border border-[#29394A] bg-[#0E1722] px-3 py-2 text-sm text-[#F3F6F9]"
        >
          <option value={5}>Останні 5 матчів</option>
          <option value={10}>Останні 10 матчів</option>
        </select>
      </div>

      {loading ? (
        <p className="mt-5 text-sm text-[#91A0B2]">Завантаження...</p>
      ) : form.length === 0 ? (
        <p className="mt-5 text-sm text-[#91A0B2]">Немає даних</p>
      ) : (
        <>
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-[#0E1722] p-3">
              <p className="text-2xl font-bold text-[#36C978]">{wins}</p>
              <p className="text-xs text-[#91A0B2]">Перемоги</p>
            </div>
            <div className="rounded-lg bg-[#0E1722] p-3">
              <p className="text-2xl font-bold">{draws}</p>
              <p className="text-xs text-[#91A0B2]">Нічиї</p>
            </div>
            <div className="rounded-lg bg-[#0E1722] p-3">
              <p className="text-2xl font-bold text-red-400">{losses}</p>
              <p className="text-xs text-[#91A0B2]">Поразки</p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
            <span className="text-[#91A0B2]">
              Забито: <strong className="text-[#F3F6F9]">{goalsFor}</strong>
            </span>
            <span className="text-[#91A0B2]">
              Пропущено: <strong className="text-[#F3F6F9]">{goalsAgainst}</strong>
            </span>
          </div>

          <div className="mt-4 space-y-2">
            {form.map((item) => (
              <div
                key={item.match.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#0E1722] p-3"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{item.opponent}</p>
                  <p className="mt-1 text-xs text-[#91A0B2]">{item.date}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="font-bold">{item.score}</span>
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-md text-xs font-bold ${
                      item.result === "W"
                        ? "bg-[#36C978]/15 text-[#36C978]"
                        : item.result === "L"
                          ? "bg-red-500/15 text-red-400"
                          : "bg-[#91A0B2]/15 text-[#91A0B2]"
                    }`}
                  >
                    {item.result}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  );
}

export default function MatchDetailsPage() {
  const params = useParams<{ id: string }>();
  const matchId = params.id;

  const [match, setMatch] = useState<ApiMatch | null>(null);
  const [homeMatches, setHomeMatches] = useState<TeamMatch[]>([]);
  const [awayMatches, setAwayMatches] = useState<TeamMatch[]>([]);
  const [headToHead, setHeadToHead] = useState<TeamMatch[]>([]);
const [h2hLoading, setH2hLoading] = useState(false);
  const [period, setPeriod] = useState(5);
  const [loading, setLoading] = useState(true);
  const [formLoading, setFormLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMatch() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
          throw new Error("API URL не налаштовано.");
        }

        const baseUrl = apiUrl.replace(/\/$/, "");

        const response = await fetch(
          `${baseUrl}/football/matches/${matchId}`,
          { signal: controller.signal, cache: "no-store" }
        );

        if (response.status === 404) {
          throw new Error("Матч не знайдено.");
        }

        if (!response.ok) {
          throw new Error("Не вдалося завантажити матч.");
        }

        const data: ApiMatch = await response.json();
        setMatch(data);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error ? err.message : "Сталася помилка."
        );
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadMatch();

    return () => controller.abort();
  }, [matchId]);

useEffect(() => {
  if (!match) return;

  const homeTeamId = match.homeTeam.id;
  const awayTeamId = match.awayTeam.id;
  const controller = new AbortController();

  async function loadTeamForms() {
    try {
      setFormLoading(true);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("API URL не налаштовано.");

      const baseUrl = apiUrl.replace(/\/$/, "");

      const [homeResponse, awayResponse] = await Promise.all([
        fetch(
          `${baseUrl}/football/teams/${homeTeamId}/matches?limit=${period}`,
          { signal: controller.signal, cache: "no-store" }
        ),
        fetch(
          `${baseUrl}/football/teams/${awayTeamId}/matches?limit=${period}`,
          { signal: controller.signal, cache: "no-store" }
        ),
      ]);

      if (!homeResponse.ok || !awayResponse.ok) {
        throw new Error("Не вдалося завантажити історію команд.");
      }

      const [homeData, awayData]: [TeamMatch[], TeamMatch[]] =
        await Promise.all([homeResponse.json(), awayResponse.json()]);

      setHomeMatches(homeData);
      setAwayMatches(awayData);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setError(
        err instanceof Error ? err.message : "Помилка історії команд."
      );
    } finally {
      if (!controller.signal.aborted) setFormLoading(false);
    }
  }

  loadTeamForms();

  return () => controller.abort();
}, [match, period]);

useEffect(() => {
  if (!match) return;

  const homeTeamId = match.homeTeam.id;
  const awayTeamId = match.awayTeam.id;
  const controller = new AbortController();

  async function loadHeadToHead() {
    try {
      setH2hLoading(true);

      const apiUrl = process.env.NEXT_PUBLIC_API_URL;
      if (!apiUrl) throw new Error("API URL не налаштовано.");

      const baseUrl = apiUrl.replace(/\/$/, "");

      const response = await fetch(
        `${baseUrl}/football/teams/${homeTeamId}/head-to-head/${awayTeamId}?limit=10`,
        { signal: controller.signal, cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Не вдалося завантажити очні зустрічі.");
      }

      const data: TeamMatch[] = await response.json();
      setHeadToHead(data);
    } catch (err) {
      if (err instanceof Error && err.name === "AbortError") return;
      setHeadToHead([]);
    } finally {
      if (!controller.signal.aborted) setH2hLoading(false);
    }
  }

  loadHeadToHead();

  return () => controller.abort();
}, [match]);







  if (loading) {
    return (
      <main className="min-h-screen bg-[#080E16] p-10 text-[#91A0B2]">
        Завантаження матчу...
      </main>
    );
  }

  if (error || !match) {
    return (
      <main className="min-h-screen bg-[#080E16] p-6 text-[#F3F6F9] md:p-10">
        <p className="text-red-400">{error || "Матч не знайдено."}</p>
        <button
          onClick={() => window.history.back()}
          className="mt-5 rounded-lg bg-[#9BE33D] px-4 py-2 font-semibold text-[#080E16]"
        >
          Назад
        </button>
      </main>
    );
  }


const homeStats = getTeamStatistics(homeMatches, match.homeTeam.id);
const awayStats = getTeamStatistics(awayMatches, match.awayTeam.id);

const resultsData = [
  {
    team: match.homeTeam.name,
    wins: homeStats.wins,
    draws: homeStats.draws,
    losses: homeStats.losses,
  },
  {
    team: match.awayTeam.name,
    wins: awayStats.wins,
    draws: awayStats.draws,
    losses: awayStats.losses,
  },
];

const goalsData = [
  {
    team: match.homeTeam.name,
    scored: homeStats.goalsFor,
    conceded: homeStats.goalsAgainst,
  },
  {
    team: match.awayTeam.name,
    scored: awayStats.goalsFor,
    conceded: awayStats.goalsAgainst,
  },
];

  const hasScore =
    match.status === "FINISHED" &&
    match.homeScore !== null &&
    match.awayScore !== null;

  return (
    <div className="flex min-h-screen bg-[#080E16]">
      <Sidebar />

      <main className="min-w-0 flex-1 p-5 text-[#F3F6F9] md:p-10">
        <button
          onClick={() => window.history.back()}
          className="mb-6 rounded-lg border border-[#29394A] bg-[#142131] px-4 py-2 text-sm transition hover:border-[#9BE33D] hover:text-[#9BE33D]"
        >
          ← Назад до матчів
        </button>

        <header className="mb-6">
          <p className="text-sm text-[#91A0B2]">
            {match.competition.name} · Сезон {match.season.name}
          </p>
          <h1 className="mt-2 text-2xl font-bold md:text-3xl">
            Аналітика матчу
          </h1>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Тур {match.roundNumber ?? "Немає даних"}
          </p>
        </header>

        <section className="rounded-2xl border border-[#29394A] bg-[#142131] p-6 md:p-10">
          <div className="flex justify-center">
            <StatusBadge status={getStatus(match.status)} />
          </div>

          <div className="mt-7 grid grid-cols-[1fr_auto_1fr] items-center gap-3 md:gap-8">
            <h2 className="break-words text-center text-base font-bold md:text-2xl">
              {match.homeTeam.name}
            </h2>

            <div className="text-center">
              <p className="text-3xl font-bold text-[#9BE33D] md:text-5xl">
                {hasScore
                  ? `${match.homeScore} : ${match.awayScore}`
                  : "— : —"}
              </p>
              {!hasScore && (
                <p className="mt-2 text-xs text-[#91A0B2]">
                  Рахунок ще не визначено
                </p>
              )}
            </div>

            <h2 className="break-words text-center text-base font-bold md:text-2xl">
              {match.awayTeam.name}
            </h2>
          </div>

          <p className="mt-7 text-center text-sm text-[#91A0B2]">
            {formatDate(match.matchDate)}
            {match.kickoffAt &&
              ` · ${new Date(match.kickoffAt).toLocaleTimeString("uk-UA", {
                hour: "2-digit",
                minute: "2-digit",
              })}`}
          </p>
        </section>

        <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <TeamForm
            title={match.homeTeam.name}
            teamId={match.homeTeam.id}
            matches={homeMatches}
            loading={formLoading}
            period={period}
            onPeriodChange={setPeriod}
          />

          <TeamForm
            title={match.awayTeam.name}
            teamId={match.awayTeam.id}
            matches={awayMatches}
            loading={formLoading}
            period={period}
            onPeriodChange={setPeriod}
          />
                </div>

        <section className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
          <div className="rounded-2xl border border-[#29394A] bg-[#142131] p-5">
            <h2 className="text-lg font-bold">
              Динаміка результатів
            </h2>
            <p className="mt-1 text-sm text-[#91A0B2]">
              Останні {period} матчів
            </p>

            {formLoading ? (
              <p className="mt-6 text-sm text-[#91A0B2]">
                Завантаження статистики...
              </p>
            ) : (
              <div className="mt-5 h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={resultsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#29394A" />
                    <XAxis
                      dataKey="team"
                      tick={{ fill: "#91A0B2", fontSize: 11 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "#91A0B2", fontSize: 12 }}
                    />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="wins" name="Перемоги" fill="#36C978" />
                    <Bar dataKey="draws" name="Нічиї" fill="#91A0B2" />
                    <Bar dataKey="losses" name="Поразки" fill="#F87171" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#29394A] bg-[#142131] p-5">
            <h2 className="text-lg font-bold">
              Забиті та пропущені голи
            </h2>
            <p className="mt-1 text-sm text-[#91A0B2]">
              Останні {period} матчів
            </p>

            {formLoading ? (
              <p className="mt-6 text-sm text-[#91A0B2]">
                Завантаження статистики...
              </p>
            ) : (
              <div className="mt-5 h-[280px] w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={goalsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#29394A" />
                    <XAxis
                      dataKey="team"
                      tick={{ fill: "#91A0B2", fontSize: 11 }}
                    />
                    <YAxis
                      allowDecimals={false}
                      tick={{ fill: "#91A0B2", fontSize: 12 }}
                    />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="scored" name="Забито" fill="#36C978" />
                    <Bar dataKey="conceded" name="Пропущено" fill="#F59E0B" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            )}
          </div>
        </section>

<section className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-5">
  <h2 className="text-lg font-bold">Очні зустрічі</h2>

  {h2hLoading ? (
    <p className="mt-4 text-sm text-[#91A0B2]">
      Завантаження...
    </p>
  ) : headToHead.length === 0 ? (
    <p className="mt-4 text-sm text-[#91A0B2]">
      Немає даних про попередні зустрічі.
    </p>
  ) : (
    <div className="mt-4 space-y-3">
      {headToHead.map((item) => (
        <div
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#0E1722] p-4"
        >
          <div>
            <p className="text-sm font-medium">
              {item.homeTeam.name} — {item.awayTeam.name}
            </p>
            <p className="mt-1 text-xs text-[#91A0B2]">
              {formatDate(item.matchDate)}
            </p>
          </div>

          <span className="text-lg font-bold text-[#9BE33D]">
            {item.homeScore} : {item.awayScore}
          </span>
        </div>
      ))}
    </div>
  )}
</section>


        <section className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-5">
          <h2 className="text-lg font-bold">Статистика матчу</h2>
          <p className="mt-4 text-sm text-[#91A0B2]">
            Володіння м'ячем: Немає даних
          </p>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Удари: Немає даних
          </p>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Кутові: Немає даних
          </p>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Жовті та червоні картки: Немає даних
          </p>
        </section>

        <section className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-5">
          <h2 className="text-lg font-bold">Додаткова інформація</h2>
          <p className="mt-4 text-sm text-[#91A0B2]">
            Стадіон: Немає даних
          </p>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Емблеми команд: Немає даних
          </p>
        </section>
      </main>
    </div>
  );
}
