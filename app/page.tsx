
"use client";

import { useEffect, useMemo, useState } from "react";

type Team = {
  id: string;
  name: string;
};

type Match = {
  id: string;
  matchDate: string;
  kickoffAt: string | null;
  status: "SCHEDULED" | "FINISHED" | "POSTPONED";
  homeScore: number | null;
  awayScore: number | null;
  roundNumber: number | null;
  competition: { name: string };
  season: { name: string };
  homeTeam: Team;
  awayTeam: Team;
};

type Competition = {
  id: string;
  name: string;
  country: string;
  _count: {
    seasons: number;
    matches: number;
  };
};

type Season = {
  id: string;
  name: string;
};

type MatchesResponse = {
  items: Match[];
  pagination: {
    total: number;
  };
};

const API_URL = process.env.NEXT_PUBLIC_API_URL;

const menuItems = [
  { icon: "◈", label: "Overview", href: "/" },
  { icon: "⚽", label: "Matches", href: "/matches" },
  { icon: "♧", label: "Teams", href: "/teams" },
  { icon: "♙", label: "Players", href: "/players" },
  { icon: "▤", label: "Statistics", href: "/statistics" },
];

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function formatTime(date: string | null) {
  if (!date) return "";

  return new Date(date).toLocaleTimeString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  });
}

