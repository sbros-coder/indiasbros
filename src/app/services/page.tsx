
import React from 'react';
import Wrapper from '@/layouts/Wrapper';
import Service from '@/components/service/Service';
import FooterOne from '@/layouts/footers/FooterOne';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Breadcrumb from '@/components/common/Breadcrumb';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "SBros | Digital Marketing | Graphics design | Our Services",

  description:
    "Discover SBros Tech's web development, software development, digital marketing, graphic design, ERP, IT training and network security services in Nagercoil.",

  alternates: {
    canonical: "https://sbrostech.com/services",
  },
};

// ======================================
// SERVICES PAGE JSON-LD SCHEMA
// ======================================

const servicesSchema = {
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
      }
    },
    {
      "@type": "CollectionPage",
      "@id": "https://sbrostech.com/services#webpage",
      "url": "https://sbrostech.com/services",
      "name": "Our Services - SBros Tech",
      "description": "Explore SBros Tech IT and digital services including ERP software, software development, website development, digital marketing, graphic design and network security solutions.",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website"
      },
      "about": {
        "@id": "https://sbrostech.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://sbrostech.com/services#breadcrumb"
      },
      "mainEntity": {
        "@id": "https://sbrostech.com/services#service-list"
      },
      "inLanguage": "en"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/services#breadcrumb",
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
          "name": "Services",
          "item": "https://sbrostech.com/services"
        }
      ]
    },
    {
      "@type": "ItemList",
      "@id": "https://sbrostech.com/services#service-list",
      "name": "SBros Tech Services",
      "itemListOrder": "https://schema.org/ItemListOrderAscending",
      "numberOfItems": 6,
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "item": {
            "@type": "Service",
            "name": "ERP Software Solutions",
            "serviceType": "ERP Software Solutions",
            "description": "Business process management, inventory and stock management, sales and purchase management, employee and HR management, financial management and business analytics.",
            "provider": {
              "@id": "https://sbrostech.com/#organization"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Nagercoil and Kanyakumari"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 2,
          "item": {
            "@type": "Service",
            "name": "Software Development",
            "serviceType": "Custom Software Development",
            "description": "Custom software development, HRM and payroll solutions, CRM, workflow automation, web applications, AI and business automation, mobile applications and cloud integration.",
            "provider": {
              "@id": "https://sbrostech.com/#organization"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Nagercoil and Kanyakumari"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 3,
          "item": {
            "@type": "Service",
            "name": "Digital Marketing",
            "serviceType": "Digital Marketing Services",
            "description": "Search engine optimization, local SEO, social media marketing, Google Ads, PPC, content marketing, email marketing and online branding.",
            "provider": {
              "@id": "https://sbrostech.com/#organization"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Nagercoil and Kanyakumari"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 4,
          "item": {
            "@type": "Service",
            "name": "Website Development",
            "serviceType": "Website Development Services",
            "description": "Business website development, corporate website design, e-commerce websites, WordPress development, responsive web design, UI/UX design and website maintenance.",
            "provider": {
              "@id": "https://sbrostech.com/#organization"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Nagercoil and Kanyakumari"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 5,
          "item": {
            "@type": "Service",
            "name": "Network & Security System",
            "serviceType": "Network and Security Solutions",
            "description": "Network installation and setup, CCTV camera installation, security system solutions, network configuration and maintenance support.",
            "provider": {
              "@id": "https://sbrostech.com/#organization"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Nagercoil and Kanyakumari"
            }
          }
        },
        {
          "@type": "ListItem",
          "position": 6,
          "item": {
            "@type": "Service",
            "name": "Graphic Design",
            "serviceType": "Graphic Design Services",
            "description": "Logo design, brand identity design, social media creatives, promotional posters, banners and marketing materials.",
            "provider": {
              "@id": "https://sbrostech.com/#organization"
            },
            "areaServed": {
              "@type": "Place",
              "name": "Nagercoil and Kanyakumari"
            }
          }
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/services#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What IT services does SBros Tech provide?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech provides ERP software solutions, custom software development, website development, digital marketing, graphic design and network and security system services."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech provide ERP software solutions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. SBros Tech provides ERP software solutions that include business process management, inventory management, sales and purchase management, employee management, financial management and business reports."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech develop custom software?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. SBros Tech provides custom software development, HRM and payroll solutions, CRM, workflow automation, web applications, mobile app development and cloud integration."
          }
        },
        {
          "@type": "Question",
          "name": "What digital marketing services are available at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech offers SEO, local SEO, social media marketing, Google Ads and PPC, content marketing, email marketing, online branding and social media management."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech create business and e-commerce websites?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. SBros Tech provides business website development, corporate website design, e-commerce website development, WordPress development, responsive web design and website maintenance."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech provide CCTV installation and network security services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. SBros Tech provides network installation and setup, CCTV camera installation, security system solutions, network configuration and maintenance support."
          }
        },
        {
          "@type": "Question",
          "name": "What graphic design services does SBros Tech offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech offers logo design, brand identity design, social media creatives, promotional posters and banners, and marketing materials."
          }
        },
        {
          "@type": "Question",
          "name": "Where does SBros Tech provide IT services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech serves businesses in Nagercoil, Kanyakumari and surrounding areas with IT and digital solutions."
          }
        },
        {
          "@type": "Question",
          "name": "How can I request a quote for SBros Tech services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can contact SBros Tech through the website contact page, call +91 7811009192 or email info@sbrostech.com to discuss your project requirements."
          }
        }
      ]
    }
  ]
};

const index = () => {
  return (
    <>
      {/* SERVICES PAGE JSON-LD */}
      <script
        id="services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(servicesSchema).replace(/</g, '\\u003c'),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb title="Our Services" subtitle="Services" />

          <Service />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;
