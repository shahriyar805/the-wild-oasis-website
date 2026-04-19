import GoogleProvider from "next-auth/providers/google";
// import type { NextRequest } from "next/server";
import NextAuth from "next-auth";
import { createGuest, getGuest, getGuestsLastId } from "./data-service";
import type { Account, Profile, User, Session } from "@auth/core/types";

interface AuthorizedCallbackParams {
  auth: Session | null;
  // request: NextRequest;
}

interface SignInCallbackParams {
  user: User | null;
  account?: Account | null;
  profile?: Profile | null;
}

interface SessionCallbackParams {
  session: Session;
  // user: User;
}

const authConfig = {
  providers: [
    GoogleProvider({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
  ],
  callbacks: {
    authorized({ auth }: AuthorizedCallbackParams) {
      return !!auth?.user;
    },
    async signIn({ user }: SignInCallbackParams) {
      try {
        const existingGuest = await getGuest(user?.email, false);
        const lastGuestsId = await getGuestsLastId();

        if (!existingGuest)
          await createGuest({
            id: `${lastGuestsId + 1}`,
            email: user?.email ?? "",
            fullName: user?.name ?? "",
            nationalId: "",
            nationality: "",
            countryFlag: "",
          });

        return true;
      } catch (err) {
        console.error("Error in signIn callback: ", (err as Error).message);
        return false;
      }
    },
    async session({ session }: SessionCallbackParams) {
      if (session?.user?.email) {
        const guest = await getGuest(session.user.email, true);
        session.user.guestId = guest.id;
      }

      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
};

export const {
  auth,
  signIn,
  signOut,
  handlers: { GET, POST },
} = NextAuth(authConfig);
