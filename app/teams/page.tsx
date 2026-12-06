import Sidebar from "@/components/layout/sidebar";

const teams = [
  { name: "Manchester City", league: "Premier League", points: 42, wins: 13, color: "#6CABDD" },
  { name: "Arsenal", league: "Premier League", points: 39, wins: 12, color: "#EF0107" },
  { name: "Liverpool", league: "Premier League", points: 36, wins: 11, color: "#C8102E" },
  { name: "Real Madrid", league: "La Liga", points: 45, wins: 14, color: "#FEBE10" },
  { name: "Barcelona", league: "La Liga", points: 41, wins: 13, color: "#A50044" },
  { name: "Bayern Munich", league: "Bundesliga", points: 40, wins: 13, color: "#DC052D" },
];

export default function TeamsPage() {
  return (
    <div className="flex min-h-screen bg-[#080E16]">
    <Sidebar />

    <main className="min-w-0 flex-1 p-6 text-[#F3F6F9] md:p-10">
      <header className="mb-10">
        <p className="text-sm text-[#91A0B2]">Football Analytics</p>
        <h1 className="mt-2 text-3xl font-bold">Teams</h1>
        <p className="mt-2 text-sm text-[#91A0B2]">
          Explore football teams and their performance
        </p>
      </header>

      <div className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {teams.map((team, index) => (
          <article
            key={team.name}
            className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6 transition hover:border-[#9BE33D]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-[#91A0B2]">
                TEAM #{index + 1}
              </span>
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: team.color }}
              />
            </div>

            <h2 className="mt-5 text-xl font-bold">{team.name}</h2>
            <p className="mt-2 text-sm text-[#91A0B2]">{team.league}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#29394A] pt-5">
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
          </article>
        ))}
      </div>
    </main>
    </div>
  );
}
