import type { Metadata } from "next";
import { LIVE_PROFILE_URL } from "../lib/profiles";
import "./globals.css";

const TITLE = "Raja Usman Rauf — Video Editor & Motion Designer";
const DESCRIPTION =
  "Portfolio of Raja Usman Rauf, video editor and motion designer with 4+ years of experience. YouTube documentaries, map animations, cinematic editing, motion graphics, real estate and sports content — Adobe Premiere Pro, After Effects, Photoshop and DaVinci Resolve.";

export const metadata: Metadata = {
  metadataBase: new URL(LIVE_PROFILE_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "profile",
    url: "/",
    title: TITLE,
    description: DESCRIPTION,
  },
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
