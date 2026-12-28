
import Breadcrumb from "@/components/common/Breadcrumb";
import ErpSolutions from "@/components/service/ERP-solution";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | ERP Solutions | ERP Software | Business Management",

  description:
    "Streamline your business operations with SBros Tech ERP solutions in Nagercoil. Get reliable ERP software to manage business processes, resources and improve operational efficiency.",

  alternates: {
    canonical: "https://sbrostech.com/erp-solutions",
  },
};

// ======================================
// ERP SOLUTIONS JSON-LD SCHEMA
// ======================================

const erpSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
      "telephone": "+91 7811009192"
    },
    {
      "@type": "WebSite",
      "@id": "https://sbrostech.com/#website",
      "url": "https://sbrostech.com/",
      "name": "SBros Tech",
      "publisher": {
        "@id": "https://sbrostech.com/#organization"
      },
      "inLanguage": "en"
    },
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/erp-solutions#webpage",
      "url": "https://sbrostech.com/erp-solutions",
      "name": "ERP Software Solutions - SBros Tech",
      "description": "SBros Tech provides ERP software solutions to help businesses manage HR, CRM, finance, procurement, sales and recruitment through an integrated business management platform.",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website"
      },
      "about": {
        "@id": "https://sbrostech.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://sbrostech.com/erp-solutions#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://sbrostech.com/erp-solutions#service"
      },
      "inLanguage": "en"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/erp-solutions#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://sbrostech.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "ERP Solutions",
          "item": "https://sbrostech.com/erp-solutions"
        }
      ]
    },
    {
      "@type": "Service",
      "@id": "https://sbrostech.com/erp-solutions#service",
      "name": "ERP Software Solutions",
      "serviceType": "Enterprise Resource Planning Software",
      "url": "https://sbrostech.com/erp-solutions",
      "description": "ERP software solutions to help businesses manage daily operations, organise business information, improve department coordination and reduce manual work through an integrated business management system.",
      "provider": {
        "@id": "https://sbrostech.com/#organization"
      },
      "areaServed": [
        {
          "@type": "Country",
          "name": "India"
        },
        {
          "@type": "Country",
          "name": "Singapore"
        }
      ],
      "audience": {
        "@type": "BusinessAudience",
        "audienceType": "Small businesses and growing companies"
      },
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "ERP Software Modules",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "Human Resource Management"
          },
          {
            "@type": "OfferCatalog",
            "name": "Customer Relationship Management"
          },
          {
            "@type": "OfferCatalog",
            "name": "Finance and Accounting"
          },
          {
            "@type": "OfferCatalog",
            "name": "Procurement Management"
          },
          {
            "@type": "OfferCatalog",
            "name": "Sales Management"
          },
          {
            "@type": "OfferCatalog",
            "name": "Recruitment Management"
          }
        ]
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/erp-solutions#faq",
      "url": "https://sbrostech.com/erp-solutions",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can I find the right ERP solution for my business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Discuss your business requirements with our team and understand which ERP features may suit your operations."
          }
        },
        {
          "@type": "Question",
          "name": "What is ERP Software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ERP Software, also known as Enterprise Resource Planning Software, is a business management system that connects different business functions, such as HR, sales, procurement, finance and recruitment, through an integrated platform."
          }
        },
        {
          "@type": "Question",
          "name": "Is ERP software suitable for small businesses?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. ERP Software for Small Businesses can help organise daily activities, maintain business records and manage operations more efficiently."
          }
        },
        {
          "@type": "Question",
          "name": "What features should I look for in an ERP system?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Discuss the modules and functions that match your business requirements with our team."
          }
        },
        {
          "@type": "Question",
          "name": "Can ERP software manage sales and procurement?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. ERP software can help manage sales activities, quotations, sales orders, suppliers, purchase orders and procurement workflows."
          }
        },
        {
          "@type": "Question",
          "name": "How does ERP software improve business operations?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ERP software connects important business activities, reduces separate record-keeping and helps teams access organised business information."
          }
        },
        {
          "@type": "Question",
          "name": "How can I get started with ERP solutions from SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Share your business requirements with SBros Tech to learn about suitable ERP solutions and the next steps."
          }
        },
        {
          "@type": "Question",
          "name": "Can ERP software help manage multiple departments?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. ERP systems can bring information from different departments together, helping businesses coordinate their activities through an integrated platform."
          }
        },
        {
          "@type": "Question",
          "name": "Can ERP software support a growing business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "ERP software can help growing businesses organise their operations and manage increasing business information through a structured system."
          }
        }
      ]
    }
  ]
};

// ======================================
// ERP SOLUTIONS PAGE
// ======================================

export default function ErpSolutionsPage() {
  return (
    <>
      {/* ERP SOLUTIONS JSON-LD */}
      <script
        id="erp-solutions-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(erpSchema).replace(/</g, '\\u003c'),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="ERP Solutions"
            subtitle="ERP Solutions"
          />

          <ErpSolutions />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
}
