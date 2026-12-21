"use client";



import { useRouter } from "next/navigation";
import { use } from "react";

const matches = [
  {
    id: "1",
    homeTeam: "Arsenal",
    awayTeam: "Chelsea",
    homeScore: 2,
    awayScore: 1,
    league: "Premier League",
    date: "December 6, 2026",
    time: "18:30",
    stadium: "Emirates Stadium",
    referee: "Michael Oliver",
    attendance: "60,000",
    status: "Finished",
    scorers: [
      { team: "Arsenal", player: "Bukayo Saka", minute: "24'" },
      { team: "Chelsea", player: "Cole Palmer", minute: "51'" },
      { team: "Arsenal", player: "Kai Havertz", minute: "78'" },
    ],
    statistics: {
      possession: { home: 58, away: 42 },
      shots: { home: 14, away: 9 },
      corners: { home: 7, away: 4 },
    },
    events: [
      { minute: "24'", team: "Arsenal", player: "Bukayo Saka", type: "goal", description: "Goal" },
      { minute: "35'", team: "Chelsea", player: "Enzo Fernandez", type: "yellow", description: "Yellow Card" },
      { minute: "51'", team: "Chelsea", player: "Cole Palmer", type: "goal", description: "Goal" },
      { minute: "65'", team: "Arsenal", player: "Gabriel Martinelli", type: "substitution", description: "Substitution" },
      { minute: "78'", team: "Arsenal", player: "Kai Havertz", type: "goal", description: "Goal" },
    ],
  },
  {
    id: "2",
    homeTeam: "Real Madrid",
    awayTeam: "Barcelona",
    homeScore: 3,
    awayScore: 2,
    league: "La Liga",
    date: "December 5, 2026",
    time: "21:00",
    stadium: "Santiago Bernabeu",
    referee: "Jose Maria Sanchez",
    attendance: "78,000",
    status: "Finished",
    scorers: [
      { team: "Real Madrid", player: "Kylian Mbappe", minute: "15'" },
      { team: "Barcelona", player: "Lamine Yamal", minute: "32'" },
      { team: "Real Madrid", player: "Vinicius Junior", minute: "55'" },
      { team: "Barcelona", player: "Raphinha", minute: "67'" },
      { team: "Real Madrid", player: "Jude Bellingham", minute: "88'" },
    ],
    statistics: {
      possession: { home: 45, away: 55 },
      shots: { home: 12, away: 15 },
      corners: { home: 5, away: 7 },
    },
    events: [
      { minute: "15'", team: "Real Madrid", player: "Kylian Mbappe", type: "goal", description: "Goal" },
      { minute: "32'", team: "Barcelona", player: "Lamine Yamal", type: "goal", description: "Goal" },
      { minute: "55'", team: "Real Madrid", player: "Vinicius Junior", type: "goal", description: "Goal" },
      { minute: "67'", team: "Barcelona", player: "Raphinha", type: "goal", description: "Goal" },
      { minute: "88'", team: "Real Madrid", player: "Jude Bellingham", type: "goal", description: "Goal" },
    ],
  },
  {
    id: "3",
    homeTeam: "Inter",
    awayTeam: "AC Milan",
    homeScore: 1,
    awayScore: 1,
    league: "Serie A",
    date: "December 4, 2026",
    time: "20:45",
    stadium: "San Siro",
    referee: "Daniele Doveri",
    attendance: "75,000",
    status: "Upcoming",
    scorers: [],
    statistics: {
      possession: { home: 50, away: 50 },
      shots: { home: 0, away: 0 },
      corners: { home: 0, away: 0 },
    },
    events: [],
  },
  {
    id: "4",
    homeTeam: "Bayern",
    awayTeam: "Dortmund",
    homeScore: 2,
    awayScore: 0,
    league: "Bundesliga",
    date: "December 3, 2026",
    time: "18:30",
    stadium: "Allianz Arena",
    referee: "Felix Zwayer",
    attendance: "75,000",
    status: "Upcoming",
    scorers: [],
    statistics: {
      possession: { home: 50, away: 50 },
      shots: { home: 0, away: 0 },
      corners: { home: 0, away: 0 },
    },
    events: [],
  },
];

export default function MatchDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id: matchId } = use(params);
  const router = useRouter();
