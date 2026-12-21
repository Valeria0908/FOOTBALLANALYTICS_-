
"use client";

import Sidebar from "@/components/layout/sidebar";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { StatusBadge } from "@/components/status-badge";

type ApiMatch = {
  id: string;
  matchDate: string;
  status: "SCHEDULED" | "FINISHED" | "POSTPONED";
  homeScore: number | null;
  awayScore: number | null;
  competition: {
    name: string;
  };
  homeTeam: {
    name: string;
  };
  awayTeam: {
    name: string;
  };
};

type Match = {
  id: string;
  competition: string;
  home: string;
  away: string;
  homeScore: number | null;
  awayScore: number | null;
  status: "Live" | "Finished" | "Upcoming";
  date: string;
};

type ApiResponse = {
  items: ApiMatch[];
  pagination: {
    totalPages: number;
  };
};

export default function MatchesPage() {
  const router = useRouter();

  const [matches, setMatches] = useState<Match[]>([]);
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadMatches() {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL;

        if (!apiUrl) {
          throw new Error("API URL is not configured.");
        }

        const baseUrl = apiUrl.replace(/\/$/, "");

        const firstResponse = await fetch(
          `${baseUrl}/football/matches?page=1&limit=100&sortOrder=desc`,
          { signal: controller.signal, cache: "no-store" }
        );

        if (!firstResponse.ok) {
          throw new Error("Failed to load matches.");
        }

        const firstPage: ApiResponse = await firstResponse.json();

        const remainingPages = await Promise.all(
          Array.from(
            { length: Math.max(0, firstPage.pagination.totalPages - 1) },
            async (_, index) => {
              const page = index + 2;

              const response = await fetch(
                `${baseUrl}/football/matches?page=${page}&limit=100&sortOrder=desc`,
                { signal: controller.signal, cache: "no-store" }
              );

              if (!response.ok) {
                throw new Error("Failed to load matches.");
              }

              return (await response.json()) as ApiResponse;
            }
          )
        );

        const allMatches = [
  ...firstPage.items,
  ...remainingPages.flatMap((page) => page.items),
];

        const formattedMatches: Match[] = allMatches.map((match) => ({
          id: match.id,
          competition: match.competition.name,
          home: match.homeTeam.name,
          away: match.awayTeam.name,
          homeScore: match.homeScore,
          awayScore: match.awayScore,
          status:
            match.status === "FINISHED" ? "Finished" : "Upcoming",
          date: new Date(match.matchDate).toLocaleDateString("en-GB"),
        }));

        setMatches(formattedMatches);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") {
          return;
        }

        setError(
          err instanceof Error ? err.message : "Failed to load matches."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadMatches();

    return () => controller.abort();
  }, []);

  const filteredMatches = matches.filter((match) =>
    activeFilter === "All" ? true : match.status === activeFilter
  );

  return (
    <div className="flex min-h-screen bg-[#080E16]">
      <Sidebar />

      <main className="min-w-0 flex-1 p-6 text-[#F3F6F9] md:p-10">
        <header className="mb-10">
          <p className="text-sm text-[#91A0B2]">Football Analytics</p>
          <h1 className="mt-2 text-3xl font-bold">Matches</h1>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Explore football matches and results
          </p>
        </header>

        <section className="overflow-hidden rounded-xl border border-[#29394A] bg-[#0E1722]">
          <div className="flex flex-wrap gap-2 border-b border-[#29394A] p-4 sm:p-6">
            {["All", "Live", "Finished", "Upcoming"].map((filter) => (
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
                    <td colSpan={5} className="px-6 py-10 text-center text-[#91A0B2]">
                      Loading matches...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-red-400">
                      {error}
                    </td>
                  </tr>
                ) : filteredMatches.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-6 py-10 text-center text-[#91A0B2]">
                      No matches found
                    </td>
                  </tr>
                ) : (
                  filteredMatches.map((match) => (
                    <tr
                      key={match.id}
                      onClick={() => router.push(`/matches/${match.id}`)}
                      className="cursor-pointer transition hover:bg-[#142131]"
                    >
                      <td className="px-6 py-5 text-[#91A0B2]">
                        {match.competition}
                      </td>
                      <td className="px-6 py-5 font-medium">
                        {match.home}{" "}
                        <span className="text-[#91A0B2]">vs</span>{" "}
                        {match.away}
                      </td>
                      <td className="px-6 py-5 font-bold">
                        {match.homeScore ?? "—"} : {match.awayScore ?? "—"}
                      </td>
                      <td className="px-6 py-5 text-[#91A0B2]">
                        {match.date}
                      </td>
                      <td className="px-6 py-5">
                        <StatusBadge status={match.status} />
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
