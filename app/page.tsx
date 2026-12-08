"use client";


import GoalsChart from "@/components/goals-chart";
import { useState } from "react";

const menuItems = [
  { icon: "◫", label: "Overview" },
  { icon: "⚽", label: "Matches" },
  { icon: "♧", label: "Teams" },
  { icon: "♙", label: "Players" },
  { icon: "▥", label: "Statistics" },
];

const matches = [
  {
    competition: "Premier League",
    home: "Arsenal",
    away: "Chelsea",
    homeScore: 2,
    awayScore: 1,
    status: "Live",
    date: "06 Dec 2026",
  },
  {
    competition: "La Liga",
    home: "Real Madrid",
    away: "Barcelona",
    homeScore: 3,
    awayScore: 2,
    status: "Finished",
    date: "05 Dec 2026",
  },
  {
    competition: "Serie A",
    home: "Inter",
    away: "AC Milan",
    homeScore: 1,
    awayScore: 1,
    status: "Upcoming",
    time: " 18:30",
    date: "04 Dec 2026" ,
  },
  {
    competition: "Bundesliga",
    home: "Bayern",
    away: "Dortmund",
    homeScore: 2,
    awayScore: 0,
    status: "Upcoming",
    time: " 18:30",
    date: "03 Dec 2026",
  },
];

export default function Home() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
    const filteredMatches = matches
    .filter((match) =>
      activeFilter === "All" ? true : match.status === activeFilter
    )
    .filter((match) => {
      const query = searchQuery.toLowerCase();

      return (
        match.home.toLowerCase().includes(query) ||
        match.away.toLowerCase().includes(query) ||
        match.competition.toLowerCase().includes(query)
      );
    });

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
href={
  item.label === "Teams"
    ? "/teams"
    : item.label === "Matches"
    ? "/matches"
    : item.label === "Players"
    ? "/players"
    : item.label === "Statistics"
    ? "/statistics"
    : "#"
}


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
    Season 2026/27
  </span>
</div>
        <header className="flex flex-wrap items-center justify-between gap-4">
  <div>
    <p className="text-sm text-[#91A0B2]">Welcome back</p>
    <h1 className="mt-1 text-3xl font-bold">Dashboard</h1>
  </div>

  <div className="flex items-center gap-4">
    <button
      aria-label="Notifications"
      className="rounded-lg border border-[#29394A] bg-[#0E1722] p-3 text-[#91A0B2] hover:bg-[#142131]"
    >
      <span>♧</span>
    </button>

    <div className="flex items-center gap-3 rounded-lg border border-[#29394A] bg-[#0E1722] px-3 py-2">
      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#29394A] font-bold text-[#9BE33D]">
        A
      </div>

      <div>
        <p className="text-sm font-semibold">Admin</p>
        <p className="text-xs text-[#91A0B2]">
          Administrator
        </p>
      </div>
    </div>
  </div>
</header>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 xl:grid-cols-4">
  {[
    { label: "Matches", value: "248", change: "+12.5%" },
    { label: "Teams", value: "32", change: "+4.2%" },
    { label: "Competitions", value: "8", change: "+2 new" },
    { label: "Seasons", value: "5", change: "All time" },
  ].map((stat) => (
    <div
      key={stat.label}
      className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6"
    >
      <p className="text-sm text-[#91A0B2]">{stat.label}</p>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-2">
        <p className="text-3xl font-bold">{stat.value}</p>
        <span className="text-sm font-medium text-[#9BE33D]">
          {stat.change}
        </span>
      </div>
    </div>
  ))}
</div>

<section className="mt-6 rounded-xl border border-[#29394A] bg-[#0E1722] p-4 sm:mt-8 sm:p-6">
  <div className="mb-6">
    <h2 className="text-xl font-bold">Goals Analytics</h2>
    <p className="mt-1 text-sm text-[#91A0B2]">
      Monthly goals overview
    </p>
  </div>

  <GoalsChart />
</section>


