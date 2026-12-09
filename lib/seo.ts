import type { Metadata } from "next";

// Canonical origin: https + www + no trailing slash (see next.config.ts).
export const SITE_URL = "https://www.lizestrada.com";
export const SITE_NAME = "Liz Estrada Financial";

const OG_IMAGE = {
  url: "/logo-6.png",
  width: 800,
  height: 600,
  alt: "Liz Estrada Financial",
};

type PageMetaInput = {
  /** The full <title>, used as-is (ignores the root " | Liz Estrada Financial" template). */
  title: string;
  description: string;
  /** Route path, e.g. "/about". Used for the self-referencing canonical and og:url. */
  path: string;
};

/**
 * Per-page metadata: unique title + description, self-referencing canonical,
 * and matching Open Graph tags. A page-level `openGraph` object replaces the
 * root one entirely, so the shared fields are repeated here.
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_US",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [OG_IMAGE],
    },
  };
}

/** Serialize JSON-LD safely for a <script> tag (escapes "<", per the Next.js JSON-LD guide). */
export function toJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
