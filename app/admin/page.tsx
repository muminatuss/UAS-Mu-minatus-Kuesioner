import { getAdminSummary } from "@/src/lib/summary";
import { authOptions, adminEmails } from "@/src/auth";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function signOut() {
  "use server";
  redirect("/api/auth/signout");
}

export default async function AdminPage({
  searchParams,
}: {
  searchParams: { unauthorized?: string };
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/api/auth/signin");
  }

  const userEmail = session.user.email;
  const isAdmin = adminEmails.includes(userEmail);
  const isUnauthorizedPage = searchParams?.unauthorized === "1";

  if (!isAdmin || isUnauthorizedPage) {
    return (
      <main className="min-h-screen bg-slate-50 p-6">
        <div className="mx-auto max-w-4xl rounded-2xl bg-white p-10 shadow-sm ring-1 ring-slate-100">
          <h1 className="text-2xl font-bold text-slate-900">
            Akses Ditolak
          </h1>
          <p className="mt-4 text-slate-600">
            Akun Anda tidak memiliki akses sebagai admin.
          </p>
          <div className="mt-6 space-y-3 text-sm text-slate-700">
            <p>Nama: {session.user.name ?? "Nama tidak tersedia"}</p>
            <p>Email: {userEmail}</p>
          </div>
          <form action={signOut} className="mt-6">
            <button
              type="submit"
              className="rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              Logout
            </button>
          </form>
        </div>
      </main>
    );
  }

  const data = await getAdminSummary();

  return (
    <main className="min-h-screen bg-slate-50 p-6">
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-slate-900">Dashboard Admin</h1>
              <p className="mt-2 text-slate-600">
                Nama: <strong>{session.user.name ?? "Nama tidak tersedia"}</strong>
              </p>
              <p className="mt-1 text-slate-600">
                Email: <strong>{userEmail}</strong>
              </p>
              <p className="mt-2 text-slate-600">
                Total pengirim masukan: <strong>{data.totalRespondents}</strong>
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <a
                href="/api/admin/export"
                className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-700"
              >
                Download Hasil Kuesioner
              </a>
              <form action={signOut}>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
                >
                  Logout
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-100">
          <h2 className="mb-4 text-xl font-bold text-slate-900">
            Masukan Terbaru
          </h2>

          <div className="space-y-4">
            {data.recentSubmissions.map((submission) => (
              <div
                key={submission.id}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex flex-col gap-1 md:flex-row md:items-center md:justify-between">
                  <p className="font-semibold text-slate-900">{submission.name}</p>
                  <p className="text-sm text-slate-500">
                    {new Date(submission.createdAt).toLocaleString("id-ID")}
                  </p>
                </div>
                <p className="mt-3 whitespace-pre-wrap text-sm text-slate-700">
                  {submission.feedback}
                </p>

                <div className="mt-4 grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Gambar
                    </p>
                    {submission.imageUrl ? (
                      <a href={submission.imageUrl} target="_blank" rel="noreferrer">
                        <img
                          src={submission.imageUrl}
                          alt="Lampiran gambar"
                          className="max-h-64 w-full rounded-lg border border-slate-200 object-contain"
                        />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-500">Tidak ada gambar.</p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Screenshot
                    </p>
                    {submission.screenshotUrl ? (
                      <a
                        href={submission.screenshotUrl}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <img
                          src={submission.screenshotUrl}
                          alt="Lampiran screenshot"
                          className="max-h-64 w-full rounded-lg border border-slate-200 object-contain"
                        />
                      </a>
                    ) : (
                      <p className="text-sm text-slate-500">Tidak ada screenshot.</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {data.recentSubmissions.length === 0 && (
              <div className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                Belum ada masukan yang masuk.
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
