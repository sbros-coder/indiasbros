
import Breadcrumb from "@/components/common/Breadcrumb";
import DigitalMarketing from "@/components/service/digital-marketing";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Best Digital Marketing Course in Nagercoil | SBros Tech",
  description:
    "Start your digital marketing career with SBros Tech. Learn SEO, Google Ads, social media marketing and email marketing through practical training.",
  alternates: {
    canonical: "https://sbrostech.com/digital-marketing-training",
  },
};

const digitalMarketingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/digital-marketing-training#webpage",
      "url": "https://sbrostech.com/digital-marketing-training",
      "name": "Digital Marketing Course in Nagercoil",
      "description":
        "Learn digital marketing at SBros Tech with practical training in SEO, social media marketing, Google Ads, content marketing, email marketing and analytics.",
      "mainEntity": {
        "@id": "https://sbrostech.com/digital-marketing-training#course",
      },
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech Pvt Ltd",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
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
      "@type": "Course",
      "@id": "https://sbrostech.com/digital-marketing-training#course",
      "name": "Digital Marketing Course in Nagercoil",
      "description":
        "A practical digital marketing training course covering SEO, WordPress website designing, content marketing, social media marketing, Google Ads, email marketing, affiliate marketing, web analytics and digital marketing strategy.",
      "provider": {
        "@id": "https://sbrostech.com/#organization",
      },
      "educationalLevel": "Beginner to Advanced",
      "timeRequired": "PT100H",
      "numberOfCredits": 11,
      "inLanguage": ["English", "Tamil"],
      "hasCourseInstance": {
        "@id":
          "https://sbrostech.com/digital-marketing-training#course-instance",
      },
      "offers": {
        "@type": "Offer",
        "price": "12000",
        "priceCurrency": "INR",
        "url": "https://sbrostech.com/digital-marketing-training",
        "category": "Course Fee",
      },
    },
    {
      "@type": "CourseInstance",
      "@id":
        "https://sbrostech.com/digital-marketing-training#course-instance",
      "courseMode": "Onsite",
      "courseWorkload": "10 hours per week",
      "duration": "P10W",
      "location": {
        "@type": "Place",
        "name": "SBros Tech Pvt Ltd",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
          "addressLocality": "Kanniyakumari District",
          "addressRegion": "Tamil Nadu",
          "postalCode": "629810",
          "addressCountry": "IN",
        },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/digital-marketing-training#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name":
            "What is the duration of the Digital Marketing Course at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The Digital Marketing Course at SBros Tech includes 100 hours of training and is scheduled over 10 weeks.",
          },
        },
        {
          "@type": "Question",
          "name": "What is the fee for the Digital Marketing Course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The course fee displayed on the SBros Tech website is ₹12,000. Contact the team to confirm current enrollment details.",
          },
        },
        {
          "@type": "Question",
          "name": "What topics are covered in the Digital Marketing Course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The course covers digital marketing fundamentals, WordPress website designing, SEO, content marketing, social media marketing, Google Ads, email marketing, affiliate and influencer marketing, web analytics, digital marketing strategy and emerging trends.",
          },
        },
        {
          "@type": "Question",
          "name":
            "Is this Digital Marketing Course suitable for beginners?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The course is suitable for beginners, students, graduates, business owners, marketing professionals, freelancers and people interested in changing careers. Basic computer knowledge is recommended.",
          },
        },
        {
          "@type": "Question",
          "name": "Do I need a laptop for the training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. A personal laptop is required for practical training.",
          },
        },
        {
          "@type": "Question",
          "name": "What are the weekday and weekend batch timings?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The weekday batch runs Monday to Friday for 2 hours per day. The weekend batch runs Saturday and Sunday for 5 hours per day. Both options provide 10 training hours per week.",
          },
        },
        {
          "@type": "Question",
          "name":
            "Will I get practical training and live project experience?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The course includes practical exercises, campaign activities and 5 or more projects to help students gain hands-on experience.",
          },
        },
        {
          "@type": "Question",
          "name":
            "Will I receive a certificate after completing the course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Students who successfully meet the course and assessment requirements will receive a Digital Marketing course completion certificate endorsed by SBros Tech Pvt Ltd. A minimum of 75% attendance is required.",
          },
        },
        {
          "@type": "Question",
          "name":
            "Are assessments included in the Digital Marketing Course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The assessment includes a 2-hour written assessment and a 2-hour practical project assessment.",
          },
        },
        {
          "@type": "Question",
          "name":
            "Where is the Digital Marketing training centre located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The training centre is SBros Tech Pvt Ltd, No. 15/25, Madavilagam, Kandanvilai Post, Kanniyakumari District, Tamil Nadu, PIN 629810.",
          },
        },
        {
          "@type": "Question",
          "name": "Can I learn Digital Marketing in Tamil?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The course is conducted in English. Tamil can also be used upon request.",
          },
        },
      ],
    },
  ],
};

const DigitalMarketingPage = () => {
  return (
    <>
      <script
        id="digital-marketing-training-schema"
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
            subtitle="Digital Marketing Services"
          />

          <DigitalMarketing />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default DigitalMarketingPage;
