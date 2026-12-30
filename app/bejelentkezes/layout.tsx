import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bejelentkezés",
  description: "Jelentkezz be Orma Studio fiókodba.",
  alternates: { canonical: "/bejelentkezes" },
};

export default function BejelentkezesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
