import { getAdminSummary } from "@/src/lib/summary";
import { requireAdminSession } from "@/src/auth";

export const runtime = "nodejs";

export async function GET(request: Request) {
  const authResult = await requireAdminSession(request);
  if (authResult instanceof Response) {
    return authResult;
  }

  try {
    const data = await getAdminSummary();
    return Response.json(data);
  } catch (error) {
    console.error("Failed to fetch admin summary:", error);
    return Response.json(
      { message: "Terjadi kesalahan server" },
      { status: 500 }
    );
  }
}
