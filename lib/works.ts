import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "data", "works.json");

export type Work = {
  id: string;
  title: string;
  category: string;
  description: string;
  video: string;
  poster: string;
  orientation: "landscape" | "portrait";
  featured: boolean;
  order: number;
};

export function getWorks(): Work[] {
  const raw = fs.readFileSync(DATA_FILE, "utf8");
  const works = JSON.parse(raw) as Work[];
  return works.sort((a, b) => a.order - b.order);
}

export function saveWorks(works: Work[]) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(works, null, 2) + "\n", "utf8");
}