function getStatusLabel(status: Match["status"]) {
  if (status === "FINISHED") return "Finished";
  if (status === "POSTPONED") return "Postponed";
  return "Scheduled";
}

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const [competitions, setCompetitions] = useState<Competition[]>([]);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [recentMatches, setRecentMatches] = useState<Match[]>([]);
  const [upcomingMatches, setUpcomingMatches] = useState<Match[]>([]);
  const [totalMatches, setTotalMatches] = useState(0);
  const [teamsCount, setTeamsCount] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadDashboard() {
      try {
        setLoading(true);
        setError("");

        if (!API_URL) {
          throw new Error("API URL is not configured.");
        }

        const today = new Date().toISOString().slice(0, 10);

        const [
          competitionsResponse,
          seasonsResponse,
          finishedResponse,
          upcomingResponse,
          allMatchesResponse,
        ] = await Promise.all([
          fetch(`${API_URL}/football/competitions`),
          fetch(`${API_URL}/football/seasons`),
          fetch(
            `${API_URL}/football/matches?status=FINISHED&page=1&limit=100&sortOrder=desc`,
          ),
          fetch(
            `${API_URL}/football/matches?status=SCHEDULED&from=${today}&page=1&limit=100&sortOrder=asc`,
          ),
          fetch(
            `${API_URL}/football/matches?page=1&limit=100&sortOrder=desc`,
          ),
        ]);

        const responses = [
          competitionsResponse,
          seasonsResponse,
          finishedResponse,
          upcomingResponse,
          allMatchesResponse,
        ];

        if (responses.some((response) => !response.ok)) {
          throw new Error("Failed to load football data from API.");
        }

        const [
          competitionsData,
          seasonsData,
          finishedData,
          upcomingData,
          allMatchesData,
        ] = await Promise.all([
          competitionsResponse.json(),
          seasonsResponse.json(),
          finishedResponse.json() as Promise<MatchesResponse>,
          upcomingResponse.json() as Promise<MatchesResponse>,
          allMatchesResponse.json() as Promise<MatchesResponse>,
        ]);

        setCompetitions(competitionsData);
        setSeasons(seasonsData);
        setRecentMatches(finishedData.items);
        setUpcomingMatches(upcomingData.items);
        setTotalMatches(allMatchesData.pagination.total);

        const uniqueTeams = new Set<string>();

        allMatchesData.items.forEach((match: Match) => {
          uniqueTeams.add(match.homeTeam.id);
          uniqueTeams.add(match.awayTeam.id);
        });

        setTeamsCount(uniqueTeams.size);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "An unexpected error occurred.",
        );
      } finally {
        setLoading(false);
      }
    }

    loadDashboard();
  }, []);

  const allDisplayedMatches = useMemo(
    () => [...recentMatches, ...upcomingMatches],
    [recentMatches, upcomingMatches],
  );

  const filteredMatches = useMemo(() => {
    return allDisplayedMatches
      .filter((match) => {
        if (activeFilter === "Finished") {
          return match.status === "FINISHED";
        }

        if (activeFilter === "Upcoming") {
          return match.status === "SCHEDULED";
        }

        return true;
      })
      .filter((match) => {
        const query = searchQuery.toLowerCase();

        return (
          match.homeTeam.name.toLowerCase().includes(query) ||
          match.awayTeam.name.toLowerCase().includes(query) ||
          match.competition.name.toLowerCase().includes(query)
        );
      });
  }, [allDisplayedMatches, activeFilter, searchQuery]);

  return (
    <main className="flex min-h-screen bg-[#080E16] text-[#F3F6F9]">
      <aside className="hidden w-64 shrink-0 border-r border-[#29394A] bg-[#0E1722] p-6 md:block">
        <div className="mb-12 text-xl font-bold">
          FOOTBALL<span className="text-[#9BE33D]">ANALYTICS</span>
        </div>

        <p className="mb-4 text-xs uppercase tracking-widest text-[#91A0B2]">
          Menu
        </p>

        <nav className="space-y-2">
          {menuItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm transition ${
                index === 0
                  ? "bg-[#9BE33D] font-semibold text-[#080E16]"
                  : "text-[#91A0B2] hover:bg-[#142131] hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
      </aside>

      <section className="min-w-0 flex-1 p-6 md:p-10">
        <div className="mb-6 flex items-center justify-between rounded-xl border border-[#29394A] bg-[#0E1722] p-4 md:hidden">
          <div className="text-lg font-bold">
            FOOTBALL<span className="text-[#9BE33D]">ANALYTICS</span>
          </div>
          <span className="text-sm text-[#91A0B2]">
            {seasons[0]?.name ?? "Football"}
          </span>
        </div>

        <header className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#91A0B2]">Welcome back</p>
            <h1 className="mt-1 text-3xl font-bold">Dashboard</h1>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3 rounded-lg border border-[#29394A] bg-[#0E1722] px-3 py-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#29394A] font-bold text-[#9BE33D]">
                A
              </div>
              <div>
                <p className="text-sm font-semibold">Admin</p>
                <p className="text-xs text-[#91A0B2]">Administrator</p>
              </div>
            </div>
          </div>
        </header>

        {error && (
          <div className="mt-6 rounded-xl border border-red-500/40 bg-red-500/10 p-4 text-sm text-red-300">
            {error}
            <p className="mt-1 text-xs">
              Перевір, чи запущений backend на порту 3001.
            </p>
          </div>
        )}

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-4">
          {[
            {
              label: "Matches",
              value: totalMatches,
            },
            {
              label: "Teams",
              value: teamsCount,
            },
            {
              label: "Competitions",
              value: competitions.length,
            },
            {
              label: "Seasons",
              value: seasons.length,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6"
            >
              <p className="text-sm text-[#91A0B2]">{stat.label}</p>
              <div className="mt-4">
                <p className="text-3xl font-bold">
                  {loading ? "..." : stat.value}
                </p>
                <span className="text-xs text-[#91A0B2]">
                  {loading ? "Loading data" : "From database"}
                </span>
              </div>
            </div>
          ))}
        </div>

        <section className="mt-8 rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Competitions</h2>
            <p className="mt-1 text-sm text-[#91A0B2]">
              Competitions available in the database
            </p>
          </div>

          {loading ? (
            <p className="py-5 text-sm text-[#91A0B2]">
              Loading competitions...
            </p>
          ) : competitions.length === 0 ? (
            <p className="py-5 text-sm text-[#91A0B2]">
              No competitions available.
            </p>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {competitions.map((competition) => (
                <div
                  key={competition.id}
                  className="rounded-lg border border-[#29394A] bg-[#142131] p-5"
                >
                  <h3 className="font-semibold">{competition.name}</h3>
                  <p className="mt-1 text-sm text-[#91A0B2]">
                    {competition.country}
                  </p>
                  <div className="mt-4 flex justify-between border-t border-[#29394A] pt-3 text-sm">
                    <span className="text-[#91A0B2]">
                      Seasons: {competition._count.seasons}
                    </span>
                    <span className="text-[#9BE33D]">
                      Matches: {competition._count.matches}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-8 rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
          <div className="mb-5">
            <h2 className="text-xl font-bold">Upcoming Matches</h2>
            <p className="mt-1 text-sm text-[#91A0B2]">
              Future scheduled matches
            </p>
          </div>

          {loading ? (
            <p className="text-sm text-[#91A0B2]">Loading matches...</p>
          ) : upcomingMatches.length === 0 ? (
            <p className="py-5 text-sm text-[#91A0B2]">
              No upcoming matches available in the database.
            </p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {upcomingMatches.slice(0, 4).map((match) => (
                <div
                  key={match.id}
                  className="rounded-lg border border-[#29394A] bg-[#142131] p-5"
                >
                  <p className="text-xs text-[#91A0B2]">
                    {match.competition.name} · {match.season.name}
                  </p>

                  <div className="my-4 flex items-center justify-between gap-3">
                    <span className="font-semibold">
                      {match.homeTeam.name}
                    </span>
                    <span className="text-xs text-[#91A0B2]">VS</span>
                    <span className="font-semibold">
                      {match.awayTeam.name}
                    </span>
                  </div>

                  <div className="flex justify-between border-t border-[#29394A] pt-3 text-sm">
                    <span className="text-[#91A0B2]">
                      {formatDate(match.matchDate)}
                    </span>
                    <span className="text-[#F5B942]">
                      {getStatusLabel(match.status)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="mt-8 overflow-hidden rounded-xl border border-[#29394A] bg-[#0E1722]">
          <div className="border-b border-[#29394A] p-4 sm:p-6">
            <h2 className="text-xl font-bold">Recent Matches</h2>
            <p className="mt-1 text-sm text-[#91A0B2]">
              Latest football results from the database
            </p>

            <input
              type="text"
              placeholder="Search team or competition..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="mt-5 w-full rounded-lg border border-[#29394A] bg-[#0E1722] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#91A0B2] focus:border-[#9BE33D]"
            />

            <div className="flex flex-wrap gap-2 pt-4">
              {["All", "Finished", "Upcoming"].map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg px-4 py-2 text-sm transition ${
                    activeFilter === filter
                      ? "bg-[#9BE33D] font-semibold text-[#080E16]"
                      : "border border-[#29394A] text-[#91A0B2] hover:bg-[#142131]"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-[#142131] text-xs uppercase text-[#91A0B2]">
                <tr>
                  <th className="px-6 py-4 font-medium">Competition</th>
                  <th className="px-6 py-4 font-medium">Match</th>
                  <th className="px-6 py-4 font-medium">Score</th>
                  <th className="px-6 py-4 font-medium">Date</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#29394A]">
                {loading ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-10 text-center text-[#91A0B2]"
                    >
                      Loading matches...
                    </td>
                  </tr>
                ) : filteredMatches.length === 0 ? (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-10 text-center text-[#91A0B2]"
                    >
                      No matches found.
                    </td>
                  </tr>
                ) : (
                  filteredMatches.slice(0, 20).map((match) => (
                    <tr key={match.id} className="hover:bg-[#142131]">
                      <td className="px-6 py-5 text-[#91A0B2]">
                        {match.competition.name}
                      </td>
                      <td className="px-6 py-5 font-medium">
                        {match.homeTeam.name}
                        <span className="text-[#91A0B2]"> vs </span>
                        {match.awayTeam.name}
                      </td>
                      <td className="px-6 py-5 font-bold">
                        {match.homeScore !== null &&
                        match.awayScore !== null
                          ? `${match.homeScore} : ${match.awayScore}`
                          : "—"}
                      </td>
                      <td className="px-6 py-5 text-[#91A0B2]">
                        {formatDate(match.matchDate)}
                        {match.kickoffAt && (
                          <span className="ml-2">
                            {formatTime(match.kickoffAt)}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-5">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-medium ${
                            match.status === "FINISHED"
                              ? "bg-[#91A0B2]/10 text-[#91A0B2]"
                              : match.status === "POSTPONED"
                                ? "bg-red-500/10 text-red-400"
                                : "bg-[#F5B942]/10 text-[#F5B942]"
                          }`}
                        >
                          {getStatusLabel(match.status)}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </section>
    </main>
  );
}
