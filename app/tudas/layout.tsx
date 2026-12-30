import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tudástár",
  description:
    "AI ügynökök, modellek és automatizáció — érthetően. Oktatócikkek expert.flow.hu-tól.",
  alternates: { canonical: "/tudas" },
};

export default function TudasLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
