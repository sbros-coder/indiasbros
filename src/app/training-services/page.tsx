
import Breadcrumb from '@/components/common/Breadcrumb';
import Training from '@/components/service/Training';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';

export const metadata = {
  title: "IT Training Courses in Nagercoil|Python|Full Stack|Digital Marketing",
  description:
    "Learn Python, Java, Next.js, Full Stack Development and Digital Marketing at SBros Tech. Gain practical skills and build your career with expert IT training in Nagercoil.",
  alternates: {
    canonical: "https://sbrostech.com/training-services",
  },
};

const trainingSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/training-services#webpage",
      url: "https://sbrostech.com/training-services",
      name: "IT Training Institute in Nagercoil | SBros Tech",
      description:
        "Join practical IT training courses at SBros Tech in Nagercoil, including Python, Java, Full Stack Development, Next.js and Digital Marketing.",
      isPartOf: {
        "@id": "https://sbrostech.com/#website",
      },
      mainEntity: {
        "@id": "https://sbrostech.com/training-services#courses",
      },
    },
    {
      "@type": "EducationalOrganization",
      "@id": "https://sbrostech.com/#organization",
      name: "SBros Tech",
      url: "https://sbrostech.com/",
    },
    {
      "@type": "ItemList",
      "@id": "https://sbrostech.com/training-services#courses",
      name: "IT Training Courses at SBros Tech",
      numberOfItems: 6,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          item: {
            "@type": "Course",
            name: "Full Stack Development in Python",
            description:
              "Learn Python, Django, Flask, React.js, database management and live project development.",
            provider: {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 2,
          item: {
            "@type": "Course",
            name: "Full Stack Development in Java",
            description:
              "Learn Core Java, Spring Boot, Microservices, React.js, MySQL, MongoDB and AWS deployment.",
            provider: {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 3,
          item: {
            "@type": "Course",
            name: "Full Stack Development in Next.js",
            description:
              "Learn Next.js, TypeScript, Tailwind CSS, Prisma ORM and Vercel deployment.",
            provider: {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 4,
          item: {
            "@type": "Course",
            name: "Python Programming",
            description:
              "Learn Python fundamentals, data structures, algorithms, file handling, databases and GUI development.",
            provider: {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 5,
          item: {
            "@type": "Course",
            name: "Java Programming",
            description:
              "Learn Java fundamentals, object-oriented programming, collections, exception handling and JDBC.",
            provider: {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
        {
          "@type": "ListItem",
          position: 6,
          item: {
            "@type": "Course",
            name: "Digital Marketing",
            description:
              "Learn SEO, content marketing, Google Ads, analytics, social media and email marketing.",
            provider: {
              "@id": "https://sbrostech.com/#organization",
            },
          },
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/training-services#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "How can I choose the right IT training course for my career?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The right course depends on your interests, current knowledge and career goals. Contact SBros Tech for free counselling and guidance on selecting a suitable course.",
          },
        },
        {
          "@type": "Question",
          name: "What IT training courses are available at SBros Tech?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech offers Python Full Stack Development, Java Full Stack Development, Next.js Full Stack Development, Python Programming, Java Programming and Digital Marketing courses.",
          },
        },
        {
          "@type": "Question",
          name: "Can beginners join the programming courses?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The Python and Java Programming courses cover fundamental concepts and help beginners build their programming knowledge step by step.",
          },
        },
        {
          "@type": "Question",
          name: "Do the courses include practical project training?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The training programs include practical assignments and project-based learning to help students apply the concepts they learn.",
          },
        },
        {
          "@type": "Question",
          name: "Will I receive a certificate after completing the course?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Students receive a certificate upon successful completion of the course.",
          },
        },
        {
          "@type": "Question",
          name: "How long do the training courses take to complete?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The listed programming and digital marketing courses range from 100 to 200 hours, depending on the selected course.",
          },
        },
        {
          "@type": "Question",
          name: "How can I find out the course fees and available batches?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Contact the SBros Tech admission team for updated fee details, batch availability and course schedules.",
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
        id="training-services-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(trainingSchema).replace(/</g, "\\u003c"),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Training"
            subtitle="Training"
          />

          <Training />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
};

export default index;
