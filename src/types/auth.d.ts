import { DefaultSession } from "@auth/core/types";

declare module "@auth/core/types" {
  /**
   * Extend the Session type – this affects:
   *   - the return value of auth()
   *   - useSession().data
   *   - getSession() / etc.
   */
  interface Session {
    user: {
      guestId?: string;
    } & DefaultSession["user"];
  }
}
