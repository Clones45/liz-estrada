import { SITE_URL, SITE_NAME } from "@/lib/seo";

/*
 * Site-wide structured data (Person + FinancialService + WebSite), rendered
 * server-side from app/layout.tsx.
 *
 * Compliance notes:
 * - Liz's title is "Mortgage Loan Officer", not "mortgage broker".
 * - Mortgage service area is Visalia / the Central Valley. "Nationwide" is used
 *   only for credit repair and business funding until mortgage licensing in
 *   other states is confirmed.
 */

const NMLS_ID = "1514454";
const COMPANY_NMLS_ID = "1156766";

// TODO(owner): Google Business Profile URL. Doesn't exist yet. When it does,
// paste it here (e.g. "https://maps.app.goo.gl/...") and it will be added to
// sameAs and hasMap automatically. Leave empty until then.
const GOOGLE_BUSINESS_PROFILE_URL = "";

// TODO(owner): Liz's legal / NMLS name, only if it differs from "Liz Estrada"
// (e.g. "Elizabeth Estrada"). Not confirmed, so it is intentionally empty.
const PERSON_ALTERNATE_NAMES: string[] = [];

const NMLS_PROFILE_URL = `https://www.nmlsconsumeraccess.org/EntityDetails.aspx/INDIVIDUAL/${NMLS_ID}`;
const FACEBOOK_URL = "https://www.facebook.com/loanswithlize";
const INSTAGRAM_URL = "https://www.instagram.com/lizzylending";

const PERSON_ID = `${SITE_URL}/#liz-estrada`;
const BUSINESS_ID = `${SITE_URL}/#business`;
const WEBSITE_ID = `${SITE_URL}/#website`;

const ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "525 N Hall St",
  addressLocality: "Visalia",
  addressRegion: "CA",
  postalCode: "93292",
  addressCountry: "US",
};

const VISALIA = {
  "@type": "City",
  name: "Visalia",
  containedInPlace: { "@type": "State", name: "California" },
};
const CENTRAL_VALLEY = { "@type": "Place", name: "Central Valley, California" };
const UNITED_STATES = { "@type": "Country", name: "United States" };

const nonEmpty = (values: string[]) => values.filter(Boolean);

export const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: { "@id": BUSINESS_ID },
    },
    {
      "@type": "Person",
      "@id": PERSON_ID,
      name: "Liz Estrada",
      ...(PERSON_ALTERNATE_NAMES.length ? { alternateName: PERSON_ALTERNATE_NAMES } : {}),
      jobTitle: "Mortgage Loan Officer",
      description:
        "Liz Estrada is a licensed mortgage loan officer (NMLS #1514454) with First Capital Group in Visalia, California, who also offers credit repair and business funding services.",
      url: SITE_URL,
      image: `${SITE_URL}/liz-estrada-portrait.png`,
      telephone: "+1-559-737-0273",
      email: "liz@lizestrada.com",
      address: ADDRESS,
      identifier: {
        "@type": "PropertyValue",
        propertyID: "NMLS",
        value: NMLS_ID,
      },
      hasCredential: [
        {
          "@type": "EducationalOccupationalCredential",
          credentialCategory: "license",
          name: "NMLS License",
          identifier: NMLS_ID,
        },
      ],
      worksFor: [
        {
          "@type": "Organization",
          name: "First Capital Group",
          identifier: {
            "@type": "PropertyValue",
            propertyID: "NMLS",
            value: COMPANY_NMLS_ID,
          },
        },
        { "@id": BUSINESS_ID },
      ],
      knowsAbout: ["Mortgage loans", "FHA loans", "VA loans", "Credit repair", "Business funding"],
      sameAs: [FACEBOOK_URL, INSTAGRAM_URL, NMLS_PROFILE_URL],
    },
    {
      "@type": "FinancialService",
      "@id": BUSINESS_ID,
      name: SITE_NAME,
      alternateName: "Liz Estrada",
      description:
        "Mortgage loans for Visalia and the Central Valley, plus credit repair and business funding nationwide.",
      url: SITE_URL,
      logo: `${SITE_URL}/logo-6.png`,
      image: `${SITE_URL}/liz-estrada-portrait.png`,
      telephone: "+1-559-737-0273",
      email: "liz@lizestrada.com",
      address: ADDRESS,
      founder: { "@id": PERSON_ID },
      employee: { "@id": PERSON_ID },
      areaServed: [VISALIA, CENTRAL_VALLEY, UNITED_STATES],
      ...(GOOGLE_BUSINESS_PROFILE_URL ? { hasMap: GOOGLE_BUSINESS_PROFILE_URL } : {}),
      sameAs: nonEmpty([FACEBOOK_URL, INSTAGRAM_URL, GOOGLE_BUSINESS_PROFILE_URL]),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Financial Services",
        itemListElement: [
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Mortgage Loans",
              description:
                "FHA, VA, USDA, conventional and jumbo home loans and refinancing for Visalia and the Central Valley, through First Capital Group (NMLS #1156766).",
              url: `${SITE_URL}/mortgage`,
              areaServed: [VISALIA, CENTRAL_VALLEY],
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Credit Repair",
              description:
                "Credit report review and disputes of inaccurate or unverifiable items, available nationwide.",
              url: `${SITE_URL}/credit-repair`,
              areaServed: UNITED_STATES,
            },
          },
          {
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: "Business Funding",
              description:
                "Business loans, business lines of credit, SBA loans and startup funding options, available nationwide.",
              url: `${SITE_URL}/business-funding`,
              areaServed: UNITED_STATES,
            },
          },
        ],
      },
    },
  ],
};
