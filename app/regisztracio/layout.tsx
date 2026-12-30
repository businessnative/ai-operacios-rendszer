import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regisztráció",
  description: "Hozd létre az Orma Studio fiókodat.",
  alternates: { canonical: "/regisztracio" },
};

export default function RegisztracioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
