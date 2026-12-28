
import Blog from '@/components/blog/Blog';
import Breadcrumb from '@/components/common/Breadcrumb';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';

export const metadata = {
  title: "SBros Tech Blog | IT, SEO, Web Development & Digital Marketing",
  description: "SBros is a leading software development company offering web development, mobile app development, custom software solutions, and digital transformation services to help businesses grow.",
  alternates: {
    canonical: "https://sbrostech.com/blog",
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://sbrostech.com/#website",
      "url": "https://sbrostech.com/",
      "name": "SBros Tech",
    },
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech Pvt Ltd",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
      "telephone": "+91 7811009192",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
        "addressLocality": "Kanniyakumari District",
        "addressRegion": "Tamil Nadu",
        "postalCode": "629810",
        "addressCountry": "IN",
      },
    },
    {
      "@type": "CollectionPage",
      "@id": "https://sbrostech.com/blog#webpage",
      "url": "https://sbrostech.com/blog",
      "name": "SBros Tech Blog | IT, SEO, Web Development & Digital Marketing",
      "description":
        "Explore technology insights, practical guides and the latest trends in web development, artificial intelligence, cybersecurity, digital marketing, software development and business innovation.",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website",
      },
      "publisher": {
        "@id": "https://sbrostech.com/#organization",
      },
      "mainEntity": {
        "@id": "https://sbrostech.com/blog#article-list",
      },
    },
    {
      "@type": "ItemList",
      "@id": "https://sbrostech.com/blog#article-list",
      "name": "SBros Tech Blog Articles",
      "numberOfItems": 9,
      "itemListOrder": "https://schema.org/ItemListOrderDescending",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "BlogPosting",
            "headline":
              "Modern Web Development Trends Every Business Should Know",
            "url":
              "https://sbrostech.com/blog-details/web-development-trends",
            "datePublished": "2026-10-18",
            "description":
              "Explore modern frameworks, responsive design, performance optimization and technologies shaping business websites.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "BlogPosting",
            "headline": "How AI Is Transforming the Future of Business",
            "url":
              "https://sbrostech.com/blog-details/ai-business-insights",
            "datePublished": "2026-10-15",
            "description":
              "Discover how artificial intelligence and automation can improve productivity, customer experience and business operations.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "BlogPosting",
            "headline": "How IoT Connects Smart Devices and Businesses",
            "url":
              "https://sbrostech.com/blog-details/iot-technology-guide",
            "datePublished": "2026-10-05",
            "description":
              "Learn how connected devices, sensors and real-time data support automation and smarter business decisions.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "BlogPosting",
            "headline":
              "Essential Cybersecurity Practices for Modern Businesses",
            "url":
              "https://sbrostech.com/blog-details/business-cyber-safety",
            "datePublished": "2026-10-10",
            "description":
              "Understand practical ways to protect business data, secure networks and reduce common digital security risks.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "BlogPosting",
            "headline": "Choosing the Right Software for Your Business",
            "url":
              "https://sbrostech.com/blog-details/software-selection-guide",
            "datePublished": "2026-10-08",
            "description":
              "A practical guide to selecting scalable software solutions that support workflows and long-term business goals.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "BlogPosting",
            "headline":
              "Digital Marketing Strategies That Drive Business Growth",
            "url":
              "https://sbrostech.com/blog-details/digital-growth-strategies",
            "datePublished": "2026-10-12",
            "description":
              "Learn how SEO, content marketing, social media and paid campaigns can strengthen online presence.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 7,
          "item": {
            "@type": "BlogPosting",
            "headline":
              "Smart Networking and CCTV Solutions for Better Security",
            "url":
              "https://sbrostech.com/blog-details/smart-network-security",
            "datePublished": "2026-10-12",
            "description":
              "Discover how reliable networks, CCTV cameras and secure monitoring help protect business environments.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 8,
          "item": {
            "@type": "BlogPosting",
            "headline":
              "The Power of Graphic Design in Building a Strong Brand",
            "url":
              "https://sbrostech.com/blog-details/creative-branding-insights",
            "datePublished": "2026-10-12",
            "description":
              "Explore how visual identity, typography, colours and creative content help businesses build brand recognition.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          "position": 9,
          "item": {
            "@type": "BlogPosting",
            "headline": "Understanding Trading Basics and Market Trends",
            "url":
              "https://sbrostech.com/blog-details/trading-market-basics",
            "datePublished": "2026-10-12",
            "description":
              "Learn about market movements, trading plans, research and risk management.",
            "publisher": {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/blog#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What topics are covered in the SBros Tech blog?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The SBros Tech blog covers web development, artificial intelligence, IoT, cybersecurity, software development, digital marketing, networking, CCTV security, graphic design and trading.",
          },
        },
        {
          "@type": "Question",
          "name": "How many articles are available on the SBros Tech blog?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The blog currently lists 9 articles covering different technology and business topics.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I find digital marketing tips on the SBros Tech blog?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The blog includes digital marketing content about SEO, content marketing, social media and paid advertising campaigns.",
          },
        },
        {
          "@type": "Question",
          "name": "Does the SBros Tech blog publish web development articles?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Readers can explore articles about modern web development trends, frameworks, responsive design and website performance.",
          },
        },
        {
          "@type": "Question",
          "name": "Does the blog include artificial intelligence topics?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The blog features content about how artificial intelligence and automation can improve business productivity and customer experience.",
          },
        },
        {
          "@type": "Question",
          "name": "How can I read a particular blog article?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Visit the SBros Tech Blog page, browse the available articles and select the Read Article link for the topic you want to explore.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I filter blog articles by category?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The blog page provides category filters such as Web Development, Artificial Intelligence, Digital Marketing, Cybersecurity, Software Development, IoT Program, Graphic Design, Networking and CCTV Security, and Trading.",
          },
        },
        {
          "@type": "Question",
          "name": "How can I contact SBros Tech for IT solutions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "You can contact SBros Tech through the website contact page or email info@sbrostech.com to discuss your project requirements.",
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
        id="sbros-blog-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(blogSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />
        <main>
          <Breadcrumb title="Blog" subtitle="Blog" />
          <Blog />
        </main>
        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;
