import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Credit Repair Services to Fix Your Credit | Liz Estrada",
  description:
    "Want to fix your credit? Liz Estrada's credit repair service helps you dispute inaccurate credit report items and build stronger credit.",
  path: "/credit-repair",
});

export default function CreditRepairLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
