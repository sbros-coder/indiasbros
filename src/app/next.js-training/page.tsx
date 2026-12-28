
import Breadcrumb from "@/components/common/Breadcrumb";
import NextJsCourse from "@/components/service/Next.js";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Full Stack Development in Next.js Training | SBros Tech",
  description:
    "Learn full stack development with Next.js at SBros Tech. Gain practical skills in Next.js, React, TypeScript, backend development and databases to build your career in IT.",
  alternates: {
    canonical: "https://sbrostech.com/next.js-training",
  },
};

const nextJsTrainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/next.js-training#webpage",
      "url": "https://sbrostech.com/next.js-training",
      "name": "Full Stack Development in Next.js Training | SBros Tech",
      "description": "Join Full Stack Development in Next.js Training at SBros Tech. Learn Next.js, React, TypeScript, Hono, PostgreSQL and full stack application development through 200 hours of classroom training.",
      "inLanguage": "en",
      "mainEntity": {
        "@id": "https://sbrostech.com/next.js-training#course"
      }
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech Pvt. Ltd.",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
        "addressLocality": "Kandanvilai",
        "addressRegion": "Tamil Nadu",
        "postalCode": "629810",
        "addressCountry": "IN"
      }
    },
    {
      "@type": "Course",
      "@id": "https://sbrostech.com/next.js-training#course",
      "name": "Full Stack Development in Next.js Training",
      "description": "A 200-hour classroom training programme covering JavaScript, TypeScript, Next.js, React.js, Hono backend development, PostgreSQL database management, REST APIs, full stack integration and real-world project development.",
      "url": "https://sbrostech.com/next.js-training",
      "provider": {
        "@id": "https://sbrostech.com/#organization"
      },
      "courseCode": "NEXTJS-FULLSTACK",
      "educationalLevel": "Beginner to Advanced",
      "inLanguage": "en",
      "timeRequired": "PT200H",
      "teaches": [
        "JavaScript",
        "TypeScript",
        "Next.js",
        "React.js",
        "Frontend Development",
        "Backend Development with Hono",
        "PostgreSQL",
        "Database Management",
        "REST API Development",
        "Tailwind CSS",
        "Full Stack Application Integration",
        "Git",
        "Docker",
        "AWS Basics",
        "Real-World Project Development"
      ],
      "coursePrerequisites": "Basic computer knowledge, understanding of HTML and CSS fundamentals, interest in web application development, and access to a laptop or PC.",
      "offers": {
        "@type": "Offer",
        "url": "https://sbrostech.com/next.js-training",
        "price": "28000",
        "priceCurrency": "INR"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Onsite",
        "courseWorkload": "10 hours per week",
        "location": {
          "@type": "Place",
          "name": "SBros Tech Pvt. Ltd. Training Centre",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "No. 15/25, Madavilagam, Kandanvilai Post",
            "addressLocality": "Kandanvilai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "629810",
            "addressCountry": "IN"
          }
        }
      }
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/next.js-training#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Full Stack Development in Next.js Training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Full Stack Development in Next.js Training teaches students to build complete web applications using Next.js, React, TypeScript, backend APIs and PostgreSQL databases."
          }
        },
        {
          "@type": "Question",
          "name": "How long is the Next.js training course at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Next.js Full Stack Development course includes 200 hours of training and is structured over 20 weeks, with 10 training hours per week."
          }
        },
        {
          "@type": "Question",
          "name": "What is the fee for Next.js Full Stack Development training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The listed course fee at SBros Tech is ₹28,000 for the complete 200-hour Next.js Full Stack Development training programme."
          }
        },
        {
          "@type": "Question",
          "name": "What technologies are covered in the Next.js course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course covers JavaScript, TypeScript, Next.js, React.js, Tailwind CSS, Hono, PostgreSQL, REST APIs, Git, Docker and AWS basics."
          }
        },
        {
          "@type": "Question",
          "name": "Can beginners join Next.js Full Stack Development training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The course is designed for beginners and advanced learners. Basic computer knowledge and an understanding of HTML and CSS fundamentals are recommended."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Next.js course include practical project training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students work on practical portfolio projects and learn frontend development, backend API integration, database management, application testing and deployment workflows."
          }
        },
        {
          "@type": "Question",
          "name": "Are weekday and weekend batches available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Weekday batches run Monday to Friday for two hours per day. Weekend batches run Saturday and Sunday for five hours per day. Both schedules provide 10 training hours per week."
          }
        },
        {
          "@type": "Question",
          "name": "Will I receive a certificate after completing Next.js training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students who successfully complete the course and assessments receive a Full Stack Development in Next.js certificate from SBros Tech Pvt. Ltd. A minimum of 75% attendance is required."
          }
        },
        {
          "@type": "Question",
          "name": "What is the batch size for Next.js training at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The classroom-based Next.js Full Stack Development course has a maximum batch size of 15 students."
          }
        },
        {
          "@type": "Question",
          "name": "Where is SBros Tech Next.js training located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech Pvt. Ltd. is located at No. 15/25, Madavilagam, Kandanvilai Post, Kanniyakumari District, Tamil Nadu, PIN 629810."
          }
        },
        {
          "@type": "Question",
          "name": "What assessments are included in the Next.js course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course includes a two-hour written assessment and a six-hour practical project assessment. Students must maintain at least 75% attendance to qualify for certification."
          }
        }
      ]
    }
  ]
};

const NextJsFullStackPage = () => {
  return (
    <>
      <script
        id="nextjs-training-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(nextJsTrainingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Full Stack Development in Next.js"
            subtitle="Full Stack Development in Next.js"
          />

          <NextJsCourse />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default NextJsFullStackPage;
