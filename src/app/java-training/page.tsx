
import Breadcrumb from "@/components/common/Breadcrumb";
import JavaCourse from "@/components/service/Java";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Full Stack Java Development Course in Nagercoil | SBros Tech",
  description:
    "Learn full stack Java development at SBros Tech. Gain practical skills in Java, front-end and back-end development to build your career in IT.",
  alternates: {
    canonical: "https://sbrostech.com/java-training",
  },
};

const javaTrainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/java-training#webpage",
      "url": "https://sbrostech.com/java-training",
      "name": "Full Stack Development in Java Training | SBros Tech",
      "description": "Learn Full Stack Development in Java at SBros Tech with 200 hours of classroom training covering Core Java, Advanced Java, Spring Boot, PostgreSQL, React, Next.js and full stack application development.",
      "inLanguage": "en",
      "mainEntity": {
        "@id": "https://sbrostech.com/java-training#course"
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
      "@id": "https://sbrostech.com/java-training#course",
      "name": "Full Stack Development in Java Training",
      "description": "A 200-hour classroom training programme covering Core Java, Advanced Java, Spring Boot, PostgreSQL, React, Next.js, TypeScript, REST APIs, application integration and practical project development.",
      "url": "https://sbrostech.com/java-training",
      "provider": {
        "@id": "https://sbrostech.com/#organization"
      },
      "courseCode": "JAVA-FULLSTACK",
      "educationalLevel": "Beginner to Intermediate",
      "inLanguage": "en",
      "timeRequired": "PT200H",
      "teaches": [
        "Core Java",
        "Object-Oriented Programming",
        "Advanced Java",
        "JDBC",
        "Servlets and JSP",
        "Spring Boot",
        "Spring MVC",
        "Spring Security",
        "Spring Data JPA",
        "Microservices",
        "PostgreSQL",
        "React.js",
        "Next.js",
        "TypeScript",
        "REST API Development",
        "Full Stack Application Development",
        "Application Deployment and Testing"
      ],
      "coursePrerequisites": "Basic computer knowledge, familiarity with Core Java and Object-Oriented Programming, and basic knowledge of HTML, CSS and JavaScript.",
      "offers": {
        "@type": "Offer",
        "price": "28000",
        "priceCurrency": "INR",
        "url": "https://sbrostech.com/java-training",
        "availability": "https://schema.org/InStock"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Onsite",
        "duration": "P20W",
        "courseWorkload": "PT10H",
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
      "@id": "https://sbrostech.com/java-training#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Full Stack Development in Java Training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Full Stack Development in Java Training teaches students how to build complete web applications using Java for backend development and React or Next.js for frontend development, along with database integration."
          }
        },
        {
          "@type": "Question",
          "name": "How long is the Java Full Stack Development course at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course includes 200 hours of training and is structured over 20 weeks, with 10 training hours per week."
          }
        },
        {
          "@type": "Question",
          "name": "What is the fee for Java Full Stack Development training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The listed course fee for Full Stack Development in Java at SBros Tech is ₹28,000 for the complete 200-hour training programme."
          }
        },
        {
          "@type": "Question",
          "name": "What technologies are covered in the Java Full Stack course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course covers Java 17+, Core Java, Advanced Java, Spring Boot, PostgreSQL, React.js, Next.js, TypeScript, Tailwind CSS, Maven, Git, Docker, AWS basics and REST APIs."
          }
        },
        {
          "@type": "Question",
          "name": "Can beginners join Java Full Stack Development training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course is suitable for beginners and learners interested in programming. Basic computer knowledge is required, while familiarity with Core Java, OOP and basic web technologies will help learners understand the topics more easily."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Java training include practical projects?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students learn full stack application integration, deployment, testing and real-world project development through practical learning activities."
          }
        },
        {
          "@type": "Question",
          "name": "Are weekday and weekend batches available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Weekday batches run Monday to Friday for two hours daily. Weekend batches run on Saturday and Sunday for five hours daily."
          }
        },
        {
          "@type": "Question",
          "name": "Will I receive a certificate after completing Java training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Students who successfully complete the course and meet the assessment requirements, including at least 75% attendance, will receive a Full Stack Development in Java Certificate from SBros Tech Pvt. Ltd."
          }
        },
        {
          "@type": "Question",
          "name": "What is the batch size for Java Full Stack training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The classroom-based Java Full Stack Development training programme has a maximum batch size of 15 students."
          }
        },
        {
          "@type": "Question",
          "name": "Where is SBros Tech Java Training located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech Pvt. Ltd. is located at No. 15/25, Madavilagam, Kandanvilai Post, Kanniyakumari District, Tamil Nadu, PIN 629810."
          }
        },
        {
          "@type": "Question",
          "name": "Is placement assistance available after Java training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech lists placement assistance and interview preparation among the highlights of its Java Full Stack Development training programme."
          }
        }
      ]
    }
  ]
};

const JavaFullStackPage = () => {
  return (
    <>
      <script
        id="java-training-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(javaTrainingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Full Stack Development in Java"
            subtitle="Full Stack Development in Java"
          />

          <JavaCourse />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default JavaFullStackPage;
