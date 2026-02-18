import type { Metadata } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  weight: ["400", "700", "800", "900"],
});

const fredoka = Fredoka({
  subsets: ["latin"],
  variable: "--font-fredoka",
  weight: "400",
});

export const metadata: Metadata = {
  title: "CodeQuest 🚀 | Learn to Code Through Adventure!",
  description:
    "A kid-friendly coding adventure game that teaches variables, loops, functions, if/else, and objects through storytelling with Byte the Fox!",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${nunito.variable} ${fredoka.variable} bg-game-bg font-nunito`}>
        {children}
      </body>
    </html>
  );
}
