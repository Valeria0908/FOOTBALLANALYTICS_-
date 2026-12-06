"use client";
import Sidebar from "@/components/layout/sidebar";


import { useState } from "react";
import { useRouter } from "next/navigation";
import { StatusBadge } from "@/components/status-badge";

type MatchStatus = "Live" | "Finished" | "Upcoming";

const matches: {
  id: string;
  competition: string;
  home: string;
  away: string;
  homeScore: number;
  awayScore: number;
  status: MatchStatus;
  date: string;
}[] = [
  {
    id: "1",
    competition: "Premier League",
    home: "Arsenal",
    away: "Chelsea",
    homeScore: 2,
    awayScore: 1,
    status: "Live",
    date: "06 Dec 2026",
  },
  {
    id: "2",
    competition: "La Liga",
    home: "Real Madrid",
    away: "Barcelona",
    homeScore: 3,
    awayScore: 2,
    status: "Finished",
    date: "05 Dec 2026",
  },
  {
    id: "3",
    competition: "Serie A",
    home: "Inter",
    away: "AC Milan",
    homeScore: 1,
    awayScore: 1,
    status: "Upcoming",
    date: "04 Dec 2026",
  },
  {
    id: "4",
    competition: "Bundesliga",
    home: "Bayern",
    away: "Dortmund",
    homeScore: 2,
    awayScore: 0,
    status: "Upcoming",
    date: "03 Dec 2026",
  },
];

export default function MatchesPage() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState("All");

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
              {filteredMatches.length === 0 ? (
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
                      {match.home} <span className="text-[#91A0B2]">vs</span>{" "}
                      {match.away}
                    </td>
                    <td className="px-6 py-5 font-bold">
                      {match.homeScore} : {match.awayScore}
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
