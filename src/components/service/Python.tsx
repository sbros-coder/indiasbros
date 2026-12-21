"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";


/* =========================================================
   DATA
========================================================= */

const heroBadges = [
  { icon: "fa-light fa-clock", text: "200 Hours Training" },
  { icon: "fa-light fa-robot", text: "AI/ML Ready" },
  { icon: "fa-light fa-briefcase", text: "Portfolio Projects" },
  { icon: "fa-light fa-certificate", text: "Certified Course" },
  { icon: "fa-light fa-rocket", text: "Job Placement Support" },
];

const whyLearn = [
  {
    icon: "fa-light fa-bolt",
    title: "Build Complete Applications Faster",
    text: "Python has a simple syntax and powerful libraries that make application development easier. Learn how to use Python to develop complete web applications.",
  },
  {
    icon: "fa-brands fa-python",
    title: "Explore the Power of Python",
    text: "Python is used in web development, artificial intelligence, machine learning and data science. Learn the fundamentals of this versatile programming language and explore its different applications.",
  },
  {
    icon: "fa-light fa-layer-group",
    title: "Learn Django Framework",
    text: "Understand how to develop web applications using Django. Learn about its built-in admin interface, ORM and security features.",
  },
  {
    icon: "fa-light fa-chart-line",
    title: "Improve Your Career Opportunities",
    text: "Develop practical Python programming and web development skills that can help you prepare for opportunities in software development.",
  },
  {
    icon: "fa-light fa-folder-open",
    title: "Build a Strong Project Portfolio",
    text: "Work on practical web development projects and build a portfolio that demonstrates your Python and Django development skills.",
  },
  {
    icon: "fa-light fa-crystal-ball",
    title: "Prepare for Emerging Technologies",
    text: "Python is widely used in AI and machine learning. Learning Python fundamentals gives you a foundation for exploring these growing technology areas.",
  },
];

const whoFor = [
  "Interested in Artificial Intelligence and Machine Learning.",
  "A higher secondary student, college student or graduate from any discipline.",
  "A software professional looking to expand your technical skills.",
  "A non-IT professional interested in moving into the technology field.",
  "An entrepreneur interested in building web applications.",
  "A freelancer who wants to offer full stack development services.",
];

const prerequisites = [
  "Basic computer knowledge.",
  "School-level mathematics knowledge, including logic and simple algebra. This is helpful but not mandatory.",
  "An interest in learning Python and artificial intelligence concepts.",
  "A personal laptop for practical training.",
  "A willingness to learn and practise programming.",
];

