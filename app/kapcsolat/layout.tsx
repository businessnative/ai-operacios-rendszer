import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Konzultáció",
  description:
    "Töltsd ki a rövid kérdőívet, utána foglalhatsz időpontot a konzultációra.",
  alternates: { canonical: "/kapcsolat" },
};

export default function KapcsolatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
