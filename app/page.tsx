import HomeClient from "./HomeClient";
import { getWorks } from "../lib/works";

export const dynamic = "force-dynamic";

export default function Home() {
  const works = getWorks();
  return <HomeClient works={works} />;
}
