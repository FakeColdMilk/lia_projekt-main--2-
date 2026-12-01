import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import { getServerSession } from "next-auth";
import LogoutButton from "@/components/LogoutButton";
import { authOptions } from "@/lib/auth";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Butiken",
  description: "En enkel webbutik",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="sv">
      <body className={inter.className}>
        <nav className="flex flex-wrap items-center gap-4 bg-slate-900 px-6 py-4 text-white">
          <Link href="/" className="mr-auto text-xl font-bold">Butiken</Link>
          <Link href="/produkter" className="hover:underline">Produkter</Link>
          {session ? (
            <>
              <Link href="/orders" className="hover:underline">Mina ordrar</Link>
              <span className="opacity-70">{session.user?.name}</span>
              <LogoutButton />
            </>
          ) : (
            <>
              <Link href="/login" className="hover:underline">Logga in</Link>
              <Link href="/register" className="hover:underline">Registrera</Link>
            </>
          )}
        </nav>
        {children}
      </body>
    </html>
  );
}
