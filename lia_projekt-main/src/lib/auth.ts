import bcrypt from "bcryptjs";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import db from "@/lib/db";

type User = { id: number; name: string; email: string; password: string };

export const authOptions: NextAuthOptions = {
  pages: { signIn: "/login" },
  providers: [
    CredentialsProvider({
      credentials: {
        email: { label: "E-post", type: "email" },
        password: { label: "Lösenord", type: "password" },
      },
      // Kollar om användaren finns i databasen och om lösenordet stämmer
      async authorize(credentials) {
        if (!credentials) return null;

        const user = db
          .prepare("SELECT * FROM users WHERE email = ?")
          .get(credentials.email.trim().toLowerCase()) as User | undefined;

        if (!user || !(await bcrypt.compare(credentials.password, user.password))) {
          return null;
        }
        return { id: String(user.id), name: user.name, email: user.email };
      },
    }),
  ],
};
