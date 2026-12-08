
const teams = [
  { position: 1, name: "Arsenal", played: 20, won: 15, drawn: 3, lost: 2, goalsFor: 42, goalsAgainst: 16, points: 48 },
  { position: 2, name: "Liverpool", played: 20, won: 14, drawn: 4, lost: 2, goalsFor: 45, goalsAgainst: 18, points: 46 },
  { position: 3, name: "Manchester City", played: 20, won: 13, drawn: 5, lost: 2, goalsFor: 44, goalsAgainst: 20, points: 44 },
  { position: 4, name: "Aston Villa", played: 20, won: 12, drawn: 3, lost: 5, goalsFor: 38, goalsAgainst: 25, points: 39 },
  { position: 5, name: "Tottenham", played: 20, won: 11, drawn: 4, lost: 5, goalsFor: 42, goalsAgainst: 30, points: 37 },
  { position: 6, name: "Manchester United", played: 20, won: 10, drawn: 2, lost: 8, goalsFor: 22, goalsAgainst: 27, points: 32 },
  { position: 7, name: "West Ham", played: 20, won: 9, drawn: 4, lost: 7, goalsFor: 33, goalsAgainst: 30, points: 31 },
  { position: 8, name: "Brighton", played: 20, won: 8, drawn: 6, lost: 6, goalsFor: 38, goalsAgainst: 33, points: 30 },
];

export default function CompetitionsPage() {
  return (
    <main className="min-h-screen bg-[#080E16] p-6 text-[#F3F6F9] md:p-10">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm text-[#91A0B2]">Football Analytics</p>
          <h1 className="mt-1 text-3xl font-bold">Competitions</h1>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Competition standings and team performance
          </p>
        </div>

        <div className="rounded-lg border border-[#29394A] bg-[#0E1722] px-4 py-3 text-sm text-[#91A0B2]">
          Season 2026/27
        </div>
      </header>

      <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-[#29394A] bg-[#0E1722] p-5">
          <p className="text-sm text-[#91A0B2]">Competition</p>
          <h2 className="mt-2 text-xl font-bold">Premier League</h2>
          <p className="mt-1 text-xs text-[#91A0B2]">England</p>
        </div>

        <div className="rounded-xl border border-[#29394A] bg-[#0E1722] p-5">
          <p className="text-sm text-[#91A0B2]">Participating Teams</p>
          <h2 className="mt-2 text-3xl font-bold">20</h2>
          <p className="mt-1 text-xs text-[#91A0B2]">Teams in the competition</p>
        </div>

        <div className="rounded-xl border border-[#29394A] bg-[#0E1722] p-5">
          <p className="text-sm text-[#91A0B2]">Matches Played</p>
          <h2 className="mt-2 text-3xl font-bold">200</h2>
          <p className="mt-1 text-xs text-[#91A0B2]">Across the competition</p>
        </div>
      </section>

      <section className="overflow-hidden rounded-xl border border-[#29394A] bg-[#0E1722]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#29394A] p-5">
          <div>
            <h2 className="text-xl font-bold">League Table</h2>
            <p className="mt-1 text-sm text-[#91A0B2]">
              Premier League · Season 2026/27
            </p>
          </div>

          <span className="rounded-lg bg-[#142131] px-3 py-2 text-xs font-semibold text-[#9BE33D]">
            Current Standings
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-[#142131] text-xs uppercase tracking-wider text-[#91A0B2]">
              <tr>
                <th className="px-4 py-4">Pos</th>
                <th className="px-4 py-4">Team</th>
                <th className="px-4 py-4 text-center">P</th>
                <th className="px-4 py-4 text-center">W</th>
                <th className="px-4 py-4 text-center">D</th>
                <th className="px-4 py-4 text-center">L</th>
                <th className="px-4 py-4 text-center">GF</th>
                <th className="px-4 py-4 text-center">GA</th>
                <th className="px-4 py-4 text-center">GD</th>
                <th className="px-4 py-4 text-center">PTS</th>
              </tr>
            </thead>

            <tbody>
              {teams.map((team) => {
                const goalDifference = team.goalsFor - team.goalsAgainst;

                return (
                  <tr
                    key={team.name}
                    className="border-t border-[#29394A] transition hover:bg-[#142131]"
                  >
                    <td className="px-4 py-4">
                      <span
                        className={`font-bold ${
                          team.position <= 4
                            ? "text-[#9BE33D]"
                            : "text-[#91A0B2]"
                        }`}
                      >
                        {team.position}
                      </span>
                    </td>

                    <td className="whitespace-nowrap px-4 py-4 font-semibold">
                      {team.name}
                    </td>

                    <td className="px-4 py-4 text-center">{team.played}</td>
                    <td className="px-4 py-4 text-center">{team.won}</td>
                    <td className="px-4 py-4 text-center">{team.drawn}</td>
                    <td className="px-4 py-4 text-center">{team.lost}</td>
                    <td className="px-4 py-4 text-center">{team.goalsFor}</td>
                    <td className="px-4 py-4 text-center">{team.goalsAgainst}</td>

                    <td className="px-4 py-4 text-center">
                      <span
                        className={
                          goalDifference > 0
                            ? "text-[#36C978]"
                            : goalDifference < 0
                              ? "text-[#EF5350]"
                              : "text-[#91A0B2]"
                        }
                      >
                        {goalDifference > 0 ? "+" : ""}
                        {goalDifference}
                      </span>
                    </td>

                    <td className="px-4 py-4 text-center font-bold text-[#9BE33D]">
                      {team.points}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="flex flex-wrap gap-5 border-t border-[#29394A] p-5 text-xs text-[#91A0B2]">
          <span><span className="mr-2 inline-block h-2 w-2 rounded-full bg-[#9BE33D]" />Champions League qualification places</span>
          <span>P — Played</span>
          <span>W — Won</span>
          <span>D — Drawn</span>
          <span>L — Lost</span>
          <span>GD — Goal Difference</span>
          <span>PTS — Points</span>
        </div>
      </section>
    </main>
  );
}
