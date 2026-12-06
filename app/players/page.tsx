"use client";
import Sidebar from "@/components/layout/sidebar";
import { useState } from "react";

const players = [
  { name: "Erling Haaland", team: "Manchester City", position: "Forward", goals: 18, assists: 4 },
  { name: "Mohamed Salah", team: "Liverpool", position: "Forward", goals: 15, assists: 8 },
  { name: "Bukayo Saka", team: "Arsenal", position: "Winger", goals: 10, assists: 7 },
  { name: "Jude Bellingham", team: "Real Madrid", position: "Midfielder", goals: 12, assists: 5 },
  { name: "Harry Kane", team: "Bayern Munich", position: "Forward", goals: 16, assists: 3 },
  { name: "Kevin De Bruyne", team: "Manchester City", position: "Midfielder", goals: 6, assists: 11 },
];

export default function PlayersPage() {
      const [searchQuery, setSearchQuery] = useState("");
  const [selectedPosition, setSelectedPosition] = useState("All");
  const [sortBy, setSortBy] = useState<"goals" | "assists">("goals");

    const filteredPlayers = players
    .filter((player) => {
      const matchesSearch =
        player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        player.team.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesPosition =
        selectedPosition === "All" ||
        player.position === selectedPosition;

      return matchesSearch && matchesPosition;
    })
    .sort((a, b) => b[sortBy] - a[sortBy]);

  return (
    
  <div className="flex min-h-screen bg-[#080E16]">
    <Sidebar />

    <main className="min-w-0 flex-1 p-6 text-[#F3F6F9] md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm text-[#9BE33D]">FOOTBALL ANALYTICS / PLAYERS</p>
          <h1 className="mt-2 text-3xl font-bold">Players</h1>
          <p className="mt-2 text-[#91A0B2]">
            Player performance and individual statistics
          </p>
        </div>

<div className="mb-6 grid grid-cols-1 gap-4 rounded-xl border border-[#29394A] bg-[#0E1722] p-4 md:grid-cols-3">
  <input
    type="text"
    placeholder="Search player or team..."
    value={searchQuery}
    onChange={(e) => setSearchQuery(e.target.value)}
    className="rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none focus:border-[#9BE33D]"
  />

  <select
    value={selectedPosition}
    onChange={(e) => setSelectedPosition(e.target.value)}
    className="rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none focus:border-[#9BE33D]"
  >
    <option value="All">All positions</option>
    <option value="Forward">Forward</option>
    <option value="Midfielder">Midfielder</option>
    <option value="Winger">Winger</option>
  </select>

  <select
    value={sortBy}
    onChange={(e) =>
      setSortBy(e.target.value as "goals" | "assists")
    }
    className="rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 text-sm text-[#F3F6F9] outline-none focus:border-[#9BE33D]"
  >
    <option value="goals">Sort by goals</option>
    <option value="assists">Sort by assists</option>
  </select>
</div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
          
{filteredPlayers.length > 0 ? (
  filteredPlayers.map((player, index) => (
    <div
      key={player.name}
      className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6 transition hover:border-[#9BE33D]"
    >
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#142131] text-lg font-bold text-[#9BE33D]">
          {player.name
            .split(" ")
            .map((part) => part[0])
            .join("")}
        </div>
        <span className="text-sm text-[#91A0B2]">
          #{index + 1}
        </span>
      </div>

      <h2 className="mt-5 text-xl font-semibold">{player.name}</h2>
      <p className="mt-1 text-sm text-[#91A0B2]">{player.team}</p>

      <span className="mt-4 inline-block rounded-full bg-[#142131] px-3 py-1 text-xs text-[#9BE33D]">
        {player.position}
      </span>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-[#142131] p-4">
          <p className="text-sm text-[#91A0B2]">Goals</p>
          <p className="mt-1 text-2xl font-bold">{player.goals}</p>
        </div>
        <div className="rounded-lg bg-[#142131] p-4">
          <p className="text-sm text-[#91A0B2]">Assists</p>
          <p className="mt-1 text-2xl font-bold">{player.assists}</p>
        </div>
      </div>
    </div>
  ))
) : (
  <div className="col-span-full rounded-xl border border-[#29394A] bg-[#0E1722] p-10 text-center">
    <p className="text-lg font-semibold">No players found</p>
    <p className="mt-2 text-sm text-[#91A0B2]">
      Try changing your search or filters.
    </p>
  </div>
)}

        </div>
      </div>
    </main>
      </div>
  );
}