const match = matches.find((item) => item.id === matchId);
if (!match) {
  return (
    <main className="min-h-screen bg-[#080E16] p-10 text-[#F3F6F9]">
      <h1 className="text-2xl font-bold">Match not found</h1>
      <button
        onClick={() => router.push("/matches")}
        className="mt-4 rounded-lg bg-[#9BE33D] px-4 py-2 font-semibold text-[#080E16]"
      >
        Back to Matches
      </button>
    </main>
  );
}

  return (
    <main className="min-h-screen bg-[#080E16] p-6 text-[#F3F6F9] md:p-10">
        <button
  onClick={() => router.push("/matches")}
  className="mb-6 rounded-lg border border-[#29394A] bg-[#142131] px-4 py-2 text-sm text-[#F3F6F9] transition hover:border-[#9BE33D] hover:text-[#9BE33D]"
>
  ← Back to Matches
</button>

      <div className="mt-8 rounded-2xl border border-[#29394A] bg-[#142131] p-8">
  <p className="text-center text-sm text-[#91A0B2]">
  {match.league}
</p>

  <div className="mt-6 flex flex-col items-center justify-between gap-6 sm:flex-row">
    <div className="text-center">
      <h2 className="text-lg font-bold sm:text-xl">{match.homeTeam}</h2>
    </div>

    <div className="text-center">
      <p className="text-3xl sm:text-4xl font-bold text-[#9BE33D]">
  {match.homeScore} : {match.awayScore}
</p>
      <p className="mt-2 text-sm font-semibold text-[#36C978]">
  {match.status}
</p>

<p className="mt-1 text-xs text-[#91A0B2]">
  {match.date} · {match.time}
</p>
    </div>

    <div className="text-center">
      <h2 className="text-lg font-bold sm:text-xl">{match.awayTeam}</h2>
    </div>
  </div>
</div>

<div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
  <div className="rounded-2xl border border-[#29394A] bg-[#142131] p-5">
    <p className="text-sm text-[#91A0B2]">Home Team</p>
    <h2 className="mt-2 text-xl font-bold">{match.homeTeam}</h2>
    <p className="mt-2 text-sm text-[#91A0B2]">
      Home Stadium
    </p>
  </div>

  <div className="rounded-2xl border border-[#29394A] bg-[#142131] p-5">
    <p className="text-sm text-[#91A0B2]">Away Team</p>
    <h2 className="text-lg font-bold sm:text-xl">{match.awayTeam}</h2>
    <p className="mt-2 text-sm text-[#91A0B2]">
      Away Team
    </p>
  </div>
</div>

<div className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-6">
  <h2 className="mb-5 text-lg font-bold">Goal Scorers</h2>

  <div className="space-y-4">
    {match.scorers.map((scorer, index) => (
      <div
        key={index}
        className="flex items-center justify-between rounded-lg bg-[#0E1722] p-4"
      >
        <div>
          <p className="font-semibold">{scorer.player}</p>
          <p className="mt-1 text-sm text-[#91A0B2]">
            {scorer.team}
          </p>
        </div>

        <span className="font-bold text-[#9BE33D]">
          {scorer.minute}
        </span>
      </div>
    ))}
  </div>
</div>
<div className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-6">
  <h2 className="mb-6 text-lg font-bold">Match Statistics</h2>

  {[
    {
      label: "Possession",
      home: match.statistics.possession.home,
      away: match.statistics.possession.away,
      suffix: "%",
    },
    {
      label: "Shots",
      home: match.statistics.shots.home,
      away: match.statistics.shots.away,
      suffix: "",
    },
    {
      label: "Corners",
      home: match.statistics.corners.home,
      away: match.statistics.corners.away,
      suffix: "",
    },
  ].map((stat) => (
    <div key={stat.label} className="mb-6 last:mb-0">
      <div className="mb-2 flex justify-between text-sm">
        <span className="font-semibold">
          {stat.home}{stat.suffix}
        </span>

        <span className="text-[#91A0B2]">{stat.label}</span>

        <span className="font-semibold">
          {stat.away}{stat.suffix}
        </span>
      </div>

      <div className="flex h-2 overflow-hidden rounded-full bg-[#0E1722]">
        <div
          className="bg-[#9BE33D]"
          style={{
            width: `${(stat.home / (stat.home + stat.away)) * 100}%`,
          }}
        />

        <div
          className="bg-[#91A0B2]"
          style={{
            width: `${(stat.away / (stat.home + stat.away)) * 100}%`,
          }}
        />
      </div>
    </div>
  ))}
</div>

<div className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-6">
  <h2 className="mb-5 text-lg font-bold">Match Information</h2>

  <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
    <div>
      <p className="text-sm text-[#91A0B2]">Stadium</p>
      <p className="mt-1 font-semibold">{match.stadium}</p>
    </div>

    <div>
      <p className="text-sm text-[#91A0B2]">Referee</p>
      <p className="mt-1 font-semibold">{match.referee}</p>
    </div>

    <div>
      <p className="text-sm text-[#91A0B2]">Attendance</p>
      <p className="mt-1 font-semibold">{match.attendance}</p>
    </div>
  </div>
</div>

<div className="mt-6 rounded-2xl border border-[#29394A] bg-[#142131] p-6">
  <h2 className="mb-6 text-lg font-bold">Match Events</h2>

  <div className="space-y-5">
    {match.events.map((event, index) => (
      <div key={index} className="flex items-center gap-4">
        <span className="w-12 shrink-0 text-sm font-bold text-[#9BE33D]">
          {event.minute}
        </span>

        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0E1722]">
          {event.type === "goal" && "⚽"}
          {event.type === "yellow" && "🟨"}
          {event.type === "red" && "🟥"}
          {event.type === "substitution" && "🔄"}
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold">{event.player}</p>
          <p className="text-sm text-[#91A0B2]">
            {event.team} · {event.description}
          </p>
        </div>
      </div>
    ))}
  </div>
</div>
    </main>
  );
}