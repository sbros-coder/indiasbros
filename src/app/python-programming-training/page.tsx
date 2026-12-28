
import Breadcrumb from "@/components/common/Breadcrumb";
import PythonCourse from "@/components/service/python-programming";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Python Programming Course in Nagercoil | SBros Tech",
  description:
    "Learn Python programming at SBros Tech in Nagercoil. Develop practical coding skills,  Python fundamentals and build your career in software development.",
  alternates: {
    canonical: "https://sbrostech.com/python-programming-training",
  },
};

const pythonProgrammingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/python-programming-training#webpage",
      "url": "https://sbrostech.com/python-programming-training",
      "name": "Python Programming Course in Nagercoil | SBros Tech",
      "description": "Learn Python programming from the basics at SBros Tech in Nagercoil. This beginner-friendly 100-hour course covers Python fundamentals, data structures, OOP, databases, Django and practical coding projects.",
      "inLanguage": "en",
      "mainEntity": {
        "@id": "https://sbrostech.com/python-programming-training#course"
      }
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech Pvt Ltd",
      "url": "https://sbrostech.com/",
      "email": "info@sbrostech.com",
      "telephone": "+91-7811009192",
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
      "@id": "https://sbrostech.com/python-programming-training#course",
      "name": "Python Programming Course",
      "description": "A beginner-friendly 100-hour Python programming course covering Python basics, data structures, functions, modules, object-oriented programming, file handling, advanced Python concepts, databases and an introduction to Django.",
      "url": "https://sbrostech.com/python-programming-training",
      "provider": {
        "@id": "https://sbrostech.com/#organization"
      },
      "courseCode": "PYTHON-PROGRAMMING",
      "educationalLevel": "Beginner",
      "inLanguage": "en",
      "timeRequired": "PT100H",
      "teaches": [
        "Introduction to Python",
        "Python Installation and IDE Configuration",
        "Python Syntax",
        "Variables and Data Types",
        "Operators and Control Flow",
        "Loops",
        "Lists and Tuples",
        "Sets and Dictionaries",
        "String Manipulation",
        "Functions and Modules",
        "Object-Oriented Programming",
        "Classes and Objects",
        "Inheritance and Polymorphism",
        "Exception Handling",
        "File Handling",
        "CSV and JSON",
        "Decorators and Generators",
        "Regular Expressions",
        "Threading",
        "SQL and SQLite",
        "MySQL Connectivity",
        "CRUD Operations",
        "Django Framework",
        "Web Application Development"
      ],
      "coursePrerequisites": "Basic computer knowledge. School-level mathematics and logical thinking are helpful but not compulsory. A personal laptop is required for practical coding sessions.",
      "offers": {
        "@type": "Offer",
        "url": "https://sbrostech.com/python-programming-training",
        "price": "12000",
        "priceCurrency": "INR"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Onsite",
        "courseWorkload": "PT10H",
        "location": {
          "@type": "Place",
          "name": "SBros Tech Pvt Ltd Training Centre",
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
      "@id": "https://sbrostech.com/python-programming-training#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Python Programming Training at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Python Programming Training at SBros Tech is a beginner-friendly course that teaches Python fundamentals, data structures, functions, object-oriented programming, databases and an introduction to Django through coding exercises and practical projects."
          }
        },
        {
          "@type": "Question",
          "name": "How long is the Python Programming course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Python Programming course includes 100 hours of training and is structured over 10 weeks, with 10 hours of training per week."
          }
        },
        {
          "@type": "Question",
          "name": "What is the fee for Python Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The listed fee for the Python Programming course at SBros Tech is ₹12,000."
          }
        },
        {
          "@type": "Question",
          "name": "Can beginners join Python Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The course is designed for beginners, students, graduates and professionals. Previous programming experience is not required. Basic computer knowledge is sufficient to get started."
          }
        },
        {
          "@type": "Question",
          "name": "What topics are covered in the Python Programming course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course includes nine modules covering Python basics, data structures, functions and modules, object-oriented programming, error and file handling, advanced Python concepts, databases and an introduction to Django."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Python course include practical coding exercises?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students practise Python programming through coding exercises, practical projects, database operations and web application development exercises."
          }
        },
        {
          "@type": "Question",
          "name": "Will I learn Django in the Python Programming course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. The course introduces Django, its Model-View-Template pattern and the basics of creating a web application."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Python course cover Artificial Intelligence and Machine Learning?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course builds a foundation in Python programming that can help learners progress towards advanced areas such as Artificial Intelligence, Machine Learning and Data Science. These are not listed as complete specialist modules in this course."
          }
        },
        {
          "@type": "Question",
          "name": "Are weekday and weekend Python training batches available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Weekday batches run Monday to Friday for two hours per day. Weekend batches run Saturday and Sunday for five hours per day. Both schedules provide 10 training hours per week."
          }
        },
        {
          "@type": "Question",
          "name": "Will I receive a certificate after completing Python Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students who successfully complete the course and assessments receive a Python Programming Certificate endorsed by SBros Tech Pvt Ltd. A minimum of 75% attendance is required."
          }
        },
        {
          "@type": "Question",
          "name": "What is the assessment structure of the Python course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The assessment includes a two-hour written examination and a two-hour practical project evaluation. A minimum of 75% attendance is required for certification."
          }
        },
        {
          "@type": "Question",
          "name": "Where is SBros Tech Python Programming training located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "SBros Tech Pvt Ltd is located at No. 15/25, Madavilagam, Kandanvilai Post, Kanniyakumari District, Tamil Nadu, PIN 629810."
          }
        },
        {
          "@type": "Question",
          "name": "Can non-IT students join Python Programming training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Higher secondary students, college students, graduates from any discipline and non-IT professionals interested in learning programming can join the course."
          }
        }
      ]
    }
  ]
};

const PythonCoursePage = () => {
  return (
    <>
      <script
        id="python-programming-training-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pythonProgrammingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Python Programming Course"
            subtitle="Python Programming Course"
          />

          <PythonCourse />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default PythonCoursePage;
