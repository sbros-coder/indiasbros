
import Breadcrumb from '@/components/common/Breadcrumb';
import PythonCourse from '@/components/service/Python';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';

export const metadata = {
  title: "Python Full Stack Development Course in Nagercoil | SBros Tech",
  description:
    "Learn full stack development with Python at SBros Tech. Gain practical skills in Python, front-end and back-end development to build your IT career.",
  alternates: {
    canonical: "https://sbrostech.com/python-training",
  },
};

const pythonTrainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/python-training#webpage",
      "url": "https://sbrostech.com/python-training",
      "name": "Full Stack Development in Python Training | SBros Tech",
      "description": "Join the 200-hour Full Stack Development in Python training course at SBros Tech. Learn Python, Django, frontend development, databases and REST APIs through practical classroom training.",
      "mainEntity": {
        "@id": "https://sbrostech.com/python-training#course"
      },
      "inLanguage": "en"
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://sbrostech.com/#organization",
      "name": "SBros Tech Pvt. Ltd.",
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
      "@id": "https://sbrostech.com/python-training#course",
      "name": "Full Stack Development in Python Training",
      "description": "A practical 200-hour classroom training programme covering Python programming, HTML5, CSS3, JavaScript, Django, database management, REST APIs, frontend integration, testing and project development.",
      "url": "https://sbrostech.com/python-training",
      "provider": {
        "@id": "https://sbrostech.com/#organization"
      },
      "courseCode": "PYTHON-FULLSTACK",
      "educationalLevel": "Beginner to Intermediate",
      "inLanguage": "en",
      "timeRequired": "PT200H",
      "teaches": [
        "Python Programming",
        "Full Stack Development",
        "Django Framework",
        "HTML5",
        "CSS3",
        "JavaScript",
        "Database Management",
        "Django REST Framework",
        "API Development",
        "Web Application Testing",
        "Project Development"
      ],
      "coursePrerequisites": "Basic computer knowledge, an interest in programming and a personal laptop. Previous programming experience is not required.",
      "offers": {
        "@type": "Offer",
        "price": "28000",
        "priceCurrency": "INR",
        "url": "https://sbrostech.com/python-training"
      },
      "hasCourseInstance": {
        "@type": "CourseInstance",
        "courseMode": "Onsite",
        "courseWorkload": "PT10H",
        "duration": "P20W",
        "location": {
          "@type": "Place",
          "name": "SBros Tech Training Centre",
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
      "@id": "https://sbrostech.com/python-training#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is Full Stack Development in Python Training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Full Stack Development in Python Training teaches students how to develop complete web applications using Python, Django, frontend technologies, databases and REST APIs."
          }
        },
        {
          "@type": "Question",
          "name": "How long is the Python Full Stack Development course at SBros Tech?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The Python Full Stack Development course at SBros Tech includes 200 hours of training and is structured over 20 weeks."
          }
        },
        {
          "@type": "Question",
          "name": "What is the fee for Python Full Stack Development training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The listed course fee for Full Stack Development in Python training at SBros Tech is ₹28,000."
          }
        },
        {
          "@type": "Question",
          "name": "Can beginners join Python Full Stack Development training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Beginners can join the course without previous programming experience. Training starts with Python fundamentals and progresses step by step."
          }
        },
        {
          "@type": "Question",
          "name": "What technologies are covered in the Python Full Stack course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The course covers Python, Django, HTML5, CSS3, JavaScript, Bootstrap, database management, Django ORM, REST APIs and application testing."
          }
        },
        {
          "@type": "Question",
          "name": "Does the Python course include practical project training?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Students work on practical web application projects, including e-commerce applications, blog platforms and other application development exercises."
          }
        },
        {
          "@type": "Question",
          "name": "Will students receive a certificate after completing the Python course?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Students who successfully complete the course and assessment, while meeting the minimum 75% attendance requirement, receive a Full Stack Development in Python certificate endorsed by SBros Tech Pvt. Ltd."
          }
        },
        {
          "@type": "Question",
          "name": "Are weekday and weekend batches available?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. SBros Tech provides weekday and weekend training schedule options. Both schedules include 10 hours of training per week."
          }
        },
        {
          "@type": "Question",
          "name": "Where is the Python training centre located?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The SBros Tech Python training centre is located at No. 15/25, Madavilagam, Kandanvilai Post, Kanniyakumari District, Tamil Nadu, PIN 629810."
          }
        },
        {
          "@type": "Question",
          "name": "Is previous programming experience required to join?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. Previous programming experience is not required. Basic computer knowledge and an interest in learning programming are sufficient to get started."
          }
        }
      ]
    }
  ]
};

const index = () => {
  return (
    <>
      <script
        id="python-training-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pythonTrainingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Full Stack Development in Python"
            subtitle="Full Stack Development in Python"
          />

          <PythonCourse />
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;
