"use client";

import React from "react";
import Link from "next/link";


/* =========================================================
   DATA
========================================================= */

const heroFacts = [
  { icon: "fa-regular fa-clock", text: "200 Hours Training" },
  { icon: "fa-solid fa-layer-group", text: "6 Learning Modules" },
  { icon: "fa-solid fa-bullseye", text: "Enterprise-Ready Skills" },
  { icon: "fa-solid fa-certificate", text: "Course Certification" },
];

const benefits = [
  {
    icon: "fa-chart-line",
    title: "Strong Industry Demand",
    text: "Java is used across different industries for application development. Learning Java development can help you prepare for various software development opportunities.",
  },
  {
    icon: "fa-code",
    title: "Powerful Programming Skills",
    text: "Learn Java programming and understand how to develop scalable applications using modern development technologies.",
  },
  {
    icon: "fa-leaf",
    title: "Spring Boot Development",
    text: "Understand how to build secure and maintainable backend applications using the Spring Boot framework.",
  },
  {
    icon: "fa-building",
    title: "Enterprise Application Development",
    text: "Learn the technologies and concepts used to develop large-scale applications and business systems.",
  },
  {
    icon: "fa-trophy",
    title: "Better Career Opportunities",
    text: "Develop practical full stack development skills and prepare yourself for Java developer and full stack developer roles.",
  },
  {
    icon: "fa-rocket",
    title: "Modern Frontend and Backend Development",
    text: "Learn to combine Java backend development with React and Next.js frontend technologies to build complete web applications.",
  },
];

const audiences = [
  "A beginner interested in learning programming.",
  "An aspiring web developer.",
  "A college student or graduate.",
  "An IT professional looking to improve your technical skills.",
  "A frontend developer interested in learning backend development.",
  "A backend developer who wants to expand into full stack development.",
];

const prerequisites = [
  "Basic computer knowledge.",
  "Familiarity with Core Java concepts.",
  "An understanding of Object-Oriented Programming (OOP).",
  "Basic knowledge of HTML, CSS and JavaScript.",
  "An interest in learning and practising programming.",
];

const modules = [
  {
    no: "01",
    title: "Core Java Fundamentals",
    text: "Start with the basics of Java programming. Learn object-oriented programming concepts, collections, exception handling and multithreading. These topics will help you build a strong foundation in Java development.",
  },
  {
    no: "02",
    title: "Advanced Java Concepts",
    text: "Move on to advanced Java topics, including JDBC, Servlets and JSP. You will also learn design patterns and enterprise Java concepts used in application development.",
  },
  {
    no: "03",
    title: "Spring Boot Framework",
    text: "Learn how to develop backend applications using Spring Boot. Understand Spring Core, Spring MVC, Spring Security, Spring Data JPA, FAST APIs and microservices.",
  },
  {
    no: "04",
    title: "PostgreSQL Database",
    text: "Understand how databases are designed and managed using PostgreSQL. Learn SQL queries, stored procedures and database optimisation.",
  },
  {
    no: "05",
    title: "Frontend Development with Next.js",
    text: "Learn React fundamentals and modern frontend development using Next.js. Understand TypeScript and modern UI development to build web application interfaces.",
  },
  {
    no: "06",
    title: "Full Stack Application Integration",
    text: "Learn how to connect frontend and backend applications. Understand application deployment, testing and real-world project development.",
  },
];

const technologies = [
  "Java 17+",
  "Spring Boot",
  "PostgreSQL",
  "React.js",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Maven",
  "Git",
  "Docker",
  "AWS Basics",
  "REST APIs",
];

const outcomes = [
  "Understand Core Java and object-oriented programming.",
  "Develop backend applications using Java and Spring Boot.",
  "Work with databases using SQL and ORM tools.",
  "Build and deploy full stack applications.",
  "Understand REST APIs and web services.",
  "Create portfolio projects to showcase your development skills.",
  "Prepare for developer roles and technical interviews.",
];

