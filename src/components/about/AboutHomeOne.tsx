"use client";

import React from "react";
import Link from "next/link";


const faqGroups = [
  {
    category: "ABOUT SBROS TECH",
    questions: [
      {
        question: "How can I find the right technology solutions for my business?",
        answer: (
          <>
            Every business has different technology needs. Our team at SBros Tech
            can understand your requirements and help you identify suitable
            solutions.{" "}
            <Link href="/contact-us" className="sbros-faq-link">
              Contact
            </Link>{" "}
            our team to discuss your business needs.
          </>
        ),
      },
      {
        question: "What services does SBros Tech offer?",
        answer:
          "SBros Tech offers ERP software solutions, software development, website development, digital marketing, graphic design, network and security systems, and training services.",
      },
      {
        question: "Where does SBros Tech provide its services?",
        answer:
          "SBros Tech serves businesses in Nagercoil, Kanyakumari and beyond, providing IT and digital solutions based on their requirements.",
      },
    ],
  },
  {
    category: "IT AND DIGITAL SERVICES",
    questions: [
      {
        question: "Does SBros Tech provide software and website development services?",
        answer: (
          <>
            Yes. We develop business software and professional websites designed
            to meet specific business requirements and improve digital
            operations.{" "}
            <Link href="/contact-us" className="sbros-faq-link">
              Contact
            </Link>{" "}
            our team.
          </>
        ),
      },
      {
        question: "Does SBros Tech provide ERP software solutions?",
        answer:
          "Yes. We provide ERP software solutions to help businesses manage their operations, organise business processes and improve overall efficiency.",
      },
      {
        question: "Can SBros Tech help improve my business&apos;s online presence?",
        answer:
          "Yes. Our digital marketing services, including SEO, Social Media Marketing (SMM) and Search Engine Marketing (SEM), help businesses improve online visibility and reach their target audience.",
      },
    ],
  },
  {
    category: "PROJECTS AND BUSINESS SUPPORT",
    questions: [
      {
        question: "How can I start a project with SBros Tech?",
        answer: (
          <>
            You can{" "}
            <Link href="/contact-us" className="sbros-faq-link">
              contact
            </Link>{" "}
            our team through the website contact form, phone or email. Share your
            project requirements, and our team will guide you through the next
            steps.
          </>
        ),
      },
      {
        question: "Does SBros Tech provide solutions based on individual business requirements?",
        answer:
          "Yes. We understand each business has different goals and requirements. We work towards providing suitable technology solutions based on those needs.",
      },
      {
        question: "How can I get in touch with SBros Tech?",
        answer:
          "You can reach us through our website or contact us directly. Phone: +91 7811009192. Email: info@sbrostech.com.",
      },
    ],
  },
];

const expertise = [
  {
    number: "01",
    icon: "fa-solid fa-code",
    title: "Software Development",
    description:
      "We develop software solutions based on business requirements to simplify operations and improve workflows. Our software development services include custom applications and business management systems.",
  },
  {
    number: "02",
    icon: "fa-solid fa-database",
    title: "ERP Software Solutions",
    description:
      "We provide ERP software solutions that help businesses manage different operations through integrated systems. Our ERP solutions support business processes, resource management and operational efficiency.",
  },
  {
    number: "03",
    icon: "fa-solid fa-globe",
    title: "Website Development",
    description:
      "We create professional and responsive websites that help businesses establish and strengthen their online presence.",
  },
  {
    number: "04",
    icon: "fa-solid fa-chart-line",
    title: "Digital Marketing",
    description:
      "We help businesses improve online visibility, reach their target audience and build brand awareness through digital marketing strategies.",
  },
  {
    number: "05",
    icon: "fa-solid fa-pen-nib",
    title: "Graphic Design",
    description:
      "We create visual designs that help businesses communicate their ideas and maintain a consistent brand identity.",
  },
  {
    number: "06",
    icon: "fa-solid fa-shield-halved",
    title: "Network and Security Systems",
    description:
      "We provide network and security system solutions to support connectivity and improve business and premises security.",
  },
  {
    number: "07",
    icon: "fa-solid fa-graduation-cap",
    title: "Training Services",
    description:
      "We support learning and skill development through technology-focused training programs.",
  },
];

