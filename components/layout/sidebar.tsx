
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { icon: "◫", label: "Overview", href: "/" },
  { icon: "⚽", label: "Matches", href: "/matches" },
  { icon: "♧", label: "Competitions", href: "/competitions" },
  { icon: "♧", label: "Teams", href: "/teams" },
  { icon: "♙", label: "Players", href: "/players" },
  { icon: "▥", label: "Statistics", href: "/statistics" },
  { icon: "⇧", label: "Import Data", href: "/import" },
  { icon: "⚙", label: "Settings", href: "/settings" },
  { label: "UI Kit", href: "/ui-kit" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-64 shrink-0 border-r border-[#29394A] bg-[#0E1722] p-6 md:block">
      <div className="mb-10 text-xl font-bold">
        FOOTBALL<span className="text-[#9BE33D]">ANALYTICS</span>
      </div>

      <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#91A0B2]">
        Main Menu
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href ||
                pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-4 py-3 transition ${
                isActive
                  ? "bg-[#9BE33D] font-semibold text-[#080E16]"
                  : "text-[#91A0B2] hover:bg-[#142131] hover:text-[#F3F6F9]"
              }`}
            >
              <span>{item.icon}</span>
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-12 rounded-xl border border-[#29394A] bg-[#142131] p-4">
        <p className="text-sm font-semibold">Season 2026/27</p>
        <p className="mt-1 text-xs text-[#91A0B2]">
          Football Analytics Dashboard
        </p>
      </div>
    </aside>
  );
}
