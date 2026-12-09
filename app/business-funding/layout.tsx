import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Business Loans & Business Line of Credit | Liz Estrada",
  description:
    "Compare business loans, a business line of credit, SBA loans and startup funding with Liz Estrada, and find the funding that fits your business.",
  path: "/business-funding",
});

export default function BusinessFundingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
