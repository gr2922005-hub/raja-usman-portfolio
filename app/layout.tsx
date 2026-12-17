import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Raja Usman Rauf — Video Editor & Motion Designer",
  description:
    "Portfolio of Raja Usman Rauf, video editor and motion designer with 4+ years of experience. YouTube documentaries, map animations, cinematic editing, motion graphics, real estate and sports content — Adobe Premiere Pro, After Effects, Photoshop and DaVinci Resolve.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="ambience" />
        <div className="grid-lines" />
        {children}
      </body>
    </html>
  );
}