const modules = [
  {
    icon: "fa-light fa-sitemap",
    title: "Introduction to Full Stack Development",
    description:
      "Start by understanding how web applications work. Learn the difference between frontend, backend and full stack development.",
    topics: [
      "Understanding Web Architecture",
      "Frontend vs Backend vs Full Stack",
      "Development Environment Setup",
      "Version Control with Git and GitHub",
    ],
  },
  {
    icon: "fa-brands fa-python",
    title: "Python for Web Development",
    description:
      "Learn Python programming fundamentals and understand how to write and manage Python code.",
    topics: [
      "Python Fundamentals and Syntax",
      "Data Structures and Algorithms",
      "Object-Oriented Programming",
      "File Handling and Modules",
      "Error Handling and Debugging",
    ],
  },
  {
    icon: "fa-light fa-palette",
    title: "Frontend Fundamentals",
    description:
      "Understand how the frontend of a website is developed. Learn the basic technologies used to create web pages and responsive layouts.",
    topics: [
      "HTML5 and Semantic Markup",
      "CSS3 and Responsive Design",
      "JavaScript ES6+",
      "Bootstrap Framework",
      "DOM Manipulation and Events",
    ],
  },
  {
    icon: "fa-light fa-wrench",
    title: "Django Framework Essentials",
    description:
      "Learn how to build web applications using Django. Understand the framework structure and the important features used in backend development.",
    topics: [
      "Django Installation and Project Setup",
      "Models, Views and Templates (MVT)",
      "URL Routing and Views",
      "Django Admin Interface",
      "Forms and Validations",
      "User Authentication",
    ],
  },
  {
    icon: "fa-light fa-database",
    title: "Database and ORM",
    description:
      "Learn how databases work and understand how to manage application data using Django ORM.",
    topics: [
      "Database Design Principles",
      "Django ORM and Migrations",
      "CRUD Operations",
      "Complex Queries and Optimisation",
      "PostgreSQL/MySQL Integration",
    ],
  },
  {
    icon: "fa-light fa-building",
    title: "Building Functional Web Applications",
    description:
      "Apply your programming knowledge to develop different types of web applications. Understand how common website features are implemented.",
    topics: [
      "E-commerce Application",
      "Blog Platform Development",
      "Social Media Features",
      "Payment Gateway Integration",
      "Email and SMS Integration",
    ],
  },
  {
    icon: "fa-light fa-gears",
    title: "Django Advanced Concepts",
    description:
      "Move beyond the basics and learn advanced Django concepts used in application development.",
    topics: [
      "Class-Based Views",
      "Middleware and Signals",
      "Caching Strategies",
      "Security Best Practices",
      "Performance Optimisation",
    ],
  },
  {
    icon: "fa-light fa-plug",
    title: "RESTful APIs with Django REST Framework",
    description:
      "Understand how REST APIs work and learn to develop APIs using Django REST Framework.",
    topics: [
      "REST Architecture Principles",
      "Django REST Framework Setup",
      "Serializers and ViewSets",
      "API Authentication and Permissions",
      "API Documentation with Swagger",
    ],
  },
  {
    icon: "fa-light fa-arrows-left-right",
    title: "Frontend Integration",
    description:
      "Learn how to connect frontend applications with Django backend APIs. Understand how different technologies communicate within a web application.",
    topics: [
      "AJAX and Fetch API",
      "React.js Basics (Optional)",
      "Connecting Frontend with Django APIs",
      "Real-Time Features with WebSockets",
    ],
  },
  {
    icon: "fa-light fa-flask-vial",
    title: "Testing and Debugging Projects",
    description:
      "Learn how to test applications, identify errors and prepare projects for deployment.",
    topics: [
      "Unit Testing with Django",
      "Integration Testing",
      "Debugging Techniques",
      "Cloud Deployment using AWS/Heroku",
      "Final Project Presentation",
    ],
  },
];

const outcomes = [
  {
    title: "Full Stack Development Skills",
    text: "Understand how to develop complete web applications, from frontend interfaces to backend functionality.",
  },
  {
    title: "Python and Django Knowledge",
    text: "Develop a strong understanding of Python programming and the Django framework.",
  },
  {
    title: "Practical Project Experience",
    text: "Work on real-world application projects that you can showcase in your professional portfolio.",
  },
  {
    title: "Application Scalability Skills",
    text: "Understand how to prepare applications for deployment and production use.",
  },
  {
    title: "Problem-Solving Skills",
    text: "Learn how to structure applications, identify errors and understand security and performance optimisation.",
  },
  {
    title: "Career Development",
    text: "Build the technical foundation needed for web development roles, freelancing and developing your own applications.",
  },
];

const schedules = [
  {
    icon: "fa-light fa-sun-haze",
    title: "Weekday Batch",
    rows: [
      { label: "Training Days", value: "Monday to Friday" },
      { label: "Daily Timing", value: "2 hours per day" },
      { label: "Weekly Training", value: "10 hours" },
      { label: "Total Duration", value: "20 weeks" },
    ],
  },
  {
    icon: "fa-light fa-stars",
    title: "Weekend Batch",
    rows: [
      { label: "Training Days", value: "Saturday and Sunday" },
      { label: "Daily Timing", value: "5 hours per day" },
      { label: "Weekly Training", value: "10 hours" },
      { label: "Total Duration", value: "20 weeks" },
    ],
  },
];

const assessment = [
  {
    label: "Written Assessment",
    text: "2 hours to test your theoretical knowledge.",
  },
  {
    label: "Project Execution",
    text: "6 hours to demonstrate your practical development skills.",
  },
  {
    label: "Attendance Requirement",
    text: "Minimum 75% attendance is required for certification.",
  },
];

