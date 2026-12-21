"use client";

import React from "react";
import Link from "next/link";


const courseImage = "/assets/images/Training.webp";

/* =========================================================
   DATA
========================================================= */

const heroFacts = [
  { icon: "fa-regular fa-clock", text: "200 Hours of Training" },
  { icon: "fa-solid fa-certificate", text: "Certified Course" },
  { icon: "fa-solid fa-briefcase", text: "Portfolio Projects" },
  { icon: "fa-solid fa-bullseye", text: "Industry-Ready Skills" },
];

const benefits = [
  {
    icon: "fa-bolt",
    title: "Modern Full Stack Framework",
    text: "Learn how to use Next.js to develop complete web applications. Understand how frontend and backend development work together within a modern framework.",
  },
  {
    icon: "fa-magnifying-glass",
    title: "SEO-Friendly and Fast Web Development",
    text: "Understand how to improve website performance and build SEO-friendly web applications using modern development techniques.",
  },
  {
    icon: "fa-globe",
    title: "Server-Side Rendering (SSR) and Static Site Generation (SSG)",
    text: "Learn the basics of Server-Side Rendering and Static Site Generation and understand how these methods are used in Next.js applications.",
  },
  {
    icon: "fa-plug",
    title: "Backend API Integration",
    text: "Understand how to connect frontend applications with backend APIs and services. Learn how different parts of a web application communicate with each other.",
  },
  {
    icon: "fa-users",
    title: "Learn Technologies with Strong Community Support",
    text: "Work with popular development technologies that have growing developer communities and useful learning resources.",
  },
  {
    icon: "fa-briefcase",
    title: "Develop Skills for Full Stack Developer Roles",
    text: "Build practical knowledge of modern web development and understand the skills required for full stack developer roles.",
  },
];

const audience = [
  "A college student or fresh graduate from any discipline.",
  "Interested in becoming a full stack developer.",
  "A frontend developer who wants to learn backend development.",
  "A freelancer interested in building web applications.",
  "A startup founder who wants to understand application development.",
];

const prerequisites = [
  "Basic computer knowledge.",
  "An understanding of HTML and CSS fundamentals.",
  "An interest in learning web application development.",
  "An interest in APIs and databases.",
  "A laptop or PC with a reliable internet connection.",
];

const curriculum = [
  {
    no: "01",
    title: "JavaScript and TypeScript",
    text: "Start with modern JavaScript and learn the fundamentals of TypeScript. Understand variables, functions, data types and asynchronous programming used in web application development.",
  },
  {
    no: "02",
    title: "Frontend Development with Next.js",
    text: "Learn how to build responsive user interfaces using Next.js and React components. Understand routing and modern UI development while creating frontend applications.",
  },
  {
    no: "03",
    title: "Backend Development with Hono",
    text: "Learn backend development using Hono. Understand request handling, middleware and REST APIs to develop backend services for web applications.",
  },
  {
    no: "04",
    title: "Database Management with PostgreSQL",
    text: "Understand how databases work with PostgreSQL. Learn database design, SQL queries, relationships and data management.",
  },
  {
    no: "05",
    title: "Full Stack Application Integration",
    text: "Learn how to connect frontend applications, backend APIs and databases. Understand how these components work together to create a complete web application.",
  },
  {
    no: "06",
    title: "Real-World Development Projects",
    text: "Apply what you have learned by building practical portfolio projects. Understand testing, deployment and production workflows as part of the development process.",
  },
];

const technologies = [
  "Next.js",
  "React.js",
  "TypeScript",
  "Tailwind CSS",
  "Hono",
  "PostgreSQL",
  "REST APIs",
  "Git",
  "Docker",
  "AWS Basics",
];

const outcomes = [
  "Develop full stack applications using Next.js.",
  "Build dynamic and SEO-friendly web applications.",
  "Connect backend APIs with databases.",
  "Create practical projects for your portfolio.",
  "Develop skills for modern web development roles.",
  "Receive an SBros Tech course completion certificate after successful completion.",
];

