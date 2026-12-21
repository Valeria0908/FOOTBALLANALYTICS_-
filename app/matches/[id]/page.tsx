import { Suspense } from "react";
import MatchDetailsClient from "./match-details-client";

export default function MatchDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#080E16] p-10 text-[#F3F6F9]">
          Loading match...
        </main>
      }
    >
      <MatchDetailsClient params={params} />
    </Suspense>
  );
}