<section className="mt-8">
  <div className="mb-5">
    <h2 className="text-xl font-bold">Top Teams</h2>
    <p className="mt-1 text-sm text-[#91A0B2]">
      Best performing teams this season
    </p>
  </div>

  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
    {[
      { name: "Manchester City", points: 42, wins: 13, color: "#6CABDD" },
      { name: "Arsenal", points: 39, wins: 12, color: "#EF0107" },
      { name: "Liverpool", points: 36, wins: 11, color: "#C8102E" },
    ].map((team, index) => (
      <div
        key={team.name}
        className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6"
      >
        <div className="flex items-center justify-between">
          <span className="text-sm text-[#91A0B2]">
            RANK #{index + 1}
          </span>
          <span
            className="h-3 w-3 rounded-full"
            style={{ backgroundColor: team.color }}
          />
        </div>

        <h3 className="mt-5 text-lg font-bold">{team.name}</h3>

        <div className="mt-5 flex justify-between">
          <div>
            <p className="text-xs text-[#91A0B2]">Points</p>
            <p className="mt-1 text-2xl font-bold text-[#9BE33D]">
              {team.points}
            </p>
          </div>

          <div>
            <p className="text-xs text-[#91A0B2]">Wins</p>
            <p className="mt-1 text-2xl font-bold">{team.wins}</p>
          </div>
        </div>
      </div>
    ))}
  </div>
</section>


<section className="mt-8 rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
  <div className="mb-5">
    <h2 className="text-xl font-bold">Upcoming Matches</h2>
    <p className="mt-1 text-sm text-[#91A0B2]">
      Matches scheduled for the next games
    </p>
  </div>

  <div className="grid gap-4 md:grid-cols-2">
    {matches
      .filter((match) => match.status === "Upcoming")
      .map((match) => (
        <div
          key={`${match.home}-${match.away}`}
          className="rounded-lg border border-[#29394A] bg-[#142131] p-5"
        >
          <p className="text-xs text-[#91A0B2]">
            {match.competition}
          </p>

          <div className="my-4 flex items-center justify-between gap-3">
            <span className="font-semibold">{match.home}</span>
            <span className="text-xs text-[#91A0B2]">VS</span>
            <span className="font-semibold">{match.away}</span>
          </div>

          <div className="flex items-center justify-between border-t border-[#29394A] pt-3">
            <span className="text-sm text-[#91A0B2]">
              {match.date}
            </span>
            <span className="rounded-full bg-[#F5B942]/10 px-3 py-1 text-xs text-[#F5B942]">
              Upcoming
            </span>
          </div>
        </div>
      ))}
  </div>
</section>

        <section className="mt-8 overflow-hidden rounded-xl border border-[#29394A] bg-[#0E1722] sm:mt-10">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#29394A] p-4 sm:p-6">








            <div>
              <h2 className="text-xl font-bold">Recent Matches</h2>
              <p className="mt-1 text-sm text-[#91A0B2]">
                Latest football results
              </p>
<input
  type="text"
  placeholder="Search team or league..."
  value={searchQuery}
  onChange={(e) => setSearchQuery(e.target.value)}
  className="w-full rounded-lg border border-[#29394A] bg-[#0E1722] px-4 py-3 text-sm text-[#F3F6F9] outline-none placeholder:text-[#91A0B2] focus:border-[#9BE33D]"
/>
<div className="flex flex-wrap gap-2 pt-4">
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

            </div>

            <button className="rounded-lg border border-[#29394A] px-4 py-2 text-sm text-[#9BE33D] hover:bg-[#142131]">
              View all
            </button>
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
    <td
      colSpan={5}
      className="px-6 py-10 text-center text-[#91A0B2]"
    >
      No matches found
    </td>
  </tr>
) : (
  filteredMatches.map((match) => (
                  
                  <tr key={match.home} className="hover:bg-[#142131]">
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
                      <span className="text-sm text-[#91A0B2]">
  {match.time}
</span>
                    </td>
                    <td className="px-6 py-5">
                      <span
  className={`rounded-full px-3 py-1 text-xs font-medium ${
    match.status === "Live"
      ? "bg-[#36C978]/10 text-[#36C978]"
      : match.status === "Finished"
      ? "bg-[#91A0B2]/10 text-[#91A0B2]"
      : "bg-[#F5B942]/10 text-[#F5B942]"
  }`}
>
  <span className="flex items-center gap-2">
  {match.status === "Live" && (
    <span className="h-2 w-2 animate-pulse rounded-full bg-[#36C978]" />
  )}
  {match.status}
</span>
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