const scheduleCards = [
  {
    icon: "fa-regular fa-calendar-days",
    title: "Weekday Batch",
    intro: "",
    rows: [
      { label: "Training Days", value: "Monday to Friday" },
      { label: "Daily Training", value: "2 hours" },
      { label: "Weekly Training", value: "10 hours" },
      { label: "Total Course Duration", value: "20 weeks" },
    ],
  },
  {
    icon: "fa-solid fa-calendar-check",
    title: "Weekend Batch",
    intro: "",
    rows: [
      { label: "Training Days", value: "Saturday and Sunday" },
      { label: "Daily Training", value: "5 hours" },
      { label: "Weekly Training", value: "10 hours" },
      { label: "Total Course Duration", value: "20 weeks" },
    ],
  },
  {
    icon: "fa-solid fa-clipboard-check",
    title: "Course Assessment",
    intro:
      "Your learning progress is evaluated through written and practical assessments.",
    rows: [
      { label: "Written Assessment", value: "2 hours" },
      { label: "Practical Project Assessment", value: "6 hours" },
      { label: "Minimum Attendance", value: "75%" },
    ],
  },
];

const feeDetails = [
  { icon: "fa-regular fa-clock", label: "Course Duration", value: "200 Hours" },
  { icon: "fa-solid fa-users", label: "Batch Size", value: "Maximum 15 Students" },
  { icon: "fa-solid fa-signal", label: "Skill Level", value: "Beginner to Pro" },
  { icon: "fa-solid fa-award", label: "Certification", value: "On Successful Completion" },
];

const highlights = [
  "Java Programming and Spring Boot",
  "Next.js Frontend Development",
  "Six Comprehensive Learning Modules",
  "Enterprise Application Projects",
  "Expert Trainers",
  "Interview Preparation",
  "Placement Assistance",
  "Learning Support",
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
    className={`sbros-jc-label${light ? " sbros-jc-label--light" : ""}${
      left ? " sbros-jc-label--left" : ""
    }`}
  >
    {text}
  </span>
);

/* =========================================================
   COMPONENT
========================================================= */

