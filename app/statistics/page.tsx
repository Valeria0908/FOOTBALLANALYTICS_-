import Sidebar from "@/components/layout/sidebar";

const statistics = [
  { title: "Total Goals", value: "684", change: "+12.5%" },
  { title: "Total Assists", value: "492", change: "+8.3%" },
  { title: "Matches Played", value: "248", change: "+5.2%" },
  { title: "Clean Sheets", value: "76", change: "+3.8%" },
];

const topScorers = [
  { name: "Erling Haaland", team: "Manchester City", goals: 18 },
  { name: "Harry Kane", team: "Bayern Munich", goals: 16 },
  { name: "Mohamed Salah", team: "Liverpool", goals: 15 },
  { name: "Jude Bellingham", team: "Real Madrid", goals: 12 },
];

const topAssists = [
  { name: "Kevin De Bruyne", team: "Manchester City", assists: 11 },
  { name: "Mohamed Salah", team: "Liverpool", assists: 8 },
  { name: "Bukayo Saka", team: "Arsenal", assists: 7 },
  { name: "Jude Bellingham", team: "Real Madrid", assists: 5 },
];

export default function StatisticsPage() {
  return (
  <div className="flex min-h-screen bg-[#080E16]">
    <Sidebar />

    <main className="min-w-0 flex-1 p-6 text-[#F3F6F9] md:p-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm text-[#9BE33D]">FOOTBALL ANALYTICS / STATISTICS</p>
          <h1 className="mt-2 text-3xl font-bold">Statistics</h1>
          <p className="mt-2 text-[#91A0B2]">
            Season performance and competition insights
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statistics.map((stat) => (
            <div
              key={stat.title}
              className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6"
            >
              <p className="text-sm text-[#91A0B2]">{stat.title}</p>
              <p className="mt-3 text-3xl font-bold">{stat.value}</p>
              <p className="mt-2 text-sm text-[#9BE33D]">
                {stat.change} <span className="text-[#91A0B2]">vs previous period</span>
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-2">
          <section className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
            <h2 className="text-xl font-semibold">Top Scorers</h2>
            <p className="mt-1 text-sm text-[#91A0B2]">Players with most goals</p>

            <div className="mt-6 space-y-5">
              {topScorers.map((player, index) => (
                <div key={player.name} className="flex items-center gap-4">
                  <span className="w-6 text-sm text-[#91A0B2]">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{player.name}</p>
                    <p className="text-sm text-[#91A0B2]">{player.team}</p>
                  </div>
                  <span className="text-xl font-bold text-[#9BE33D]">
                    {player.goals}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
            <h2 className="text-xl font-semibold">Top Assists</h2>
            <p className="mt-1 text-sm text-[#91A0B2]">Players with most assists</p>

            <div className="mt-6 space-y-5">
              {topAssists.map((player, index) => (
                <div key={player.name} className="flex items-center gap-4">
                  <span className="w-6 text-sm text-[#91A0B2]">
                    {index + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-medium">{player.name}</p>
                    <p className="text-sm text-[#91A0B2]">{player.team}</p>
                  </div>
                  <span className="text-xl font-bold text-[#9BE33D]">
                    {player.assists}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
      </div>
  );
}
