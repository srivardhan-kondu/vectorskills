import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { isDatabaseConfigured } from "@/lib/db";
import { listStudents, studentsToCsv } from "@/lib/students";

export async function GET(request: Request) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isDatabaseConfigured()) {
    return NextResponse.json(
      { error: "DATABASE_URL is not configured." },
      { status: 503 },
    );
  }

  const { searchParams } = new URL(request.url);
  try {
    const { students } = await listStudents({
      query: searchParams.get("q") ?? undefined,
      status: searchParams.get("status") ?? undefined,
      track: searchParams.get("track") ?? undefined,
      stage: searchParams.get("stage") ?? undefined,
    });

    const csv = studentsToCsv(students);
    const stamp = new Date().toISOString().slice(0, 10);
    return new NextResponse(csv, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="vectorskills-students-${stamp}.csv"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    console.error("[admin/students/export] failed", err);
    return NextResponse.json(
      { error: "Failed to export CSV." },
      { status: 500 },
    );
  }
}
