
type Status = "Live" | "Finished" | "Upcoming";

const styles: Record<Status, string> = {
  Live: "bg-[#36C978]/15 text-[#36C978]",
  Finished: "bg-[#29394A] text-[#91A0B2]",
  Upcoming: "bg-[#F5B942]/15 text-[#F5B942]",
};

export function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[status]}`}>
      {status}
    </span>
  );
}