const schedules = [
  {
    icon: "fa-regular fa-calendar-days",
    title: "Weekday Batch",
    rows: [
      { label: "Days", value: "Monday to Friday" },
      { label: "Training", value: "2 hours per day" },
      { label: "Total", value: "10 hours per week" },
    ],
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "Weekend Batch",
    rows: [
      { label: "Days", value: "Saturday and Sunday" },
      { label: "Training", value: "5 hours per day" },
      { label: "Total", value: "10 hours per week" },
    ],
  },
];

const assessment = [
  { label: "Written assessment", value: "2 hours" },
  { label: "Practical project assessment", value: "6 hours" },
  { label: "Minimum attendance requirement", value: "75%" },
];

const courseInfo = [
  {
    label: "Course Materials",
    value: "Study resources, code samples and project guidance.",
  },
  { label: "Training Language", value: "English; Tamil upon request." },
  { label: "Training Mode", value: "Classroom training." },
  { label: "Batch Size", value: "Maximum 15 students." },
  { label: "Course Level", value: "Beginner to advanced." },
];

const feeIncludes = [
  "Flexible weekday and weekend batch timings.",
  "Hands-on project training.",
  "Course completion certificate after successful completion.",
];

const highlights = [
  "Next.js Frontend Development",
  "6 Comprehensive Learning Modules",
  "Enterprise-Style Projects",
  "Industry Expert Trainers",
  "Interview Preparation",
  "Placement Assistance",
  "Lifetime Support",
];

const relatedServices = [
  { icon: "fa-solid fa-code", text: "Web Development" },
  { icon: "fa-solid fa-laptop-code", text: "Software Development" },
  { icon: "fa-solid fa-bullhorn", text: "Digital Marketing" },
  { icon: "fa-solid fa-pen-ruler", text: "Graphic Design" },
  { icon: "fa-solid fa-graduation-cap", text: "Training Services" },
  { icon: "fa-solid fa-shield-halved", text: "Network and Security Systems" },
];

/* =========================================================
   SMALL HELPERS
========================================================= */

/* Label shown above each section heading */
const SectionLabel = ({
  text,
  light = false,
  left = false,
}: {
  text: string;
  light?: boolean;
  left?: boolean;
}) => (
  <span
    className={`sbros-nc-label${light ? " sbros-nc-label--light" : ""}${
      left ? " sbros-nc-label--left" : ""
    }`}
  >
    {text}
  </span>
);

/* =========================================================
   COMPONENT
========================================================= */

