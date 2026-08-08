import type { Metadata } from "next";
import "./globals.css";
import { ChallengeProvider } from "@/components/challenge-provider";

export const metadata: Metadata = {
  title: "ABTalks — 60 days of visible progress",
  description: "A focused daily coding challenge for college students.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ChallengeProvider>{children}</ChallengeProvider>
      </body>
    </html>
  );
}
