import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Football Analytics",
  description: "Football Analytics Dashboard",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
  lang="uk"
  className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
>
      <body>
  <TooltipProvider>{children}</TooltipProvider>
</body>
    </html>
  );
}
