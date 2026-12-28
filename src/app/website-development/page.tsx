import Breadcrumb from '@/components/common/Breadcrumb';
import WebsiteDevelopment from '@/components/service/Website';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | Website and Portal Design | Ecommerce | Wordpress.",

  description:
    "Explore creative web design, modern website designs and UI UX design with SBros Tech. Discover professional web development services for a better user experience.",

  alternates: {
    canonical: "https://sbrostech.com/website-development",
  },
};

const websiteSchema = {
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
      "@id": "https://sbrostech.com/website-development#webpage",
      url: "https://sbrostech.com/website-development",
      name: "Website Development Services - SBros Tech",
      description:
        "SBros Tech provides professional website development services, including business websites, responsive web design, custom web solutions, e-commerce websites, WordPress development, web portals, UI/UX design, hosting and technical support.",
      isPartOf: {
        "@id": "https://sbrostech.com/#website",
      },
      about: {
        "@id": "https://sbrostech.com/#organization",
      },
      breadcrumb: {
        "@id": "https://sbrostech.com/website-development#breadcrumb",
      },
      mainEntity: {
        "@id": "https://sbrostech.com/website-development#service",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/website-development#breadcrumb",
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
          name: "Website Development",
          item: "https://sbrostech.com/website-development",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://sbrostech.com/website-development#service",
      name: "Website Development Services",
      serviceType: "Website Design and Development",
      url: "https://sbrostech.com/website-development",
      description:
        "SBros Tech creates modern, responsive and reliable websites that help businesses connect with customers and establish a professional online presence.",
      provider: {
        "@id": "https://sbrostech.com/#organization",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Website Development Services",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "Business Website Development",
          },
          {
            "@type": "OfferCatalog",
            name: "Responsive Web Design",
          },
          {
            "@type": "OfferCatalog",
            name: "Custom Web Solutions",
          },
          {
            "@type": "OfferCatalog",
            name: "Website Performance & SEO",
          },
          {
            "@type": "OfferCatalog",
            name: "Corporate Website Design",
          },
          {
            "@type": "OfferCatalog",
            name: "E-Commerce Website Design",
          },
          {
            "@type": "OfferCatalog",
            name: "WordPress Website Design",
          },
          {
            "@type": "OfferCatalog",
            name: "Web Development",
          },
          {
            "@type": "OfferCatalog",
            name: "Maintaining & Revamping Existing Websites",
          },
          {
            "@type": "OfferCatalog",
            name: "Web Portals",
          },
          {
            "@type": "OfferCatalog",
            name: "UI/UX Design",
          },
          {
            "@type": "OfferCatalog",
            name: "Hosting & Technical Support",
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/website-development#faq",
      url: "https://sbrostech.com/website-development",
      mainEntity: [
        {
          "@type": "Question",
          name: "What website development services does SBros Tech provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides business website development, responsive web design, custom web solutions, website performance and SEO, corporate website design, e-commerce website design, WordPress website design, web development, website maintenance and revamping, web portals, UI/UX design, hosting and technical support.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech develop professional business websites?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech develops professional business websites that showcase your brand, communicate your services and help build customer trust.",
          },
        },
        {
          "@type": "Question",
          name: "Are the websites developed by SBros Tech mobile-friendly?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides responsive web design to deliver a smooth website experience across desktops, tablets and smartphones.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide e-commerce website development?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides e-commerce website design to help businesses showcase products and sell to customers online through easy-to-use online stores.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech develop WordPress websites?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides WordPress website design with flexible website layouts that businesses can manage according to their content needs.",
          },
        },
        {
          "@type": "Question",
          name: "Can SBros Tech redesign or maintain an existing website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides website maintenance and revamping services to help keep existing websites updated and improve their design and performance.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide website SEO and performance optimisation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides website performance and SEO services focused on fast-loading, well-structured websites, usability and search visibility.",
          },
        },
        {
          "@type": "Question",
          name: "What is the website development process at SBros Tech?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The website development process includes four steps: Discover to understand business goals and requirements, Design to create the website layout, Develop to build the website, and Launch after testing it across devices.",
          },
        },
        {
          "@type": "Question",
          name: "How can I start a website development project with SBros Tech?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "You can contact SBros Tech through the website and share your business goals, website requirements and project ideas. The team can discuss your requirements and the next steps.",
          },
        },
      ],
    },
  ],
};

const index = () => {
  return (
    <>
      <script
        id="website-development-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Website Development"
            subtitle="Website Development"
          />

          <WebsiteDevelopment />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;