const NextJsCourse = () => {
  return (
    <div className="sbros-nc">
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="sbros-nc-hero">
        <div className="container">
          <div className="sbros-nc-hero__grid">
            <div className="sbros-nc-hero__content">
              <SectionLabel text="Full Stack Training" left />

              <h1>Full Stack Development in Next.js Training</h1>

              <p className="sbros-nc-hero__text">
                Learn modern web development with our Full Stack
                Development in Next.js Training at SBros Tech. This course
                helps you understand how to build complete web
                applications using Next.js, React, TypeScript and
                PostgreSQL.
              </p>

              <p className="sbros-nc-hero__text">
                With 200 hours of classroom training, you will learn
                frontend development, backend development, database
                management and API integration. You will also work on
                practical projects to understand how full stack
                applications are developed.
              </p>

              <ul className="sbros-nc-hero__facts">
                {heroFacts.map((fact) => (
                  <li key={fact.text}>
                    <i className={fact.icon} />
                    {fact.text}
                  </li>
                ))}
              </ul>

              <div className="sbros-nc-hero__actions">
                <Link
                  href="/training-services#form1"
                  className="sbros-nc-btn"
                >
                  Enroll Now – ₹28,000
                  <i className="fa-solid fa-arrow-right" />
                </Link>

               
              </div>
            </div>

            <div className="sbros-nc-hero__visual">
              <div className="sbros-nc-frame">
                <span className="sbros-nc-frame__dots" aria-hidden="true" />

                <div className="sbros-nc-frame__inner">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={courseImage}
                    alt="Full Stack Development in Next.js training at SBros Tech"
                  />
                </div>

                <span className="sbros-nc-chip sbros-nc-chip--right">
                  <i /> 200 Hours
                </span>
                <span className="sbros-nc-chip sbros-nc-chip--left">
                  <i /> Certified Course
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY LEARN NEXT.JS
      ===================================================== */}
      <section className="sbros-nc-section">
        <div className="container">
          <div className="sbros-nc-heading">
            <SectionLabel text="Why Next.js" />

            <h2>Why Learn Full Stack Development in Next.js?</h2>

            <p>
              Next.js is a modern framework used to build fast and
              responsive web applications. Learning Next.js along with
              frontend and backend technologies helps you understand the
              complete web development process.
            </p>

            <p>
              At SBros Tech, you will learn these technologies through
              structured lessons and practical training.
            </p>
          </div>

          <div className="sbros-nc-grid">
            {benefits.map((item) => (
              <article className="sbros-nc-benefit" key={item.title}>
                <div className="sbros-nc-icon">
                  <i className={`fa-solid ${item.icon}`} />
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO CAN JOIN + PREREQUISITES
      ===================================================== */}
      <section className="sbros-nc-section sbros-nc-section--soft">
        <div className="container">
          <div className="sbros-nc-grid sbros-nc-grid--2">
            <div className="sbros-nc-panel">
              <SectionLabel text="Who Can Join" left />

              <div className="sbros-nc-panel__heading">
                <i className="fa-solid fa-users" />
                <h2>Who Should Join This Full Stack Development Course?</h2>
              </div>

              <p className="sbros-nc-panel__intro">
                This Next.js training course is suitable for students and
                learners who want to develop their web development skills.
              </p>

              <p className="sbros-nc-panel__lead">
                You can join this course if you are:
              </p>

              <ul className="sbros-nc-checklist">
                {audience.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sbros-nc-panel">
              <SectionLabel text="Prerequisites" left />

              <div className="sbros-nc-panel__heading">
                <i className="fa-solid fa-clipboard-list" />
                <h2>Prerequisites for Next.js Training</h2>
              </div>

              <p className="sbros-nc-panel__intro">
                You do not need advanced programming knowledge to start
                learning. However, having a basic understanding of
                computers and web technologies will help you follow the
                lessons.
              </p>

              <p className="sbros-nc-panel__lead">
                Before joining, you should have:
              </p>

              <ul className="sbros-nc-checklist">
                {prerequisites.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CURRICULUM
      ===================================================== */}
      <section className="sbros-nc-section">
        <div className="container">
          <div className="sbros-nc-heading">
            <SectionLabel text="What You Will Learn" />

            <h2>Full Stack Development Course Curriculum</h2>

            <p>
              Our 200-hour course covers the important areas of modern
              full stack development. You will learn each topic step by
              step, from programming fundamentals to building complete
              applications.
            </p>
          </div>

          <div className="sbros-nc-grid">
            {curriculum.map((item) => (
              <article className="sbros-nc-module" key={item.no}>
                <span className="sbros-nc-module__number">{item.no}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TECHNOLOGIES + OUTCOMES
      ===================================================== */}
      <section className="sbros-nc-section sbros-nc-section--soft">
        <div className="container">
          <div className="sbros-nc-grid sbros-nc-grid--2">
            <div className="sbros-nc-panel">
              <SectionLabel text="Tech Stack" left />

              <div className="sbros-nc-panel__heading">
                <i className="fa-solid fa-laptop-code" />
                <h2>Technologies You Will Learn</h2>
              </div>

              <p className="sbros-nc-panel__intro">
                During the course, you will work with the following
                technologies and tools:
              </p>

              <div className="sbros-nc-tech-list">
                {technologies.map((tech) => (
                  <span key={tech}>
                    <i className="fa-solid fa-check" />
                    {tech}
                  </span>
                ))}
              </div>

              <p className="sbros-nc-panel__note">
                These technologies help you understand different parts of
                modern web application development.
              </p>
            </div>

            <div className="sbros-nc-panel">
              <SectionLabel text="Course Outcome" left />

              <div className="sbros-nc-panel__heading">
                <i className="fa-solid fa-bullseye" />
                <h2>What Will You Achieve After This Course?</h2>
              </div>

              <p className="sbros-nc-panel__intro">
                After completing the training, you will have practical
                knowledge of the main areas of full stack development.
              </p>

              <p className="sbros-nc-panel__lead">You will learn to:</p>

              <ul className="sbros-nc-checklist">
                {outcomes.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          SCHEDULE
      ===================================================== */}
      <section className="sbros-nc-section">
        <div className="container">
          <div className="sbros-nc-heading">
            <SectionLabel text="Batches" />

            <h2>Flexible Training Schedule</h2>

            <p>
              We offer weekday and weekend batches to help students choose
              a schedule that suits their availability.
            </p>
          </div>

          <div className="sbros-nc-grid sbros-nc-grid--2 sbros-nc-grid--narrow">
            {schedules.map((card) => (
              <article className="sbros-nc-info-card" key={card.title}>
                <div className="sbros-nc-info-card__head">
                  <span>
                    <i className={card.icon} />
                  </span>
                  <h3>{card.title}</h3>
                </div>

                <ul>
                  {card.rows.map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <strong>{row.value}</strong>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <p className="sbros-nc-duration">
            <i className="fa-regular fa-calendar" />
            Course Duration: 20 weeks for either schedule.
          </p>
        </div>
      </section>

      {/* =====================================================
          ASSESSMENT & CERTIFICATION
      ===================================================== */}
      <section className="sbros-nc-section sbros-nc-section--soft">
        <div className="container">
          <div className="sbros-nc-heading">
            <SectionLabel text="Evaluation" />

            <h2>Assessment and Certification</h2>

            <p>
              The course includes written and practical assessments to
              evaluate your understanding of the topics covered during
              training.
            </p>
          </div>

          <div className="sbros-nc-grid sbros-nc-grid--2 sbros-nc-grid--narrow">
            <article className="sbros-nc-info-card">
              <div className="sbros-nc-info-card__head">
                <span>
                  <i className="fa-solid fa-clipboard-check" />
                </span>
                <h3>Assessment Details</h3>
              </div>

              <ul>
                {assessment.map((row) => (
                  <li key={row.label}>
                    <span>{row.label}</span>
                    <strong>{row.value}</strong>
                  </li>
                ))}
              </ul>
            </article>

            <article className="sbros-nc-info-card sbros-nc-info-card--cert">
              <div className="sbros-nc-info-card__head">
                <span>
                  <i className="fa-solid fa-award" />
                </span>
                <h3>Course Certification</h3>
              </div>

              <p className="sbros-nc-info-card__text">
                Students who successfully complete the course will receive
                a{" "}
                <strong>Full Stack Development in Next.js Certificate</strong>{" "}
                from SBros Tech Pvt. Ltd.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          COURSE INFORMATION + FEES
      ===================================================== */}
      <section className="sbros-nc-section">
        <div className="container">
          <div className="sbros-nc-bottom">
            <div className="sbros-nc-panel">
              <SectionLabel text="Course Details" left />

              <div className="sbros-nc-panel__heading">
                <i className="fa-solid fa-circle-info" />
                <h2>Full Stack Development Course Information</h2>
              </div>

              <p className="sbros-nc-panel__intro">
                Here are the important details about the training
                programme.
              </p>

              <ul className="sbros-nc-detail-list">
                {courseInfo.map((row) => (
                  <li key={row.label}>
                    <strong>{row.label}</strong>
                    <span>{row.value}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sbros-nc-fee">
              <SectionLabel text="Course Fees" light left />

              <h2>Full Stack Development Course Fees</h2>

              <h3 className="sbros-nc-fee__price">Course Fee – ₹28,000</h3>

              <p>
                The total course fee is ₹28,000 for 200 hours of training.
              </p>

              <p className="sbros-nc-fee__lead">The course includes:</p>

              <ul>
                {feeIncludes.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check" />
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/training-services#form1"
                className="sbros-nc-btn sbros-nc-btn--white"
              >
                Enroll Now
                <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          TRAINING LOCATION
      ===================================================== */}
      <section className="sbros-nc-section sbros-nc-section--soft">
        <div className="container">
          <div className="sbros-nc-location">
            <div className="sbros-nc-location__main">
              <SectionLabel text="Training Venue" left />

              <h2>Training Location – SBros Tech, Kanyakumari</h2>

              <p>
                Join our classroom training programme at SBros Tech Pvt.
                Ltd. and learn full stack development through structured
                lessons and practical sessions.
              </p>

              <h3>Training Centre Address:</h3>

              <address>
                SBros Tech Pvt. Ltd.
                <br />
                No. 15/25, Madavilagam,
                <br />
                Kandanvilai Post,
                <br />
                Kanniyakumari District,
                <br />
                Tamil Nadu – PIN 629810.
              </address>
            </div>

            <div className="sbros-nc-location__contact">
              <a href="mailto:info@sbrostech.com">
                <i className="fa-regular fa-envelope" />
                Email: info@sbrostech.com
              </a>

              <a
                href="https://sbrostech.com/"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fa-solid fa-globe" />
                www.sbrostech.com
              </a>

              <div className="sbros-nc-location__actions">
                <Link href="/contact-us" className="sbros-nc-btn">
                  Contact Us
                  <i className="fa-solid fa-arrow-right" />
                </Link>

               
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ENQUIRY CTA
      ===================================================== */}
      <section className="sbros-nc-cta" id="nextjs-enquiry">
        <div className="container">
          <div className="sbros-nc-cta__box">
            <div className="sbros-nc-cta__text">
              <SectionLabel text="Start Your Journey" light left />

              <h2>Ready to Become a Full Stack Developer?</h2>

              <p>
                Interested in learning Next.js and modern web development?
                Join the Full Stack Development in Next.js Training at
                SBros Tech.
              </p>

              <p>
                Contact our team to know more about course details,
                available batches, counselling and admission guidance. We
                can help you understand the course before you get started.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="sbros-nc-btn sbros-nc-btn--white"
            >
              Enquire Now
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>

      {/* =====================================================
          HIGHLIGHTS
      ===================================================== */}
      <section className="sbros-nc-section sbros-nc-section--tight">
        <div className="container">
          <div className="sbros-nc-heading">
            <SectionLabel text="Highlights" />

            <h2>Full Stack Development Course Highlights</h2>
          </div>

          <ul className="sbros-nc-highlights">
            {highlights.map((item) => (
              <li key={item}>
                <i className="fa-solid fa-circle-check" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* =====================================================
          RELATED SERVICES
      ===================================================== */}
      <section className="sbros-nc-section sbros-nc-section--soft">
        <div className="container">
          <div className="sbros-nc-heading">
            <SectionLabel text="Our Services" />

            <h2>Related Services at SBros Tech</h2>

            <p>
              Explore other services and training opportunities available
              at SBros Tech.
            </p>
          </div>

          <ul className="sbros-nc-services">
            {relatedServices.map((service) => (
              <li key={service.text}>
                <i className={service.icon} />
                {service.text}
              </li>
            ))}
          </ul>

          <div className="sbros-nc-services__action">
            {/* NOTE: confirm this link matches your services page URL */}
            <Link href="/services" className="sbros-nc-btn">
              Explore Our Services
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default NextJsCourse;