const extraInfo = [
  {
    icon: "fa-light fa-book-open",
    title: "Course Materials",
    text: "Comprehensive course materials will be provided to support your learning and practical development work.",
  },
  {
    icon: "fa-light fa-language",
    title: "Medium of Instruction",
    text: "Training is conducted in English. Tamil will also be used upon request.",
  },
  {
    icon: "fa-light fa-calendar-check",
    title: "Attendance Requirement",
    text: "Students must maintain a minimum of 75% attendance to qualify for certification.",
  },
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
    className={`sbros-cd-label${light ? " sbros-cd-label--light" : ""}${
      left ? " sbros-cd-label--left" : ""
    }`}
  >
    {text}
  </span>
);

/* =========================================================
   COMPONENT
========================================================= */

const PythonCourse = () => {
  const [openModule, setOpenModule] = useState<number | null>(0);

  const toggleModule = (index: number) => {
    setOpenModule(openModule === index ? null : index);
  };

  return (
    <>
      {/* =====================================================
          HERO  (IMAGE SPACE ON TOP RIGHT)
      ===================================================== */}
      <section className="sbros-cd-hero">
        <div className="container">
          <div className="row align-items-center">
            {/* ---------- Left content ---------- */}
            <div className="col-lg-7">
              <div className="sbros-cd-hero__content">
                <SectionLabel text="Python Training" left />

                <h1 className="sbros-cd-hero__title">
                  Full Stack Development in Python Training
                </h1>

                <p className="sbros-cd-hero__text">
                  Learn how to build complete web applications with our Full
                  Stack Development in Python Training at SBros Tech. This
                  course helps you understand frontend and backend development
                  using Python, Django and modern web technologies.
                </p>

                <p className="sbros-cd-hero__text">
                  With 200 hours of classroom training, you will learn Python
                  programming, database management, frontend development,
                  Django framework and REST APIs. You will also work on
                  practical projects to understand how real-world web
                  applications are developed.
                </p>

                <ul className="sbros-cd-hero__badges">
                  {heroBadges.map((b) => (
                    <li key={b.text}>
                      <i className={b.icon}></i>
                      {b.text}
                    </li>
                  ))}
                </ul>

                <div className="sbros-cd-hero__actions">
                  <Link
                    href="/training-services#form1"
                    className="sbros-cd-btn sbros-cd-btn--fill"
                  >
                    Enroll Now – ₹28,000
                  </Link>

                  {/* <a
                    href="/assets/brochure/python-fullstack.pdf"
                    className="sbros-cd-btn sbros-cd-btn--outline"
                    download
                  >
                    <i className="fa-light fa-file-arrow-down"></i>
                    Download Brochure
                  </a> */}
                </div>
              </div>
            </div>

            {/* ---------- Right image space ---------- */}
            <div className="col-lg-5">
              <div className="sbros-cd-hero__image">
                {/*
                  IMAGE SPACE:
                  Put your course image in /public/assets/images/course/
                  and change the src below. Recommended size: 800 x 600 px
                */}
                <Image
                  src="/assets/images/us.webp"
                  alt="Full Stack Development in Python training at SBros Tech"
                  fill
                  priority
                  sizes="(max-width: 991px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY LEARN
      ===================================================== */}
      <section className="sbros-cd-section sbros-cd-section--white">
        <div className="container">
          <div className="sbros-cd-heading">
            <SectionLabel text="Why Python" />

            <h2 className="sbros-cd-heading__title">
              Why Learn Full Stack Development in Python?
            </h2>

            <p>
              Python is one of the popular programming languages used in web
              development, artificial intelligence and data science. Learning
              Python with Django helps you understand how to build complete
              web applications.
            </p>

            <p>
              Our Full Stack Development in Python course covers the
              important technologies and concepts needed for modern
              application development.
            </p>
          </div>

          <div className="sbros-cd-grid">
            {whyLearn.map((item) => (
              <div key={item.title} className="sbros-cd-why">
                <div className="sbros-cd-why__icon">
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHO SHOULD JOIN + PREREQUISITES
      ===================================================== */}
      <section className="sbros-cd-section sbros-cd-section--light">
        <div className="container">
          <div className="sbros-cd-grid sbros-cd-grid--2">
            <div className="sbros-cd-panel">
              <SectionLabel text="Who Can Join" left />

              <div className="sbros-cd-panel__head">
                <span className="sbros-cd-panel__icon">
                  <i className="fa-light fa-users"></i>
                </span>
                <h2>Who Should Join This Full Stack Python Course?</h2>
              </div>

              <p className="sbros-cd-panel__intro">
                This course is suitable for beginners, students and
                professionals who want to learn Python and full stack web
                development.
              </p>

              <p className="sbros-cd-panel__lead">
                You can join this course if you are:
              </p>

              <ul className="sbros-cd-check">
                {whoFor.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="sbros-cd-panel">
              <SectionLabel text="Prerequisites" left />

              <div className="sbros-cd-panel__head">
                <span className="sbros-cd-panel__icon">
                  <i className="fa-light fa-clipboard-list"></i>
                </span>
                <h2>Prerequisites for Full Stack Development in Python</h2>
              </div>

              <p className="sbros-cd-panel__intro">
                You do not need previous programming experience to join this
                course. We start with the basics and help you understand
                Python step by step.
              </p>

              <p className="sbros-cd-panel__lead">
                Before joining, you should have:
              </p>

              <ul className="sbros-cd-check">
                {prerequisites.map((item) => (
                  <li key={item}>
                    <i className="fa-solid fa-circle-check"></i>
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
      <section className="sbros-cd-section sbros-cd-section--white">
        <div className="container">
          <div className="sbros-cd-heading">
            <SectionLabel text="Syllabus" />

            <h2 className="sbros-cd-heading__title">
              Full Stack Development in Python Course Curriculum
            </h2>

            <p>
              Our Python Full Stack Development course includes 10 structured
              learning modules. You will start with the fundamentals and
              gradually learn how to develop, test and deploy complete web
              applications.
            </p>
          </div>

          <div className="row justify-content-center">
            <div className="col-xl-10">
              <div className="sbros-cd-accordion">
                {modules.map((mod, index) => (
                  <div
                    key={mod.title}
                    className={`sbros-cd-accordion__item ${
                      openModule === index ? "open" : ""
                    }`}
                  >
                    <h3 className="sbros-cd-accordion__heading">
                      <button
                        type="button"
                        className="sbros-cd-accordion__head"
                        onClick={() => toggleModule(index)}
                        aria-expanded={openModule === index}
                        aria-controls={`module-panel-${index}`}
                      >
                        <span className="sbros-cd-accordion__no">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        <span className="sbros-cd-accordion__icon">
                          <i className={mod.icon}></i>
                        </span>

                        <span className="sbros-cd-accordion__title">
                          <small>Module {index + 1}</small>
                          {mod.title}
                        </span>

                        <i className="fa-light fa-chevron-down sbros-cd-accordion__arrow"></i>
                      </button>
                    </h3>

                    <div
                      id={`module-panel-${index}`}
                      className="sbros-cd-accordion__body"
                    >
                      <div className="sbros-cd-accordion__inner">
                        <p>{mod.description}</p>

                        <h4>Topics Covered:</h4>

                        <ul>
                          {mod.topics.map((topic) => (
                            <li key={topic}>
                              <i className="fa-light fa-angle-right"></i>
                              {topic}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          OUTCOMES
      ===================================================== */}
      <section className="sbros-cd-outcomes">
        <div className="container">
          <div className="sbros-cd-heading sbros-cd-heading--light">
            <SectionLabel text="Course Outcome" light />

            <h2 className="sbros-cd-heading__title">
              What Will You Learn After Completing This Course?
            </h2>

            <p>
              After completing the Full Stack Development in Python course,
              you will have practical knowledge of frontend and backend
              development.
            </p>
          </div>

          <div className="sbros-cd-grid">
            {outcomes.map((item, index) => (
              <div key={item.title} className="sbros-cd-outcome">
                <span className="sbros-cd-outcome__no">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          SCHEDULE
      ===================================================== */}
      <section className="sbros-cd-section sbros-cd-section--white">
        <div className="container">
          <div className="sbros-cd-heading">
            <SectionLabel text="Batches" />

            <h2 className="sbros-cd-heading__title">
              Full Stack Python Training Schedule Options
            </h2>

            <p>
              Choose a training schedule that suits your availability. We
              offer weekday and weekend batches for students.
            </p>
          </div>

          <div className="sbros-cd-grid sbros-cd-grid--2 sbros-cd-grid--narrow">
            {schedules.map((s) => (
              <div key={s.title} className="sbros-cd-schedule">
                <div className="sbros-cd-schedule__head">
                  <span>
                    <i className={s.icon}></i>
                  </span>
                  <h3>{s.title}</h3>
                </div>

                <ul>
                  {s.rows.map((row) => (
                    <li key={row.label}>
                      <span>{row.label}</span>
                      <strong>{row.value}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          ASSESSMENT & CERTIFICATION
      ===================================================== */}
      <section className="sbros-cd-section sbros-cd-section--light">
        <div className="container">
          <div className="sbros-cd-heading">
            <SectionLabel text="Evaluation" />

            <h2 className="sbros-cd-heading__title">
              Assessment and Certification
            </h2>

            <p>
              The course includes written and practical assessments to
              evaluate your understanding of Python programming and full
              stack development.
            </p>
          </div>

          <div className="sbros-cd-grid sbros-cd-grid--2">
            <div className="sbros-cd-panel">
              <div className="sbros-cd-panel__head">
                <span className="sbros-cd-panel__icon">
                  <i className="fa-light fa-pen-ruler"></i>
                </span>
                <h3>Assessment Structure</h3>
              </div>

              <ul className="sbros-cd-check">
                {assessment.map((item) => (
                  <li key={item.label}>
                    <i className="fa-solid fa-circle-check"></i>
                    <span>
                      <strong>{item.label}:</strong> {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sbros-cd-panel sbros-cd-panel--cert">
              <div className="sbros-cd-panel__head">
                <span className="sbros-cd-panel__icon">
                  <i className="fa-light fa-award"></i>
                </span>
                <h3>Course Certification</h3>
              </div>

              <p>
                Students who successfully complete the course and assessment
                will receive a{" "}
                <strong>Full Stack Development in Python Certificate</strong>{" "}
                endorsed by SBros Tech Pvt. Ltd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          ADDITIONAL INFO
      ===================================================== */}
      <section className="sbros-cd-section sbros-cd-section--white">
        <div className="container">
          <div className="sbros-cd-heading">
            <SectionLabel text="Good To Know" />

            <h2 className="sbros-cd-heading__title">
              Additional Information About the Python Training Course
            </h2>
          </div>

          <div className="sbros-cd-grid">
            {extraInfo.map((item) => (
              <div key={item.title} className="sbros-cd-info">
                <div className="sbros-cd-info__icon">
                  <i className={item.icon}></i>
                </div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          TRAINING LOCATION
      ===================================================== */}
      <section className="sbros-cd-venue">
        <div className="container">
          <div className="sbros-cd-venue__box">
            <span className="sbros-cd-venue__icon">
              <i className="fa-light fa-location-dot"></i>
            </span>

            <div>
              <SectionLabel text="Training Venue" left />

              <h2>Training Location – SBros Tech, Kanyakumari</h2>

              <p>
                Join our Full Stack Development in Python classroom training
                at SBros Tech Pvt. Ltd.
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
          </div>
        </div>
      </section>

      {/* =====================================================
          ENROLL CTA
      ===================================================== */}
      <section className="sbros-cd-cta">
        <div className="container">
          <div className="sbros-cd-cta__box">
            <div className="sbros-cd-cta__text">
              <SectionLabel text="Enroll Now" light left />

              <h2>Ready to Become a Python Full Stack Developer?</h2>

              <p>
                Start learning Python and Django with SBros Tech. Our
                200-hour Full Stack Development in Python course covers
                programming fundamentals, frontend development, backend
                development, databases and practical application
                development.
              </p>

              <p>
                Build your development knowledge, work on portfolio projects
                and prepare for your next step in the technology field.
              </p>

              <p>
                Join our training programme and start your Python
                development journey.
              </p>
            </div>

            <Link
              href="/training-services#form1"
              className="sbros-cd-btn sbros-cd-btn--white"
            >
              Enroll Now – ₹28,000
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default PythonCourse;