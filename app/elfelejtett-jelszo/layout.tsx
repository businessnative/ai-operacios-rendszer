import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Elfelejtett jelszó",
  description: "Állítsd vissza az Orma Studio jelszavadat.",
  alternates: { canonical: "/elfelejtett-jelszo" },
};

export default function ElfelejtettJelszoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
