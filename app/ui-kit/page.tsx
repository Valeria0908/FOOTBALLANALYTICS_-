
"use client";
import { Checkbox } from "@/components/ui/checkbox";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useState } from "react";
import { Search, Plus, Pencil, Trash2 } from "lucide-react";

import { StatusBadge } from "@/components/status-badge";

export default function UIKitPage() {
  const [tab, setTab] = useState("Overview");
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const buttonClass =
    "rounded-lg px-4 py-2 text-sm font-semibold transition hover:opacity-80 disabled:cursor-not-allowed disabled:opacity-40";

  const cardClass =
    "rounded-xl border border-[#29394A] bg-[#0E1722] p-5";

  return (
    <main className="min-h-screen bg-[#080E16] p-6 text-[#F3F6F9] md:p-10">
      <div className="mx-auto max-w-7xl space-y-10">

        <header>
          <p className="text-sm text-[#9BE33D]">DESIGN SYSTEM</p>
          <h1 className="mt-2 text-3xl font-bold">Football Analytics UI Kit</h1>
          <p className="mt-2 text-sm text-[#91A0B2]">
            Reusable components for football analytics platform
          </p>
        </header>

        {/* BUTTONS */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Buttons</h2>
          <div className="flex flex-wrap gap-3">
            <button className={`${buttonClass} bg-[#9BE33D] text-[#080E16]`}>
              Primary
            </button>
            <button className={`${buttonClass} bg-[#29394A] text-white`}>
              Secondary
            </button>
            <button className={`${buttonClass} border border-[#29394A]`}>
              Outline
            </button>
            <button
  disabled
  className={`${buttonClass} bg-[#29394A] text-[#91A0B2] opacity-40 cursor-not-allowed`}
>
  Disabled
</button>
            <button className={`${buttonClass} bg-[#9BE33D] text-[#080E16]`}>
              ↻ Loading
            </button>

<div className="flex flex-wrap gap-3">
  <button className="flex items-center gap-2 rounded-lg bg-[#9BE33D] px-4 py-3 font-semibold text-[#080E16] hover:bg-[#B4F36A] active:scale-95 transition">
    <Plus size={18} />
    Add match
  </button>

  <button className="flex items-center gap-2 rounded-lg border border-[#29394A] px-4 py-3 hover:bg-[#142131]">
    <Pencil size={16} />
    Edit
  </button>

  <button className="flex items-center gap-2 rounded-lg border border-[#29394A] px-4 py-3 hover:bg-[#142131]">
    <Trash2 size={16} />
    Delete
  </button>
</div>

          </div>
        </section>

        {/* INPUTS */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Inputs & Filters</h2>
          <div className="grid gap-4 md:grid-cols-3">
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search teams..."
              className="rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 outline-none focus:border-[#9BE33D]"
            />
            <input
  aria-invalid="true"
  placeholder="Invalid email"
  className="rounded-lg border border-[#EF5350] bg-[#142131] px-4 py-3 text-white outline-none"
/>
            <select className="rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3">
              <option>All leagues</option>
              <option>Premier League</option>
              <option>La Liga</option>
              <option>Serie A</option>
            </select>
            <input
              disabled
              placeholder="Disabled input"
              className="rounded-lg border border-[#29394A] bg-[#142131] px-4 py-3 opacity-40"
            />
          </div>
          <p className="mt-3 text-sm text-[#91A0B2]">
            Search value: {search || "No search"}
          </p>
        </section>

        {/* TABS */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Tabs</h2>
          <div className="flex flex-wrap gap-2">
            {["Overview", "Statistics", "Events"].map((item) => (
              <button
                key={item}
                onClick={() => setTab(item)}
                className={`${buttonClass} ${
                  tab === item
                    ? "bg-[#9BE33D] text-[#080E16]"
                    : "bg-[#142131] text-[#91A0B2]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-[#91A0B2]">
            Active tab: {tab}
          </p>
        </section>

        {/* BADGES */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Status Badges</h2>
          <div className="flex flex-wrap gap-3">
  <StatusBadge status="Live" />
  <StatusBadge status="Finished" />
  <StatusBadge status="Upcoming" />
</div>
          
        </section>

        {/* CARDS */}
        <section>
          <h2 className="mb-5 text-xl font-bold">Cards & Statistics</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Total Goals", "248", "+12%"],
              ["Assists", "186", "+8%"],
              ["Matches", "96", "+5%"],
              ["Clean Sheets", "32", "+3%"],
            ].map(([label, value, change]) => (
              <div key={label} className={cardClass}>
                <p className="text-sm text-[#91A0B2]">{label}</p>
                <p className="mt-3 text-3xl font-bold">{value}</p>
                <p className="mt-2 text-sm text-[#36C978]">{change}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FOOTBALL MATCH */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Match Card</h2>
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="text-center">
              <div className="text-3xl">🔴</div>
              <p className="mt-2 font-semibold">Arsenal</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold">2 : 1</p>
              <span className="text-sm text-[#36C978]">● LIVE</span>
            </div>
            <div className="text-center">
              <div className="text-3xl">🔵</div>
              <p className="mt-2 font-semibold">Chelsea</p>
            </div>
          </div>
          <p className="mt-5 text-center text-sm text-[#91A0B2]">
            Premier League · Emirates Stadium
          </p>
        </section>

        {/* TABLE */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">League Table</h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[450px] text-left text-sm">
              <thead className="text-[#91A0B2]">
                <tr className="border-b border-[#29394A]">
                  <th className="p-3">#</th>
                  <th className="p-3">Team</th>
                  <th className="p-3">MP</th>
                  <th className="p-3">W</th>
                  <th className="p-3">PTS</th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["1", "Arsenal", "15", "11", "34"],
                  ["2", "Liverpool", "15", "10", "32"],
                  ["3", "Chelsea", "15", "9", "29"],
                ].map((team) => (
                  <tr key={team[0]} className="border-b border-[#29394A]">
                    {team.map((value) => (
                      <td key={value} className="p-3">{value}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-4 flex items-center gap-3">
            <button
              onClick={() => setPage(Math.max(1, page - 1))}
              className={`${buttonClass} bg-[#142131]`}
            >
              Previous
            </button>
            <span className="text-sm text-[#91A0B2]">Page {page}</span>
            <button
              onClick={() => setPage(page + 1)}
              className={`${buttonClass} bg-[#142131]`}
            >
              Next
            </button>
          </div>
        </section>

        {/* MODAL */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Modal & Notifications</h2>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowModal(true)}
              className={`${buttonClass} bg-[#9BE33D] text-[#080E16]`}
            >
              Open Modal
            </button>
            <span className="rounded-lg bg-[#36C978]/15 px-4 py-2 text-sm text-[#36C978]">
              Success notification
            </span>
            <span className="rounded-lg bg-[#F5B942]/15 px-4 py-2 text-sm text-[#F5B942]">
              Warning notification
            </span>
          </div>
        </section>

        {/* EMPTY & LOADING */}
        <section className={cardClass}>
          <h2 className="mb-5 text-xl font-bold">Empty & Loading States</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-lg bg-[#142131] p-6 text-center">
              <p className="text-2xl">📭</p>
              <p className="mt-2 font-semibold">No data available</p>
              <p className="mt-1 text-sm text-[#91A0B2]">
                There are no matches to display.
              </p>
            </div>
            <div className="rounded-lg bg-[#142131] p-6 text-center">
              <div className="mx-auto h-7 w-7 animate-spin rounded-full border-4 border-[#29394A] border-t-[#9BE33D]" />
<p className="mt-3 font-semibold">Loading...</p>
              <p className="mt-1 text-sm text-[#91A0B2]">
                Please wait.
              </p>
            </div>
          </div>
        </section>

 {/* Checkbox, Switch & Tooltip */}
<section className="rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
  <h2 className="mb-5 text-lg font-semibold text-white">
    Controls & Tooltips
  </h2>

  <div className="flex flex-col gap-5">
    <div className="flex items-center gap-3">
      <Checkbox id="terms" />
      <label htmlFor="terms" className="text-sm text-[#F3F6F9]">
        Enable notifications
      </label>
    </div>

    <div className="flex items-center gap-3">
      <Switch id="live-updates" />
      <label htmlFor="live-updates" className="text-sm text-[#F3F6F9]">
        Live match updates
      </label>
    </div>

    <div>

      
      <Tooltip>
  <TooltipTrigger className="rounded-lg border border-[#29394A] px-4 py-2 text-sm text-white hover:bg-[#142131]">
    Hover for tooltip
  </TooltipTrigger>
  <TooltipContent>
    <p>Additional match information</p>
  </TooltipContent>
</Tooltip>
    </div>
  </div>
</section>


      </div>

      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-xl border border-[#29394A] bg-[#0E1722] p-6">
            <h2 className="text-xl font-bold">Example Modal</h2>
            <p className="mt-3 text-sm text-[#91A0B2]">
              This is a reusable modal window example.
            </p>
            <button
              onClick={() => setShowModal(false)}
              className={`${buttonClass} mt-5 bg-[#9BE33D] text-[#080E16]`}
            >
              Close
            </button>
          </div>
        </div>
      )}
     
    </main>
  );
}
