
import type { ReactNode } from "react";

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[#080E16] px-4 py-10 text-[#F3F6F9]">
      <div className="flex w-full max-w-md flex-col justify-center">
        {children}
      </div>
    </main>
  );
}
