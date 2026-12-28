
import React from 'react';
import Wrapper from '@/layouts/Wrapper';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Breadcrumb from '@/components/common/Breadcrumb';
import AboutHomeOne from '@/components/about/AboutHomeOne';
import ProjectHomeOne from '@/components/project/ProjectHomeOne';
import FunfactHomeOne from '@/components/funfact/FunfactHomeOne';
// import AboutFaqCta from '@/components/about/AboutFaqCta';

// import VideoHomeOne from '@/components/video/VideoHomeOne';
// import ServiceHomeOne from '@/components/service/ServiceHomeOne';
// import BusinessAbout from '@/components/business/BusinessAbout';

export const metadata = {
  title: "SBros | Software Development | Grow Your Business | About Us",
  description:
    "Explore SBros Tech blogs for expert tips, insights and updates on web development, software development, SEO, ERP,digital marketing and technology.",
  alternates: {
    canonical: "https://sbrostech.com/about-us",
  },
};

// ABOUT PAGE STRUCTURED DATA
const aboutSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
      "telephone": "+91 7811009192",
      "address": [
        {
          "@type": "PostalAddress",
          "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
          "addressLocality": "Kanniyakumari",
          "addressRegion": "Tamil Nadu",
          "postalCode": "629810",
          "addressCountry": "IN"
        },
        {
          "@type": "PostalAddress",
          "streetAddress": "27 Woodlands Industrial Park E1, #03-10",
          "addressLocality": "Singapore",
          "postalCode": "757718",
          "addressCountry": "SG"
        }
      ]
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
      "@type": "AboutPage",
      "@id": "https://sbrostech.com/about-us#webpage",
      "url": "https://sbrostech.com/about-us",
      "name": "About Us - SBros Tech",
      "description":
        "Learn about SBros Tech, our vision, mission, values, approach and IT solutions for businesses in Nagercoil, Kanyakumari and beyond.",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website"
      },
      "about": {
        "@id": "https://sbrostech.com/#organization"
      },
      "breadcrumb": {
        "@id": "https://sbrostech.com/about-us#breadcrumb"
      },
      "inLanguage": "en"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/about-us#breadcrumb",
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
          "name": "About Us",
          "item": "https://sbrostech.com/about-us"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/about-us#faq",
      "url": "https://sbrostech.com/about-us",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How can I find the right technology solutions for my business?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Every business has different technology needs. Our team at SBros Tech can understand your requirements and help you identify suitable solutions. Contact our team to discuss your business needs."
          }
        },
        {
          "@type": "Question",
          "name": "What services does SBros Tech offer?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech offers ERP software solutions, software development, website development, digital marketing, graphic design, network and security systems, and training services."
          }
        },
        {
          "@type": "Question",
          "name": "Where does SBros Tech provide its services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech serves businesses in Nagercoil, Kanyakumari and beyond, providing IT and digital solutions based on their requirements."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech provide software and website development services?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We develop business software and professional websites designed to meet specific business requirements and improve digital operations. Contact our team."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech provide ERP software solutions?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We provide ERP software solutions to help businesses manage their operations, organise business processes and improve overall efficiency."
          }
        },
        {
          "@type": "Question",
          "name": "Can SBros Tech help improve my business's online presence?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Our digital marketing services, including SEO, Social Media Marketing (SMM) and Search Engine Marketing (SEM), help businesses improve online visibility and reach their target audience."
          }
        },
        {
          "@type": "Question",
          "name": "How can I start a project with SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can contact our team through the website contact form, phone or email. Share your project requirements, and our team will guide you through the next steps."
          }
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech provide solutions based on individual business requirements?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. We understand each business has different goals and requirements. We work towards providing suitable technology solutions based on those needs."
          }
        },
        {
          "@type": "Question",
          "name": "How can I get in touch with SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "You can reach us through our website or contact us directly. Phone: +91 7811009192. Email: info@sbrostech.com."
          }
        }
      ]
    }
  ]
};

const index = () => {
  return (
    <>
      {/* ABOUT PAGE SCHEMA */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(aboutSchema).replace(/</g, '\\u003c'),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          {/* BREADCRUMB */}
          <Breadcrumb title="About Us" subtitle="About Us" />

          {/* EXISTING ABOUT SECTION */}
          <AboutHomeOne style_2={true} />

          {/* EXISTING PROJECT SECTION */}
          <ProjectHomeOne />

          {/* EXISTING ACHIEVEMENTS SECTION */}
          <FunfactHomeOne style_2={true} />

          {/* NEW FAQ AND FINAL CTA SECTIONS */}
          {/* <AboutFaqCta /> */}

          {/* EXISTING OPTIONAL SECTIONS */}
          {/* <VideoHomeOne /> */}

          {/* <ServiceHomeOne style_2={true} />
          <BusinessAbout /> */}

          {/* <CtaHomeOne style_2={true} /> */}

          {/* FOOTER */}
          <FooterOne />
        </main>
      </Wrapper>
    </>
  );
};

export default index;