const approaches = [
  {
    number: "01",
    icon: "fa-regular fa-lightbulb",
    title: "Understanding Your Needs",
    description:
      "We understand your business requirements before recommending the right technology solutions.",
  },
  {
    number: "02",
    icon: "fa-solid fa-gears",
    title: "Practical Technology Solutions",
    description:
      "We focus on solutions that help simplify processes, improve efficiency and support business growth.",
  },
  {
    number: "03",
    icon: "fa-solid fa-arrows-rotate",
    title: "Continuous Learning and Improvement",
    description:
      "We keep developing our knowledge and skills to work with changing technology and digital trends.",
  },
];

const achievements = [
  {
    icon: "fa-solid fa-laptop-code",
    title: "Projects Completed",
    description: "Delivering technology solutions through different projects.",
  },
  {
    icon: "fa-solid fa-user-tie",
    title: "IT Specialists",
    description: "Developing technical knowledge and professional expertise.",
  },
  {
    icon: "fa-solid fa-handshake",
    title: "Happy Clients",
    description: "Building relationships through understanding and support.",
  },
  {
    icon: "fa-solid fa-lightbulb",
    title: "Smart Solutions",
    description: "Creating practical solutions for modern business needs.",
  },
];

const AboutHomeOne = ({ style_2 }: any) => {
  return (
    <>
      <main className="sbros-complete-about">

        {/* =========================================
            01 - ABOUT SBROS TECH INTRODUCTION
        ========================================= */}

        <section className="sbros-company-intro">
          <div className="container">
            <div className="row align-items-center">

              <div className="col-lg-7">
                <div className="sbros-intro-content">

                  <div className="sbros-section-label left">
                    <span></span>
                    ABOUT SBROS TECH
                  </div>

                  <h2 className="sbros-section-title">
                    Your Trusted IT Solutions Partner for
                    <span> Business Growth</span>
                  </h2>

                  <p>
                    SBros Tech is an IT solutions company helping
                    businesses improve their operations and build
                    a stronger digital presence. We provide software
                    development, ERP software solutions, website
                    development, digital marketing, graphic design,
                    network and security systems, and training services.
                  </p>

                  <p>
                    We work with businesses to understand their
                    requirements and deliver practical technology
                    solutions that support their goals. Serving
                    businesses in Nagercoil, Kanyakumari and beyond,
                    our focus is on combining technology, creativity
                    and expertise to create meaningful results.
                  </p>

                  <p>
                    Whether you are looking to develop business
                    software, implement ERP solutions, build a
                    professional website or strengthen your online
                    presence, SBros Tech is here to support your
                    digital journey.
                  </p>

                  <Link href="/contact-us" className="sbros-intro-btn">
                    Discover Our Solutions
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                </div>
              </div>

              <div className="col-lg-5">
                <div className="sbros-intro-visual">

                  <div className="sbros-intro-image">
                    <img
                      src="/assets/images/image.webp"
                      alt="Professional technology training and learning"
                    />
                  </div>

                  <div className="sbros-intro-floating">
                    <i className="fa-solid fa-laptop-code"></i>
                    <div>
                      <strong>SBROS TECH</strong>
                      <span>Technology & Innovation</span>
                    </div>
                  </div>

                  <div className="sbros-intro-decoration"></div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================
            02 - EXISTING GUIDING PRINCIPLES
        ========================================= */}

        <section className="sbros-about-area">
          <div className="container">

            <div className="row justify-content-center">
              <div className="col-xl-9 col-lg-10">

                <div className="sbros-about-heading text-center">

                  <div className="sbros-about-label">
                    <span></span>
                    <p>OUR GOALS &amp; MISSION</p>
                    <span></span>
                  </div>

                  <h2 className="sbros-about-title">
                    Our Guiding
                    <br />
                    <span>Principles</span>
                  </h2>

                  <p className="sbros-about-intro">
                    We believe technology should create meaningful
                    opportunities, simplify challenges and help
                    businesses achieve their full potential.
                  </p>

                </div>
              </div>
            </div>

            <div className="row align-items-center">

              <div className="col-xl-6 col-lg-6">
                <div className="sbros-about-image-wrapper">

                  <div className="sbros-about-image">
                    <img
                      src="/assets/images/family.webp"
                      alt="Professional team collaboration support"
                    />
                  </div>

                  <div className="sbros-about-image-shape"></div>

                  <div className="sbros-about-badge">
                    <span>SBROS</span>
                    <strong>TECH</strong>
                  </div>

                </div>
              </div>

              <div className="col-xl-6 col-lg-6">
                <div className="sbros-about-content">

                  <div className="sbros-about-info">
                    <div className="sbros-about-info-icon">
                      <i className="fa-regular fa-eye"></i>
                    </div>

                    <div className="sbros-about-info-content">
                      <span>OUR VISION</span>

                      <h4>Empowering People &amp; Businesses</h4>

                      <p>
                        To make people and businesses realize
                        and expand their potential.
                      </p>
                    </div>
                  </div>

                  <div className="sbros-about-info">
                    <div className="sbros-about-info-icon">
                      <i className="fa-regular fa-bullseye"></i>
                    </div>

                    <div className="sbros-about-info-content">
                      <span>OUR MISSION</span>

                      <h4>Developing Talent Through Technology</h4>

                      <p>
                        Educate and develop people&apos;s talents to
                        empower them to achieve beyond their
                        imagination.
                      </p>
                    </div>
                  </div>

                  <div className="sbros-about-info">
                    <div className="sbros-about-info-icon">
                      <i className="fa-regular fa-handshake"></i>
                    </div>

                    <div className="sbros-about-info-content">
                      <span>OUR VALUES</span>

                      <h4>What We Stand For</h4>

                      <p>Respect individuals .</p>
                    </div>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================
            03 - OUR APPROACH
        ========================================= */}

        <section className="sbros-approach-section">
          <div className="container">
            <div className="row align-items-center">

              <div className="col-lg-5">
                <div className="sbros-approach-heading">

                  <div className="sbros-section-label left">
                    <span></span>
                    OUR APPROACH
                  </div>

                  <h2 className="sbros-section-title">
                    Technology That
                    <span> Supports Your Goals</span>
                  </h2>

                  <p>
                    At SBros Tech, we believe technology should
                    solve real business challenges. We take time
                    to understand your requirements and focus on
                    providing solutions that are practical,
                    reliable and aligned with your business objectives.
                  </p>

                  <div className="sbros-approach-image">
                    <img
                      src="/assets/images/image5.webp"
                      alt="Team collaboration and project in Nagercoil"
                    />
                  </div>

                </div>
              </div>

              <div className="col-lg-7">
                <div className="sbros-approach-timeline">

                  {approaches.map((item) => (
                    <div className="sbros-timeline-item" key={item.number}>

                      <div className="sbros-timeline-number">
                        <span>{item.number}</span>
                        <i className={item.icon}></i>
                      </div>

                      <div className="sbros-timeline-content">
                        <h3>{item.title}</h3>
                        <p>{item.description}</p>
                      </div>

                    </div>
                  ))}

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================
            04 - OUR EXPERTISE
        ========================================= */}

        <section className="sbros-expertise-section">
          <div className="container">

            <div className="sbros-section-heading text-center">

              <div className="sbros-section-label">
                <span></span>
                WHAT WE DO
                <span></span>
              </div>

              <h2 className="sbros-section-title">
                Our Expertise – Complete
                <span> IT and Digital Solutions</span>
              </h2>

              <p>
                We bring different technology services together
                to support businesses at every stage of their
                digital journey.
              </p>

            </div>

            <div className="row g-4">

              {expertise.map((item) => (
                <div className="col-xl-4 col-md-6" key={item.number}>

                  <div className="sbros-service-card">

                    <div className="sbros-service-card-top">
                      <span className="sbros-service-number">
                        {item.number}
                      </span>

                      <div className="sbros-service-icon">
                        <i className={item.icon}></i>
                      </div>
                    </div>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                    <div className="sbros-service-bottom">
                      <span></span>
                      <span></span>
                    </div>

                  </div>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* =========================================
            05 - OUR PROJECTS
        ========================================= */}

        <section className="sbros-project-intro-section">
          <div className="container">
            <div className="row align-items-center">

              <div className="col-lg-7">
                <div className="sbros-project-intro-content">

                  <div className="sbros-section-label left">
                    <span></span>
                    OUR PROJECTS
                  </div>

                  <h2 className="sbros-section-title">
                    Turning Ideas into
                    <span> Technology Solutions</span>
                  </h2>

                  <p>
                    Explore some of the projects we have worked
                    on across different industries. Our project
                    showcase highlights our experience in website
                    development, software development, ERP solutions
                    and other digital services, reflecting our
                    commitment to understanding client requirements
                    and delivering practical results.
                  </p>

                  <Link href="#projects" className="sbros-project-btn">
                    Explore Our Projects
                    <i className="fa-solid fa-arrow-right"></i>
                  </Link>

                </div>
              </div>

              <div className="col-lg-5">
                <div className="sbros-project-visual">

                  <div className="sbros-project-visual-icon">
                    <i className="fa-solid fa-diagram-project"></i>
                  </div>

                  <h3>Ideas into Innovation</h3>

                  <p>
                    Technology solutions designed around
                    business requirements.
                  </p>

                  <div className="sbros-project-decoration">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>

                </div>
              </div>

            </div>
          </div>
        </section>

        {/* =========================================
            06 - OUR ACHIEVEMENTS
        ========================================= */}

        <section className="sbros-achievements-section">
          <div className="container">

            <div className="sbros-section-heading text-center">

              <div className="sbros-section-label">
                <span></span>
                OUR ACHIEVEMENTS
                <span></span>
              </div>

              <h2 className="sbros-section-title">
                Building Progress
                <span> Through Technology</span>
              </h2>

              <p>
                Every project and business relationship represents
                an opportunity to learn, improve and create value.
                We continue to work towards delivering useful
                technology solutions and supporting businesses
                in their digital growth.
              </p>

            </div>

            <div className="row g-4">

              {achievements.map((item, index) => (
                <div className="col-lg-3 col-md-6" key={item.title}>

                  <div className="sbros-achievement-card">

                    <div className="sbros-achievement-icon">
                      <i className={item.icon}></i>
                    </div>

                    <span className="sbros-achievement-number">
                      0{index + 1}
                    </span>

                    <h3>{item.title}</h3>

                    <p>{item.description}</p>

                  </div>

                </div>
              ))}

            </div>
          </div>
        </section>

        {/* =========================================
            07 - FREQUENTLY ASKED QUESTIONS
            VERTICAL CATEGORY BOX MODEL
        ========================================= */}

        <section className="sbros-faq-section">
          <div className="container">

            <div className="row justify-content-center">
              <div className="col-lg-8">

                <div className="sbros-section-heading text-center">

                  <div className="sbros-section-label">
                    <span></span>
                    GOT QUESTIONS?
                    <span></span>
                  </div>

                  <h2 className="sbros-section-title">
                    Frequently Asked
                    <span> Questions</span>
                  </h2>

                  <p>
                    Find answers to common questions about SBros Tech,
                    our services and business solutions.
                  </p>

                </div>

              </div>
            </div>

            <div className="row justify-content-center">
              <div className="col-lg-10">

                <div className="sbros-faq-category-list">

                  {faqGroups.map((group, groupIndex) => (

                    <details
                      className="sbros-faq-category-box"
                      key={group.category}
                      name="sbros-faq-categories"
                    >

                      {/* CATEGORY HEADER */}

                      <summary className="sbros-faq-category-header">

                        <div className="sbros-faq-category-left">

                          <span className="sbros-faq-category-number">
                            0{groupIndex + 1}
                          </span>

                          <div className="sbros-faq-category-title">
                            <h3>{group.category}</h3>

                            <span>
                              {group.questions.length} Questions
                            </span>
                          </div>

                        </div>

                        <div className="sbros-faq-category-toggle">
                          <i className="fa-solid fa-plus"></i>
                        </div>

                      </summary>

                      {/* QUESTIONS INSIDE CATEGORY */}

                      <div className="sbros-faq-category-content">

                        {group.questions.map((item, index) => (

                          <details
                            className="sbros-faq-item"
                            key={item.question}
                            name={`sbros-faq-${groupIndex}`}
                          >

                            <summary>

                              <span className="sbros-faq-question-number">
                                {String(index + 1).padStart(2, "0")}
                              </span>

                              <span className="sbros-faq-question-text">
                                {item.question}
                              </span>

                              <i className="fa-solid fa-plus"></i>

                            </summary>

                            <div className="sbros-faq-answer">
                              <p>{item.answer}</p>
                            </div>

                          </details>

                        ))}

                      </div>

                    </details>

                  ))}

                </div>

              </div>
            </div>

          </div>
        </section>

      </main>
    </>
  );
};

export default AboutHomeOne;