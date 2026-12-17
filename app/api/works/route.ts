import { NextResponse } from "next/server";
import { getWorks, saveWorks, type Work } from "../../../lib/works";
import { isAuthenticated } from "../../../lib/auth";

export async function GET() {
  return NextResponse.json(getWorks());
}

export async function PUT(request: Request) {
  if (!(await isAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const works = (await request.json()) as Work[];
  if (!Array.isArray(works)) {
    return NextResponse.json({ error: "Expected array" }, { status: 400 });
  }
  saveWorks(works);
  return NextResponse.json(getWorks());
}
