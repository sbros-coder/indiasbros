
import Breadcrumb from "@/components/common/Breadcrumb";
import Career from "@/components/service/Career";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "SBros | Digital Marketing Services | SEO | SMM| Job Opening",
  description:
    "Explore IT job opportunities at SBros Tech in Nagercoil. Join our team in software development, web development, digital marketing and graphic design .",
  alternates: {
    canonical: "https://sbrostech.com/career",
  },
};

const careerSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/career#webpage",
      "url": "https://sbrostech.com/career",
      "name": "Careers at SBros Tech Pvt Ltd",
      "description":
        "Explore full-time career opportunities at SBros Tech in Digital Marketing, Business Development, Retail Operations and Networking & IT Support.",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website",
      },
      "about": {
        "@id": "https://sbrostech.com/#organization",
      },
      "mainEntity": {
        "@id": "https://sbrostech.com/career#job-openings",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://sbrostech.com/career#job-openings",
      "name": "Current Job Openings at SBros Tech",
      "numberOfItems": 4,
      "itemListOrder":
        "https://schema.org/ItemListOrderAscending",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Thing",
            "name": "Marketing Manager",
            "description":
              "Full-time Digital Marketing role involving marketing strategies, campaign management and brand visibility.",
          },
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Thing",
            "name": "Business Development Executive",
            "description":
              "Full-time Business Development role involving business opportunities, sales and client relationships.",
          },
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Thing",
            "name": "Shop Keeper",
            "description":
              "Full-time Retail Operations role involving customer service, sales and stock management.",
          },
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Thing",
            "name": "Networking Engineer",
            "description":
              "Full-time Networking and IT Support role involving network installation, configuration and troubleshooting.",
          },
        },
      ],
    },
  ],
};

const CareerPage = () => {
  return (
    <>
      <script
        id="career-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(careerSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Career"
            subtitle="Join Our Team"
          />

          <Career />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default CareerPage;
