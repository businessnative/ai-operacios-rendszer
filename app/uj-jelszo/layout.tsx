import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Új jelszó",
  description: "Adj meg egy új jelszót az Orma Studio fiókodhoz.",
  alternates: { canonical: "/uj-jelszo" },
  robots: { index: false, follow: false },
};

export default function UjJelszoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
