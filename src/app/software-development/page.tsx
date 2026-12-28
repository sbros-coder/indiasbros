import Breadcrumb from "@/components/common/Breadcrumb";
import SoftwareDevelopment from "@/components/service/Software";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | Software Development | Python | Java | Dot Net | iOS",

  description:
    "Grow your business with SBros Tech’s IT solutions in Nagercoil. Get expert software, ERP, CRM, web development and erp software services.",

  alternates: {
    canonical: "https://sbrostech.com/software-development",
  },
};

const softwareSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      name: "SBros Tech",
      url: "https://sbrostech.com/",
      email: "info@sbrostech.com",
      telephone: "+91 7811009192",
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
      "@id": "https://sbrostech.com/software-development#webpage",
      url: "https://sbrostech.com/software-development",
      name: "Software Development Services - SBros Tech",
      description:
        "SBros Tech develops custom software solutions including ERP, HRM and payroll systems, CRM and workflow automation, web applications, AI and business automation, mobile apps, cloud integration and software maintenance.",
      isPartOf: {
        "@id": "https://sbrostech.com/#website",
      },
      about: {
        "@id": "https://sbrostech.com/#organization",
      },
      breadcrumb: {
        "@id": "https://sbrostech.com/software-development#breadcrumb",
      },
      mainEntity: {
        "@id": "https://sbrostech.com/software-development#service",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/software-development#breadcrumb",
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
          name: "Software Development",
          item: "https://sbrostech.com/software-development",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://sbrostech.com/software-development#service",
      name: "Software Development Services",
      serviceType: "Custom Software Development",
      url: "https://sbrostech.com/software-development",
      description:
        "SBros Tech develops software solutions that help businesses simplify operations, improve productivity and manage business workflows through custom-built technology.",
      provider: {
        "@id": "https://sbrostech.com/#organization",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Software Development Services",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Custom ERP Development",
            description:
              "Complete ERP solutions for large business projects and long-term clients.",
          },
          {
            "@type": "OfferCatalog",
            name: "HRM & Payroll Solutions",
            description:
              "Employee, attendance, leave and payroll systems in one place.",
          },
          {
            "@type": "OfferCatalog",
            name: "CRM & Workflow Automation",
            description:
              "Lead management, sales and operational automation for business teams.",
          },
          {
            "@type": "OfferCatalog",
            name: "Custom Web Application Development",
            description:
              "Business portals and tailored web applications built around business needs.",
          },
          {
            "@type": "OfferCatalog",
            name: "AI & Business Automation",
            description:
              "AI integration and automation of repetitive business tasks.",
          },
          {
            "@type": "OfferCatalog",
            name: "Mobile App Development",
            description:
              "Mobile applications that help keep businesses and customers connected.",
          },
          {
            "@type": "OfferCatalog",
            name: "Cloud, API & System Integration",
            description:
              "ERP and CRM integration and connected business systems.",
          },
          {
            "@type": "OfferCatalog",
            name: "Software Maintenance & Support",
            description:
              "Software maintenance, bug fixes and ongoing support.",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/software-development#faq",
      url: "https://sbrostech.com/software-development",
      mainEntity: [
        {
          "@type": "Question",
          name: "What software development services does SBros Tech provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides custom ERP development, HRM and payroll solutions, CRM and workflow automation, web application development, AI and business automation, mobile app development, cloud and system integration, and software maintenance and support.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech develop custom ERP software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech develops custom ERP solutions designed around business requirements, including solutions for large business projects and long-term clients.",
          },
        },
        {
          "@type": "Question",
          name: "Can SBros Tech develop HRM and payroll software?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides HRM and payroll solutions to manage employee information, attendance, leave and payroll processes in one system.",
          },
        },
        {
          "@type": "Question",
          name: "What is CRM and workflow automation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "CRM and workflow automation help businesses organise lead management, sales activities and operational tasks to support more efficient team workflows.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech develop custom web applications?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech develops business portals and custom web applications designed around specific business requirements.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide AI and business automation solutions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides AI integration and automation solutions for repetitive business tasks.",
          },
        },
        {
          "@type": "Question",
          name: "Can SBros Tech develop mobile applications?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides mobile app development services to help businesses stay connected with their customers and operations.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide software maintenance and support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides software maintenance and support, including fixes for issues in existing software.",
          },
        },
        {
          "@type": "Question",
          name: "How can I start a software development project with SBros Tech?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can contact SBros Tech and share your business challenges, requirements and project objectives. The team follows a process of understanding requirements, planning and design, building and testing, and launch and support.",
          },
        },
      ],
    },
  ],
};

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <script
        id="software-development-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(softwareSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Software Development"
            subtitle="Software Development"
          />

          <SoftwareDevelopment />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
}