import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";

// keep types broad to avoid depending on next-auth types in this workspace
type AnyObj = any;

export const adminEmails = (process.env.ADMIN_EMAILS || "")
  .split(",")
  .map((email) => email.trim())
  .filter(Boolean);

export const authOptions: AnyObj = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID || "",
      clientSecret: process.env.GOOGLE_CLIENT_SECRET || "",
    }),
  ],
  secret: process.env.AUTH_SECRET,
  pages: {
    signIn: "/api/auth/signin",
  },
  callbacks: {
    // keep typing broad to avoid next-auth type coupling in this repo
    async session({ session, token }: { session: AnyObj; token: AnyObj }) {
      if (session?.user) {
        (session.user as any).id = token?.sub as string;
      }
      return session;
    },
  },
};

// export handlers and auth so route files and middleware can use them
export const { handlers, auth } = NextAuth(authOptions);

export async function requireAdminSession(request: Request) {
  // dynamically import getServerSession to avoid static type import issues
  const imported: any = await import("next-auth");
  const getServerSession = imported.getServerSession as any;
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    return Response.json({ message: "Unauthorized" }, { status: 401 });
  }

  if (!adminEmails.includes(session.user.email)) {
    return Response.json(
      { message: "Forbidden: Akun Anda tidak memiliki akses sebagai admin." },
      { status: 403 }
    );
  }

  return session;
}
