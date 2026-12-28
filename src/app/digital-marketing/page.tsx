import Breadcrumb from '@/components/common/Breadcrumb';
import Digital from '@/components/service/Digital';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "SBros | Digital Marketing | SEO | SEM | SMO | SMM",

  description:
    "Grow your business with SBros Tech’s digital marketing services, including SEO, Google Ads, social media and email marketing in Nagercoil.",

  alternates: {
    canonical: "https://sbrostech.com/digital-marketing",
  },
};

const digitalMarketingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/digital-marketing#webpage",
      url: "https://sbrostech.com/digital-marketing",
      name: "Digital Marketing Services - SBros Tech",
      description:
        "SBros Tech provides digital marketing solutions including SEO, social media marketing, Google Ads and PPC, content marketing, online branding, analytics, local SEO, email marketing and online reputation management.",
      isPartOf: {
        "@id": "https://sbrostech.com/#website",
      },
      about: {
        "@id": "https://sbrostech.com/#organization",
      },
      breadcrumb: {
        "@id": "https://sbrostech.com/digital-marketing#breadcrumb",
      },
      mainEntity: {
        "@id": "https://sbrostech.com/digital-marketing#service",
      },
      inLanguage: "en",
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/digital-marketing#breadcrumb",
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
          name: "Digital Marketing",
          item: "https://sbrostech.com/digital-marketing",
        },
      ],
    },
    {
      "@type": "Service",
      "@id": "https://sbrostech.com/digital-marketing#service",
      name: "Digital Marketing Services",
      serviceType: "Digital Marketing",
      url: "https://sbrostech.com/digital-marketing",
      description:
        "SBros Tech provides digital marketing solutions to help businesses strengthen their online presence, reach target audiences, improve brand visibility and measure campaign performance.",
      provider: {
        "@id": "https://sbrostech.com/#organization",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Digital Marketing Services",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: {
              "@type": "Service",
              name: "Search Engine Optimization (SEO)",
              description:
                "On-page SEO, off-page SEO and website optimization to improve search engine visibility and organic traffic.",
            },
          },
          {
            "@type": "ListItem",
            position: 2,
            item: {
              "@type": "Service",
              name: "Local SEO",
              description:
                "Local search optimization to help businesses become discoverable by nearby customers on Google Search and Google Maps.",
            },
          },
          {
            "@type": "ListItem",
            position: 3,
            item: {
              "@type": "Service",
              name: "Social Media Marketing",
              description:
                "Social media campaigns to build brand presence and connect with customers.",
            },
          },
          {
            "@type": "ListItem",
            position: 4,
            item: {
              "@type": "Service",
              name: "Google Ads and PPC",
              description:
                "Targeted paid advertising campaigns to reach potential customers.",
            },
          },
          {
            "@type": "ListItem",
            position: 5,
            item: {
              "@type": "Service",
              name: "Content Marketing",
              description:
                "Creating meaningful content to attract audiences and build brand trust.",
            },
          },
          {
            "@type": "ListItem",
            position: 6,
            item: {
              "@type": "Service",
              name: "Online Branding",
              description:
                "Developing a consistent digital identity to help businesses stand out.",
            },
          },
          {
            "@type": "ListItem",
            position: 7,
            item: {
              "@type": "Service",
              name: "Analytics and Reporting",
              description:
                "Tracking campaign performance and using insights to improve marketing strategies.",
            },
          },
          {
            "@type": "ListItem",
            position: 8,
            item: {
              "@type": "Service",
              name: "Online Reputation Management",
              description:
                "Monitoring reviews and customer feedback to build a positive online brand image.",
            },
          },
          {
            "@type": "ListItem",
            position: 9,
            item: {
              "@type": "Service",
              name: "Email Marketing",
              description:
                "Personalized email campaigns to nurture leads and encourage customer engagement.",
            },
          },
          {
            "@type": "ListItem",
            position: 10,
            item: {
              "@type": "Service",
              name: "Video Ads (YouTube)",
              description:
                "Video advertising campaigns to capture attention and build brand awareness.",
            },
          },
          {
            "@type": "ListItem",
            position: 11,
            item: {
              "@type": "Service",
              name: "Affiliate Marketing",
              description:
                "Partner marketing programs designed to expand business reach.",
            },
          },
          {
            "@type": "ListItem",
            position: 12,
            item: {
              "@type": "Service",
              name: "Social Media Page Maintenance",
              description:
                "Regular social media posts and updates to maintain an active and consistent online presence.",
            },
          },
        ],
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/digital-marketing#faq",
      url: "https://sbrostech.com/digital-marketing",
      mainEntity: [
        {
          "@type": "Question",
          name: "What digital marketing services does SBros Tech provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides SEO, social media marketing, Google Ads and PPC, content marketing, online branding, analytics and reporting, local SEO, online reputation management, video advertising, email marketing and affiliate marketing.",
          },
        },
        {
          "@type": "Question",
          name: "What is Search Engine Optimization (SEO)?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SEO is the process of optimizing website content, structure and backlinks to improve search engine visibility and attract organic traffic. SBros Tech offers on-page and off-page SEO services.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide Local SEO services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides Local SEO services to help businesses become more visible to nearby customers through Google Search and Google Maps.",
          },
        },
        {
          "@type": "Question",
          name: "What is Social Media Marketing?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Social Media Marketing uses social media platforms and campaigns to build brand presence, engage audiences and connect businesses with customers.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech offer Google Ads and PPC advertising?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides Google Ads and PPC campaign services to help businesses reach potential customers through targeted paid advertisements.",
          },
        },
        {
          "@type": "Question",
          name: "How does content marketing help a business?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Content marketing helps businesses attract their target audience, share useful information and build trust through meaningful and engaging content.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide email marketing services?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides personalized email marketing campaigns to nurture leads and encourage ongoing customer engagement.",
          },
        },
        {
          "@type": "Question",
          name: "What is Online Reputation Management?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Online Reputation Management involves monitoring online reviews and customer feedback to help businesses maintain a positive and trustworthy brand image.",
          },
        },
        {
          "@type": "Question",
          name: "How does SBros Tech measure digital marketing campaign performance?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides analytics and reporting to track campaign performance, understand results and identify insights that can help improve marketing strategies.",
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
        id="digital-marketing-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(digitalMarketingSchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Digital Marketing"
            subtitle="Digital Marketing"
          />

          <Digital />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;