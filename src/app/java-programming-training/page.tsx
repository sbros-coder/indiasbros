
import Breadcrumb from "@/components/common/Breadcrumb";
import JavaCourse from "@/components/service/java-programming";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Full Stack Java Development Course in Nagercoil | SBros Tech",
  description:
    "Join SBros Tech's Java programming course in Nagercoil to learn Java fundamentals, develop practical coding skills, prepare for a career in software development.",
  alternates: {
    canonical: "https://sbrostech.com/java-programming-training",
  },
};

const javaProgrammingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/java-programming-training#webpage",
      "url": "https://sbrostech.com/java-programming-training",
      "name": "Java Programming Course in Nagercoil | SBros Tech",
      "description":
        "Learn Java programming from the basics at SBros Tech in Nagercoil. Join the 100-hour Java course covering Core Java, OOP, JDBC, MySQL, Spring Boot and REST API development through practical training.",
      "inLanguage": "en",
      "mainEntity": {
        "@id": "https://sbrostech.com/java-programming-training#course",
      },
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
        "addressCountry": "IN",
      },
    },
    {
      "@type": "Course",
      "@id": "https://sbrostech.com/java-programming-training#course",
      "name": "Java Programming Course",
      "description":
        "A 100-hour Java Programming course covering Java fundamentals, object-oriented programming, web and API basics, JDBC, MySQL, Maven, Gradle, Spring Boot, REST API development, database handling and application security.",
      "url": "https://sbrostech.com/java-programming-training",
      "provider": {
        "@id": "https://sbrostech.com/#organization",
      },
      "courseCode": "JAVA-PROGRAMMING",
      "educationalLevel": "Beginner to Advanced",
      "inLanguage": "en",
      "timeRequired": "PT100H",
      "teaches": [
        "Introduction to Java",
        "JDK Installation and IDE Configuration",
        "Java Fundamentals",
        "Variables and Data Types",
        "Operators and Control Structures",
        "Arrays",
        "Object-Oriented Programming",
        "Classes and Objects",
        "Inheritance",
        "Polymorphism",
        "Abstraction",
        "HTTP Fundamentals",
        "JSON",
        "REST API Principles",
        "JDBC",
        "MySQL",
        "CRUD Operations",
        "Maven",
        "Gradle",
        "Spring Boot",
        "Dependency Injection",
        "Spring Data JPA",
        "REST API Development",
        "Spring Security",
        "JWT Authentication",
        "Application Testing",
      ],
      "coursePrerequisites":
        "Basic computer literacy and an interest in learning programming. Advanced programming knowledge is not required. A personal laptop is required for practical sessions.",
      "offers": {
        "@type": "Offer",
        "url": "https://sbrostech.com/java-programming-training",
        "price": "12000",
        "priceCurrency": "INR",
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Onsite",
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
            "addressCountry": "IN",
          },
        },
      },
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/java-programming-training#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Java Programming Training at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Java Programming Training at SBros Tech is a structured course that teaches Java fundamentals, object-oriented programming, database connectivity, Spring Boot and REST API development through practical exercises and projects.",
          },
        },
        {
          "@type": "Question",
          "name": "How long is the Java Programming course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The Java Programming course includes 100 hours of training and is structured over 10 weeks, with 10 hours of training per week.",
          },
        },
        {
          "@type": "Question",
          "name": "What is the fee for Java Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The listed fee for Java Programming training at SBros Tech is ₹12,000 for the complete 100-hour course.",
          },
        },
        {
          "@type": "Question",
          "name": "Can beginners join Java Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The course is suitable for beginners, students, graduates and non-IT professionals. Basic computer knowledge and an interest in programming are sufficient to get started.",
          },
        },
        {
          "@type": "Question",
          "name": "What topics are covered in the Java Programming course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The course includes 12 modules covering Core Java, Java fundamentals, OOP concepts, HTTP and API basics, JDBC, MySQL, build tools, Spring Boot, REST API development, data handling and security.",
          },
        },
        {
          "@type": "Question",
          "name": "Does the Java course include Spring Boot training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. The course covers Spring Boot setup, annotations, dependency injection, beans, application context, REST API development and Spring Data JPA.",
          },
        },
        {
          "@type": "Question",
          "name": "Will I learn database connectivity using Java?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Students learn JDBC, MySQL basics and CRUD operations to understand how Java applications connect with databases and manage information.",
          },
        },
        {
          "@type": "Question",
          "name": "Are weekday and weekend batches available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Weekday batches run Monday to Friday for two hours per day, while weekend batches run Saturday and Sunday for five hours per day. Both provide 10 training hours per week.",
          },
        },
        {
          "@type": "Question",
          "name": "Will I receive a certificate after completing Java Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Students who successfully complete the course and assessment receive a Java Programming certificate endorsed by SBros Tech Pvt. Ltd. A minimum attendance of 75% is required.",
          },
        },
        {
          "@type": "Question",
          "name": "What is the assessment structure of the Java Programming course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "The assessment includes a two-hour written examination and a two-hour practical project evaluation. Students must maintain at least 75% attendance to qualify for certification.",
          },
        },
        {
          "@type": "Question",
          "name": "Where is SBros Tech Java Programming training located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "SBros Tech Pvt. Ltd. is located at No. 15/25, Madavilagam, Kandanvilai Post, Kanniyakumari District, Tamil Nadu, PIN 629810.",
          },
        },
        {
          "@type": "Question",
          "name": "Is Java Programming suitable for non-IT students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "Yes. Higher secondary students, graduates from any discipline, non-IT professionals and job seekers interested in software development can join the Java Programming course.",
          },
        },
        {
          "@type": "Question",
          "name": "Does SBros Tech provide placement assistance for Java students?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text":
              "SBros Tech lists placement assistance and job interview preparation among the highlights of its Java Programming course.",
          },
        },
      ],
    },
  ],
};

const JavaCoursePage = () => {
  return (
    <>
      <script
        id="java-programming-training-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(javaProgrammingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Java Programming"
            subtitle="Java Programming Course"
          />

          <JavaCourse />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default JavaCoursePage;