const JavaCourse = () => {
  return (
    <div className="sbros-jc">
      {/* =====================================================
          HERO
      ===================================================== */}
      <section className="sbros-jc-hero">
        <div className="container">
          <div className="sbros-jc-hero__grid">
            <div className="sbros-jc-hero__content">
              <SectionLabel text="Full Stack Training" left />

              <h1>Full Stack Development in Java Training</h1>

              <p className="sbros-jc-hero__description">
                Learn how to build modern web applications with our Full
                Stack Development in Java Training at SBros Tech. This
                course helps you understand both frontend and backend
                development using Java, Spring Boot, React and Next.js.
              </p>

              <p className="sbros-jc-hero__description">
                With 200 hours of classroom training, you will learn
                programming fundamentals, database management, backend
                development and frontend technologies. You will also work
                on practical projects to understand how complete web
                applications are developed.
              </p>

              <ul className="sbros-jc-hero__facts">
                {heroFacts.map((fact) => (
                  <li key={fact.text}>
                    <i className={fact.icon} />
                    {fact.text}
                  </li>
                ))}
              </ul>

              <div className="sbros-jc-hero__actions">
                <Link
                  href="/training-services#form1"
                  className="sbros-jc-btn"
                >
                  Enroll Now – ₹28,000
                  <i className="fa-solid fa-arrow-right" />
                </Link>

                
              </div>
            </div>

            <div className="sbros-jc-hero__visual">
              <div className="sbros-jc-hero__image">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/assets/images/sales.webp"
                  alt="Full Stack Development in Java training at SBros Tech"
                />
              </div>

              <div className="sbros-jc-tech-tag sbros-jc-tech-tag--java">
                <i className="fa-brands fa-java" />
                <span>Java</span>
              </div>

              <div className="sbros-jc-tech-tag sbros-jc-tech-tag--spring">
                <i className="fa-solid fa-leaf" />
                <span>Spring Boot</span>
              </div>

              <div className="sbros-jc-tech-tag sbros-jc-tech-tag--next">
                <i className="fa-solid fa-code" />
                <span>Next.js</span>
              </div>

              <div className="sbros-jc-tech-tag sbros-jc-tech-tag--db">
                <i className="fa-solid fa-database" />
                <span>Database</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY LEARN JAVA
      ===================================================== */}
      <section className="sbros-jc-section">
        <div className="container">
          <div className="sbros-jc-heading">
            <SectionLabel text="Why Java" />

            <h2>Why Learn Full Stack Development in Java?</h2>

            <p>
              Java is widely used for developing web applications and
              enterprise software. Learning Java with Spring Boot and
              modern frontend technologies helps you understand how to
              develop complete applications.
            </p>

            <p>
              Our Full Stack Development in Java course at SBros Tech
              covers the important technologies used in modern web
              development.
            </p>
          </div>

          <div className="sbros-jc-grid">
            {benefits.map((item) => (
              <article className="sbros-jc-benefit" key={item.title}>
                <div className="sbros-jc-icon">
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
      <section className="sbros-jc-section sbros-jc-section--soft">
        <div className="container">
          <div className="sbros-jc-grid sbros-jc-grid--2">
            <div className="sbros-jc-panel">
              <SectionLabel text="Who Can Join" left />

              <div className="sbros-jc-panel__heading">
                <i className="fa-solid fa-users" />
                <h2>Who Should Take This Full Stack Java Development Course?</h2>
              </div>

              <p className="sbros-jc-panel__intro">
                This course is suitable for beginners and learners who want
                to improve their programming and web development skills.
              </p>

              <p className="sbros-jc-panel__lead">
                You can join this course if you are:
              </p>

              <ul className="sbros-jc-checklist">
                {audiences.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sbros-jc-panel">
              <SectionLabel text="Prerequisites" left />

              <div className="sbros-jc-panel__heading">
                <i className="fa-solid fa-clipboard-list" />
                <h2>Prerequisites for Full Stack Development in Java</h2>
              </div>

              <p className="sbros-jc-panel__intro">
                You do not need advanced development experience to begin
                learning. However, having some basic knowledge will help
                you understand the course topics more easily.
              </p>

              <p className="sbros-jc-panel__lead">
                Before joining, you should have:
              </p>

              <ul className="sbros-jc-checklist">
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
      <section className="sbros-jc-section">
        <div className="container">
          <div className="sbros-jc-heading">
            <SectionLabel text="Learning Path" />

            <h2>Full Stack Development in Java Course Curriculum</h2>

            <p>
              Our Java Full Stack Development course includes six
              structured learning modules. Each module covers an important
              area of development, helping you understand how frontend,
              backend and database technologies work together.
            </p>
          </div>

          <div className="sbros-jc-grid">
            {modules.map((item) => (
              <article className="sbros-jc-module" key={item.no}>
                <span className="sbros-jc-module__number">{item.no}</span>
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
      <section className="sbros-jc-section sbros-jc-section--soft">
        <div className="container">
          <div className="sbros-jc-grid sbros-jc-grid--2">
            <div className="sbros-jc-panel">
              <SectionLabel text="Tech Stack" left />

              <div className="sbros-jc-panel__heading">
                <i className="fa-solid fa-laptop-code" />
                <h2>Technologies You Will Learn</h2>
              </div>

              <p className="sbros-jc-panel__intro">
                During the training, you will work with different
                technologies used in modern full stack development.
              </p>

              <p className="sbros-jc-panel__lead">Technologies Covered:</p>

              <div className="sbros-jc-tech-list">
                {technologies.map((tech) => (
                  <span key={tech}>
                    <i className="fa-solid fa-check" />
                    {tech}
                  </span>
                ))}
              </div>

              <p className="sbros-jc-panel__note">
                These technologies will help you understand the different
                stages of full stack application development.
              </p>
            </div>

            <div className="sbros-jc-panel">
              <SectionLabel text="Course Outcome" left />

              <div className="sbros-jc-panel__heading">
                <i className="fa-solid fa-bullseye" />
                <h2>What Will You Achieve After This Java Training?</h2>
              </div>

              <p className="sbros-jc-panel__intro">
                After completing the course, you will have practical
                knowledge of Java programming and full stack web
                development.
              </p>

              <p className="sbros-jc-panel__lead">You will learn to:</p>

              <ul className="sbros-jc-checklist">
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
          SCHEDULE, ASSESSMENT & CERTIFICATION
      ===================================================== */}
      <section className="sbros-jc-section">
        <div className="container">
          <div className="sbros-jc-heading">
            <SectionLabel text="Plan Your Learning" />

            <h2>Flexible Training Schedule and Certification</h2>

            <p>
              At SBros Tech, we offer weekday and weekend training
              schedules. You can select a batch based on your
              availability.
            </p>
          </div>

          <div className="sbros-jc-grid sbros-jc-grid--4">
            {scheduleCards.map((card) => (
              <article className="sbros-jc-info-card" key={card.title}>
                <div className="sbros-jc-info-card__head">
                  <span>
                    <i className={card.icon} />
                  </span>
                  <h3>{card.title}</h3>
                </div>

                {card.intro && (
                  <p className="sbros-jc-info-card__intro">{card.intro}</p>
                )}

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

            <article className="sbros-jc-info-card sbros-jc-info-card--cert">
              <div className="sbros-jc-info-card__head">
                <span>
                  <i className="fa-solid fa-award" />
                </span>
                <h3>Course Certification</h3>
              </div>

              <p className="sbros-jc-info-card__text">
                Students who successfully complete the course and meet the
                assessment requirements will receive a{" "}
                <strong>Full Stack Development in Java Certificate</strong>{" "}
                from SBros Tech Pvt. Ltd.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* =====================================================
          COURSE INFORMATION + FEES
      ===================================================== */}
      <section className="sbros-jc-section sbros-jc-section--soft">
        <div className="container">
          <div className="sbros-jc-bottom">
            <div className="sbros-jc-panel">
              <SectionLabel text="Course Details" left />

              <div className="sbros-jc-panel__heading">
                <i className="fa-solid fa-circle-info" />
                <h2>Full Stack Java Course Information</h2>
              </div>

              <p className="sbros-jc-panel__intro">
                Here are the important details about the training
                programme.
              </p>

              <div className="sbros-jc-detail">
                <h3>Course Materials</h3>
                <p>
                  Study materials, code samples and project resources are
                  provided to support your learning.
                </p>
              </div>

              <div className="sbros-jc-detail">
                <h3>Language of Instruction</h3>
                <p>
                  Training is conducted in English. Tamil language support
                  is available upon request.
                </p>
              </div>

              <div className="sbros-jc-detail">
                <h3>Training Mode</h3>
                <p>
                  Classroom-based training with a maximum of 15 students
                  per batch.
                </p>
              </div>

              <div className="sbros-jc-detail">
                <h3>Training Location</h3>
                <p>Join the training programme at SBros Tech Pvt. Ltd.</p>

                <p className="sbros-jc-detail__address-title">Address:</p>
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

              <div className="sbros-jc-contact">
                <a href="mailto:info@sbrostech.com">
                  <i className="fa-regular fa-envelope" />
                  Email: info@sbrostech.com
                </a>
                <a
                  href="https://wa.me/918667052911"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fa-brands fa-whatsapp" />
                  WhatsApp: +91 8667 052911
                </a>
                <a href="tel:+914651239543">
                  <i className="fa-solid fa-phone" />
                  Phone: +91 4651 239543
                </a>
              </div>
            </div>

            <div className="sbros-jc-fee">
              <SectionLabel text="Course Fees" light left />

              <h2>Full Stack Development in Java Course Fees</h2>

              <h3 className="sbros-jc-fee__price">Course Fee – ₹28,000</h3>

              <p>
                The complete 200-hour Full Stack Development in Java
                training programme is available for ₹28,000.
              </p>

              <p className="sbros-jc-fee__lead">Course Details:</p>

              {feeDetails.map((line) => (
                <div className="sbros-jc-fee__line" key={line.label}>
                  <span>
                    <i className={line.icon} /> {line.label}
                  </span>
                  <strong>{line.value}</strong>
                </div>
              ))}

              <Link
                href="/training-services#form1"
                className="sbros-jc-btn sbros-jc-btn--white"
              >
                Enroll Now
                <i className="fa-solid fa-arrow-right" />
              </Link>

              <p className="sbros-jc-fee__note">
                Contact our team to know more about payment options,
                upcoming batch dates and enrolment confirmation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          HIGHLIGHTS
      ===================================================== */}
      <section className="sbros-jc-section">
        <div className="container">
          <div className="sbros-jc-heading">
            <SectionLabel text="Highlights" />

            <h2>Full Stack Java Development Course Highlights</h2>

            <p>
              Our training programme covers the important areas of Java and
              modern web development.
            </p>
          </div>

          <ul className="sbros-jc-highlights">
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
          ENQUIRY CTA
      ===================================================== */}
      <section className="sbros-jc-cta" id="java-enquiry">
        <div className="container">
          <div className="sbros-jc-cta__box">
            <div className="sbros-jc-cta__text">
              <SectionLabel text="Start Your Journey" light left />

              <h2>Ready to Build Your Future with Java?</h2>

              <p>
                Contact SBros Tech to discuss course details, batch
                availability and the right learning path for you.
              </p>
            </div>

            <Link href="/contact-us" className="sbros-jc-btn sbros-jc-btn--white">
              Enquire Now
              <i className="fa-solid fa-arrow-right" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JavaCourse;