
import Breadcrumb from '@/components/common/Breadcrumb';
import ContactForm from '@/components/form/ContactForm';
import Contact from '@/components/contact/Contact';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
// import ContactForm from '@/components/form/ContactForm';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';


export const metadata = {
  title: "SBros | Digital Marketing Services | SMM | Contact Us",
  description:
    "Contact SBros Tech in Nagercoil for web development, software development, ERP, digital marketing, graphic design and IT solutions. Get in touch today.",
  alternates: {
    canonical: "https://sbrostech.com/contact-us",
  },
};


const contactSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://sbrostech.com/#website",
      "url": "https://sbrostech.com/",
      "name": "SBros Tech"
    },
    {
      "@type": "Organization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech Pvt Ltd",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
      "telephone": "+91 7811009192",
      "location": [
        {
          "@type": "Place",
          "name": "SBros Tech India Office",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
            "addressLocality": "Kanniyakumari District",
            "addressRegion": "Tamil Nadu",
            "postalCode": "629810",
            "addressCountry": "IN"
          }
        },
        {
          "@type": "Place",
          "name": "SBros Tech Singapore Office",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "27 Woodlands Industrial Park E1 #03-10",
            "addressLocality": "Singapore",
            "postalCode": "757718",
            "addressCountry": "SG"
          }
        }
      ],
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "telephone": "+91 7811009192",
          "email": "info@sbrostech.com",
          "contactType": "customer enquiries"
        },
        {
          "@type": "ContactPoint",
          "telephone": "+91 4651239543",
          "contactType": "office"
        }
      ]
    },
    {
      "@type": "ContactPage",
      "@id": "https://sbrostech.com/contact-us#webpage",
      "url": "https://sbrostech.com/contact-us",
      "name": "Contact SBros Tech | Get in Touch",
      "description": "Contact SBros Tech for IT solutions, software development, website development, digital marketing, graphic design, networking and security solutions.",
      "isPartOf": {
        "@id": "https://sbrostech.com/#website"
      },
      "about": {
        "@id": "https://sbrostech.com/#organization"
      },
      "mainEntity": {
        "@id": "https://sbrostech.com/#organization"
      }
    }
  ]
};


const index = () => {
  return (
    <>
      <script
        id="contact-page-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(contactSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />
        <main>
          <Breadcrumb title="Contact Us" subtitle="Contact Us" />
          <ContactForm />
          <Contact />
          {/* <ContactForm /> */}
          {/* <CtaHomeOne style_2={true} /> */}
        </main>
        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;
