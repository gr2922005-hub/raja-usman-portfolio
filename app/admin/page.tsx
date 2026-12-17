import AdminClient from "../AdminClient";
import { getWorks } from "../../lib/works";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Owner panel — Usman Portfolio",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return <AdminClient initialWorks={getWorks()} />;
}
