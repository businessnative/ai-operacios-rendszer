import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kérdőív",
  description:
    "Rövid kérdőív az időpontfoglalás után — hogy felkészülhessünk a beszélgetésre.",
  alternates: { canonical: "/kerdoiv" },
};

export default function KerdoivLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
