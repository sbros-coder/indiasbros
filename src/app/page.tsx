
import React from 'react';
import HeaderOne from '@/layouts/headers/HeaderOne';
import HeroHomeOne from '@/components/hero/HeroHomeOne';
import FeatureHomeOne from '@/components/feature/FeatureHomeOne';
// import AboutHomeOne from '@/components/about/AboutHomeOne';
import ProjectHomeOne from '@/components/project/ProjectHomeOne';
import FunfactHomeOne from '@/components/funfact/FunfactHomeOne';
import VideoHomeOne from '@/components/video/VideoHomeOne';
// import TestimonialHomeOne from '@/components/testimonial/TestimonialHomeOne';
import ServiceHomeOne from '@/components/service/ServiceHomeOne';
// import TeamHomeOne from '@/components/team/TeamHomeOne';
import BusinessHomeOne from '@/components/business/BusinessHomeOne';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import BlogHomeOne from '@/components/blog/BlogHomeOne';
import BrandHomeOne from '@/components/brand/BrandHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import Wrapper from '@/layouts/Wrapper';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | SEO | SMM | Digital Marketing | Software Development",
  description:
    "Enhance your business with SBros Tech’s web development services in Nagercoil. Get expert website design and eCommerce solutions to attract more customers.",

  alternates: {
    canonical: "https://sbrostech.com",
  },
};

const homeSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech",
      "url": "https://sbrostech.com/",
      "description":
        "SBros Tech provides software development, website development, digital marketing, graphic design, training and network security solutions.",
      "email": "info@sbrostech.com",
      "telephone": "+91 7811009192",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
          "addressLocality": "Kanyakumari",
          "addressRegion": "Tamil Nadu",
          "postalCode": "629810",
          "addressCountry": "IN",
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "27 Woodlands Industrial Park E1, #03-10",
          "addressLocality": "Singapore",
          "postalCode": "757718",
          "addressCountry": "SG",
        },
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "SBros Tech Services",
        "itemListElement": [
          {
            "@type": "OfferCatalog",
            "name": "Website Development",
          },
          {
            "@type": "OfferCatalog",
            "name": "Software Development",
          },
          {
            "@type": "OfferCatalog",
            "name": "Digital Marketing",
          },
          {
            "@type": "OfferCatalog",
            "name": "Graphic Design",
          },
          {
            "@type": "OfferCatalog",
            "name": "Training Program",
          },
          {
            "@type": "OfferCatalog",
            "name": "Network & Security System",
          },
        ],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://sbrostech.com/#website",
      "url": "https://sbrostech.com/",
      "name": "SBros Tech",
      "publisher": {
        "@id": "https://sbrostech.com/#organization",
      },
      "inLanguage": "en",
    },
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/#webpage",
      "url": "https://sbrostech.com/",
      "name":
        "SBros Tech | Software Development, Digital Marketing & IT Solutions",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website",
      },
      "about": {
        "@id": "https://sbrostech.com/#organization",
      },
      "description":
        "Explore SBros Tech services including software development, website development, digital marketing, graphic design, training and network security.",
      "inLanguage": "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://sbrostech.com/",
        },
      ],
    },
  ],
};

const index = () => {
  return (
    <>
    <script
  id="home-schema"
  type="application/ld+json"
  dangerouslySetInnerHTML={{
    __html: JSON.stringify(homeSchema),
  }}
/>

      <Wrapper>
        <HeaderOne />
        <main>
          <HeroHomeOne />
          <VideoHomeOne />
          <ServiceHomeOne />
          <BusinessHomeOne />
          <FeatureHomeOne />
          {/* <AboutHomeOne /> */}
          <ProjectHomeOne />
          <FunfactHomeOne />
          {/* <TestimonialHomeOne /> */}
          {/* <TeamHomeOne /> */}
          {/* <CtaHomeOne /> */}
          <BlogHomeOne />
          <BrandHomeOne />
        </main>
        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;
