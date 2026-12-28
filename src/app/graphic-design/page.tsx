import Breadcrumb from "@/components/common/Breadcrumb";
import Graphic from "@/components/service/Graphic";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "SBros | Graphic Design | Illustration | Pamphlet Design",
  description:
    "SBros Tech’s professional graphic design services in kaniyakumari. Get creative graphic designs,logo design, and branding solutions to make your business stand out.",
  alternates: {
    canonical: "https://sbrostech.com/graphic-design",
  },
};

const graphicDesignSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      name: "SBros Tech",
      url: "https://sbrostech.com/",
    },
    {
      "@type": "WebSite",
      "@id": "https://sbrostech.com/#website",
      url: "https://sbrostech.com/",
      name: "SBros Tech",
      publisher: {
        "@id": "https://sbrostech.com/#organization",
      },
      inLanguage: "en",
    },
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/graphic-design#webpage",
      url: "https://sbrostech.com/graphic-design",
      name: "Graphic Design Services - SBros Tech",
      description:
        "SBros Tech provides professional graphic design services including logo design, brand identity, social media creatives, brochures, flyers, posters, banners, digital ad creatives, business stationery and packaging design.",
      isPartOf: {
        "@id": "https://sbrostech.com/#website",
      },
      about: {
        "@id": "https://sbrostech.com/#organization",
      },
      breadcrumb: {
        "@id": "https://sbrostech.com/graphic-design#breadcrumb",
      },
      mainEntity: {
        "@id": "https://sbrostech.com/graphic-design#service",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/graphic-design#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://sbrostech.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Graphic Design",
          item: "https://sbrostech.com/graphic-design",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://sbrostech.com/graphic-design#service",
      name: "Graphic Design Services",
      serviceType: "Graphic Design and Brand Identity Design",
      url: "https://sbrostech.com/graphic-design",
      description:
        "SBros Tech provides creative graphic design solutions that help businesses communicate their brand identity, build recognition and create consistent visual experiences across digital and print platforms.",
      provider: {
        "@id": "https://sbrostech.com/#organization",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Graphic Design Services",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "Service",
              name: "Logo Design",
              description:
                "Create a distinctive logo that reflects your business identity and makes your brand memorable.",
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "Service",
              name: "Brand Identity",
              description:
                "Build a consistent brand with carefully selected colours, typography and visual elements.",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "Service",
              name: "Social Media Design",
              description:
                "Professional social media posts, campaign creatives and promotional graphics to engage your audience.",
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@type": "Service",
              name: "Brochure and Flyer Design",
              description:
                "Polished marketing materials that present business products and services clearly.",
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@type": "Service",
              name: "Poster and Banner Design",
              description:
                "Creative print and digital posters and banners for business promotions, events and offers.",
            },
          },
          {
            "@type": "ListItem",
            position: 6,
            item: {
              "@type": "Service",
              name: "Digital Ad Creatives",
              description:
                "Attention-grabbing advertising graphics for websites and digital campaigns.",
            },
          },
          {
            "@type": "ListItem",
            position: 7,
            item: {
              "@type": "Service",
              name: "Business Cards and Stationery Design",
              description:
                "Professional letterheads, business cards, envelopes and ID cards.",
            },
          },
          {
            "@type": "ListItem",
            position: 8,
            item: {
              "@type": "Service",
              name: "Packaging and Label Design",
              description:
                "Product packaging and label designs that attract attention and communicate quality.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/graphic-design#faq",
      url: "https://sbrostech.com/graphic-design",
      mainEntity: [
        {
          "@type": "Question",
          name: "What graphic design services does SBros Tech provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides logo design, brand identity design, social media design, brochure and flyer design, poster and banner design, digital ad creatives, business cards and stationery design, and packaging and label design.",
          },
        },
        {
          "@type": "Question",
          name: "Why is professional graphic design important for a business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Professional graphic design helps businesses communicate their brand story, build brand recognition, create a consistent visual identity and establish customer trust.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide custom logo design?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech creates distinctive logo designs that reflect a business identity and help make the brand memorable.",
          },
        },
        {
          "@type": "Question",
          name: "Can SBros Tech create a complete brand identity?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech helps build a consistent brand identity using colours, typography and visual elements that represent your business.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech design social media posts and digital advertisements?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech creates professional social media posts, campaign creatives, promotional graphics and digital advertising creatives for online platforms.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide brochure, flyer, poster and banner design?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech designs brochures, flyers, posters and banners to help businesses present their products, services, events and promotional offers.",
          },
        },
        {
          "@type": "Question",
          name: "What file formats are delivered with graphic design projects?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Depending on the project, SBros Tech provides editable source files, high-resolution print-ready artwork and optimised web and social media formats.",
          },
        },
        {
          "@type": "Question",
          name: "What is the graphic design process at SBros Tech?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The creative workflow includes four steps: Understand the business, target audience and design goals; Create concepts that communicate the brand message; Refine designs using client feedback; and Deliver the approved artwork for digital or print use.",
          },
        },
        {
          "@type": "Question",
          name: "Can SBros Tech design product packaging and business stationery?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides packaging and label design, as well as business cards, letterheads, envelopes and ID card designs.",
          },
        },
      ],
    },
  ],
};

export default function GraphicDesignPage() {
  return (
    <>
      <script
        id="graphic-design-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(graphicDesignSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Graphic Design"
            subtitle="Graphic Design"
          />

          <Graphic />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
}