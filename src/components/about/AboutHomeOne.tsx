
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

      {/* =========================================
          COMPLETE ABOUT PAGE STYLES
      ========================================= */}

      <style jsx global>{`

        .sbros-complete-about {
          --sbros-navy: #171d70;
          --sbros-blue: #42b3e8;
          --sbros-light: #f4faff;
          --sbros-text: #777777;
          overflow: hidden;
        }

        .sbros-complete-about img {
          max-width: 100%;
        }

        .sbros-complete-about .sbros-section-label {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          color: var(--sbros-blue);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 2px;
          margin-bottom: 20px;
        }

        .sbros-complete-about .sbros-section-label span {
          width: 32px;
          height: 2px;
          background: var(--sbros-blue);
        }

        .sbros-complete-about .sbros-section-label.left {
          justify-content: flex-start;
        }

        .sbros-complete-about .sbros-section-title {
          color: var(--sbros-navy);
          font-size: 40px;
          line-height: 1.3;
          font-weight: 800;
          margin-bottom: 22px;
        }

        .sbros-complete-about .sbros-section-title span {
          color: var(--sbros-blue);
        }

        .sbros-complete-about .sbros-section-heading {
          max-width: 850px;
          margin: 0 auto 55px;
        }

        .sbros-complete-about .sbros-section-heading > p {
          color: var(--sbros-text);
          font-size: 15px;
          line-height: 1.9;
        }

        /* 01 - COMPANY INTRO */

        .sbros-company-intro {
          padding: 100px 0;
          background: #ffffff;
        }

        .sbros-intro-content {
          padding-right: 35px;
        }

        .sbros-intro-content > p {
          color: var(--sbros-text);
          font-size: 15px;
          line-height: 1.95;
          margin-bottom: 17px;
        }

        .sbros-intro-btn,
        .sbros-project-btn {
          display: inline-flex;
          align-items: center;
          gap: 13px;
          padding: 15px 25px;
          margin-top: 15px;
          border-radius: 5px;
          background: var(--sbros-blue);
          color: white;
          font-size: 14px;
          font-weight: 700;
          transition: .3s;
        }

        .sbros-intro-btn:hover,
        .sbros-project-btn:hover {
          background: var(--sbros-navy);
          color: white;
          transform: translateY(-3px);
        }

        .sbros-intro-visual {
          position: relative;
          padding: 20px 15px 35px 25px;
        }

        .sbros-intro-image {
          position: relative;
          z-index: 2;
          overflow: hidden;
          border-radius: 12px;
          box-shadow: 0 15px 40px rgba(23,29,112,.12);
        }

        .sbros-intro-image img {
          width: 100%;
          height: 430px;
          object-fit: cover;
          display: block;
        }

        .sbros-intro-decoration {
          position: absolute;
          width: 150px;
          height: 150px;
          background: var(--sbros-blue);
          right: 0;
          bottom: 0;
          border-radius: 12px;
          z-index: 1;
        }

        .sbros-intro-floating {
          position: absolute;
          left: 0;
          bottom: 60px;
          z-index: 3;
          display: flex;
          align-items: center;
          gap: 15px;
          background: white;
          padding: 17px 22px;
          border-radius: 8px;
          box-shadow: 0 8px 30px rgba(0,0,0,.12);
        }

        .sbros-intro-floating > i {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 8px;
          background: var(--sbros-light);
          color: var(--sbros-blue);
          font-size: 23px;
        }

        .sbros-intro-floating strong,
        .sbros-intro-floating span {
          display: block;
        }

        .sbros-intro-floating strong {
          color: var(--sbros-navy);
          font-size: 15px;
        }

        .sbros-intro-floating span {
          color: var(--sbros-text);
          font-size: 11px;
          margin-top: 4px;
        }

        /* 02 - EXISTING PRINCIPLES */

        .sbros-about-area {
          padding: 90px 0;
          background: var(--sbros-light);
        }

        .sbros-about-area .sbros-about-heading {
          margin-bottom: 55px;
        }

        .sbros-about-area .sbros-about-label {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 15px;
          margin-bottom: 20px;
        }

        .sbros-about-area .sbros-about-label span {
          width: 32px;
          height: 2px;
          background: var(--sbros-blue);
        }

        .sbros-about-area .sbros-about-label p {
          color: var(--sbros-blue);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 2px;
          margin: 0;
        }

        .sbros-about-area .sbros-about-title {
          color: var(--sbros-navy);
          font-size: 43px;
          line-height: 1.25;
          font-weight: 800;
          margin-bottom: 20px;
        }

        .sbros-about-area .sbros-about-title span {
          color: var(--sbros-blue);
        }

        .sbros-about-area .sbros-about-intro {
          color: var(--sbros-text);
          font-size: 16px;
          line-height: 1.9;
        }

        .sbros-about-image-wrapper {
          position: relative;
          padding: 15px 15px 25px 0;
        }

        .sbros-about-image {
          position: relative;
          z-index: 2;
          overflow: hidden;
          border-radius: 10px;
        }

        .sbros-about-image img {
          width: 100%;
          height: 460px;
          object-fit: cover;
          display: block;
        }

        .sbros-about-image-shape {
          position: absolute;
          width: 180px;
          height: 180px;
          right: 0;
          bottom: 0;
          background: var(--sbros-blue);
          border-radius: 10px;
        }

        .sbros-about-badge {
          position: absolute;
          z-index: 3;
          left: -15px;
          bottom: 50px;
          background: var(--sbros-navy);
          color: white;
          padding: 17px 25px;
          border-radius: 6px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .sbros-about-badge span {
          font-size: 13px;
          letter-spacing: 2px;
        }

        .sbros-about-badge strong {
          color: var(--sbros-blue);
          font-size: 23px;
          letter-spacing: 2px;
        }

        .sbros-about-content {
          padding-left: 35px;
        }

        .sbros-about-info {
          display: flex;
          gap: 22px;
          padding: 25px 0;
          border-bottom: 1px solid #e3eaf2;
        }

        .sbros-about-info:last-child {
          border-bottom: 0;
        }

        .sbros-about-info-icon {
          min-width: 62px;
          height: 62px;
          display: flex;
          justify-content: center;
          align-items: center;
          background: #e6f5ff;
          border-radius: 10px;
          color: var(--sbros-blue);
          font-size: 23px;
        }

        .sbros-about-info-content span {
          color: var(--sbros-blue);
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .sbros-about-info-content h4 {
          color: var(--sbros-navy);
          font-size: 20px;
          font-weight: 800;
          margin: 8px 0 10px;
        }

        .sbros-about-info-content p {
          color: var(--sbros-text);
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        /* 03 - APPROACH TIMELINE */

        .sbros-approach-section {
          padding: 100px 0;
          background: white;
        }

        .sbros-approach-heading {
          padding-right: 25px;
        }

        .sbros-approach-heading > p {
          color: var(--sbros-text);
          font-size: 15px;
          line-height: 1.9;
        }

        .sbros-approach-image {
          margin-top: 30px;
          overflow: hidden;
          border-radius: 10px;
        }

        .sbros-approach-image img {
          width: 100%;
          height: 260px;
          object-fit: cover;
          display: block;
        }

        .sbros-approach-timeline {
          padding: 20px 0 20px 35px;
        }

        .sbros-timeline-item {
          display: flex;
          align-items: flex-start;
          gap: 25px;
          position: relative;
          padding-bottom: 45px;
        }

        .sbros-timeline-item:last-child {
          padding-bottom: 0;
        }

        .sbros-timeline-item:not(:last-child)::after {
          content: "";
          position: absolute;
          left: 29px;
          top: 65px;
          bottom: 5px;
          width: 2px;
          background: #d9edf9;
        }

        .sbros-timeline-number {
          position: relative;
          z-index: 2;
          min-width: 60px;
          height: 60px;
          background: var(--sbros-navy);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          color: white;
        }

        .sbros-timeline-number span {
          font-size: 10px;
          color: var(--sbros-blue);
          font-weight: 800;
        }

        .sbros-timeline-number i {
          font-size: 20px;
          margin-top: 3px;
        }

        .sbros-timeline-content h3 {
          color: var(--sbros-navy);
          font-size: 20px;
          font-weight: 800;
          margin: 5px 0 10px;
        }

        .sbros-timeline-content p {
          color: var(--sbros-text);
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        /* 04 - EXPERTISE CARDS */

        .sbros-expertise-section {
          padding: 100px 0;
          background: var(--sbros-light);
        }

        .sbros-service-card {
          position: relative;
          height: 100%;
          padding: 30px;
          background: white;
          border: 1px solid #e5edf5;
          border-radius: 10px;
          transition: .3s;
          overflow: hidden;
        }

        .sbros-service-card:hover {
          transform: translateY(-8px);
          border-color: var(--sbros-blue);
          box-shadow: 0 15px 40px rgba(23,29,112,.09);
        }

        .sbros-service-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 28px;
        }

        .sbros-service-number {
          color: #dceaf5;
          font-size: 35px;
          font-weight: 900;
        }

        .sbros-service-icon {
          width: 58px;
          height: 58px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf7ff;
          color: var(--sbros-blue);
          border-radius: 10px;
          font-size: 23px;
          transition: .3s;
        }

        .sbros-service-card:hover .sbros-service-icon {
          background: var(--sbros-blue);
          color: white;
        }

        .sbros-service-card h3 {
          color: var(--sbros-navy);
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 15px;
        }

        .sbros-service-card p {
          color: var(--sbros-text);
          font-size: 14px;
          line-height: 1.9;
          margin-bottom: 25px;
        }

        .sbros-service-bottom {
          display: flex;
          gap: 5px;
        }

        .sbros-service-bottom span:first-child {
          width: 45px;
          height: 3px;
          background: var(--sbros-blue);
          transition: .3s;
        }

        .sbros-service-bottom span:last-child {
          width: 15px;
          height: 3px;
          background: var(--sbros-navy);
        }

        .sbros-service-card:hover .sbros-service-bottom span:first-child {
          width: 80px;
        }

        /* 05 - PROJECT INTRO */

        .sbros-project-intro-section {
          padding: 100px 0;
          background: white;
        }

        .sbros-project-intro-content {
          padding-right: 35px;
        }

        .sbros-project-intro-content > p {
          color: var(--sbros-text);
          font-size: 15px;
          line-height: 1.95;
        }

        .sbros-project-visual {
          position: relative;
          min-height: 350px;
          padding: 55px 40px;
          background: var(--sbros-navy);
          border-radius: 12px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .sbros-project-visual-icon {
          width: 75px;
          height: 75px;
          background: rgba(66,179,232,.15);
          color: var(--sbros-blue);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 12px;
          font-size: 30px;
          margin-bottom: 25px;
        }

        .sbros-project-visual h3 {
          position: relative;
          z-index: 2;
          color: white;
          font-size: 27px;
          font-weight: 800;
          margin-bottom: 12px;
        }

        .sbros-project-visual p {
          position: relative;
          z-index: 2;
          color: #d5d9ef;
          font-size: 14px;
          line-height: 1.8;
        }

        .sbros-project-decoration {
          position: absolute;
          right: -35px;
          bottom: -55px;
          width: 180px;
          height: 180px;
          border: 25px solid rgba(66,179,232,.18);
          border-radius: 50%;
        }

        /* 06 - ACHIEVEMENTS */

        .sbros-achievements-section {
          padding: 100px 0;
          background: var(--sbros-light);
        }

        .sbros-achievement-card {
          position: relative;
          height: 100%;
          padding: 35px 25px;
          background: white;
          border-radius: 10px;
          border-bottom: 3px solid var(--sbros-blue);
          text-align: center;
          transition: .3s;
        }

        .sbros-achievement-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(23,29,112,.09);
        }

        .sbros-achievement-icon {
          width: 65px;
          height: 65px;
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          background: #eaf7ff;
          color: var(--sbros-blue);
          font-size: 25px;
        }

        .sbros-achievement-number {
          color: #c9eafa;
          font-size: 12px;
          font-weight: 900;
          letter-spacing: 2px;
        }

        .sbros-achievement-card h3 {
          color: var(--sbros-navy);
          font-size: 18px;
          font-weight: 800;
          margin: 12px 0;
        }

        .sbros-achievement-card p {
          color: var(--sbros-text);
          font-size: 13px;
          line-height: 1.8;
          margin: 0;
        }

        /* =========================================
           07 - FAQ VERTICAL CATEGORY BOX MODEL
        ========================================= */

        .sbros-faq-section {
          padding: 100px 0;
          background: white;
        }

        .sbros-faq-category-list {
          display: flex;
          flex-direction: column;
          gap: 18px;
        }

        /* CATEGORY MAIN BOX */

        .sbros-faq-category-box {
          width: 100%;
          background: #ffffff;
          border: 1px solid #e3edf5;
          border-radius: 12px;
          overflow: hidden;
          transition: all .3s ease;
        }

        .sbros-faq-category-box:hover {
          border-color: var(--sbros-blue);
          box-shadow: 0 8px 25px rgba(23, 29, 112, .07);
        }

        .sbros-faq-category-box[open] {
          border-color: var(--sbros-blue);
          box-shadow: 0 10px 30px rgba(23, 29, 112, .08);
        }

        /* CATEGORY HEADER */

        .sbros-faq-category-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          padding: 25px 30px;
          cursor: pointer;
          list-style: none;
          background: #ffffff;
          transition: .3s;
        }

        .sbros-faq-category-header::-webkit-details-marker {
          display: none;
        }

        .sbros-faq-category-box[open] > .sbros-faq-category-header {
          background: var(--sbros-light);
          border-bottom: 1px solid #e3edf5;
        }

        .sbros-faq-category-left {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        /* CATEGORY NUMBER */

        .sbros-faq-category-number {
          min-width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: var(--sbros-navy);
          color: var(--sbros-blue);
          border-radius: 9px;
          font-size: 20px;
          font-weight: 800;
          transition: .3s;
        }

        .sbros-faq-category-box[open] .sbros-faq-category-number {
          background: var(--sbros-blue);
          color: #ffffff;
        }

        /* CATEGORY TITLE */

        .sbros-faq-category-title h3 {
          color: var(--sbros-navy);
          font-size: 17px;
          font-weight: 800;
          margin: 0 0 6px;
          letter-spacing: .5px;
        }

        .sbros-faq-category-title span {
          color: var(--sbros-text);
          font-size: 12px;
        }

        /* CATEGORY TOGGLE */

        .sbros-faq-category-toggle {
          min-width: 42px;
          height: 42px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #eaf7ff;
          color: var(--sbros-blue);
          border-radius: 50%;
          font-size: 16px;
          transition: .3s;
        }

        .sbros-faq-category-box[open] .sbros-faq-category-toggle {
          background: var(--sbros-blue);
          color: #ffffff;
        }

        .sbros-faq-category-toggle i {
          transition: transform .3s;
        }

        .sbros-faq-category-box[open] .sbros-faq-category-toggle i {
          transform: rotate(45deg);
        }

        /* INNER QUESTIONS */

        .sbros-faq-category-content {
          padding: 15px 25px 20px;
          background: #ffffff;
        }

        /* INDIVIDUAL QUESTION BOX */

        .sbros-faq-item {
          margin-bottom: 10px;
          border: 1px solid #e9eef5;
          border-radius: 8px;
          overflow: hidden;
          background: #ffffff;
          transition: .3s;
        }

        .sbros-faq-item:last-child {
          margin-bottom: 0;
        }

        .sbros-faq-item:hover {
          border-color: var(--sbros-blue);
        }

        .sbros-faq-item[open] {
          border-color: #c5eafa;
          background: var(--sbros-light);
        }

        /* QUESTION HEADER */

        .sbros-faq-item summary {
          display: flex;
          align-items: center;
          gap: 15px;
          padding: 18px 20px;
          cursor: pointer;
          list-style: none;
          color: var(--sbros-navy);
          font-size: 14px;
          font-weight: 700;
        }

        .sbros-faq-item summary::-webkit-details-marker {
          display: none;
        }

        .sbros-faq-question-number {
          min-width: 30px;
          color: var(--sbros-blue);
          font-size: 13px;
          font-weight: 800;
        }

        .sbros-faq-question-text {
          flex: 1;
          line-height: 1.6;
        }

        .sbros-faq-item summary i {
          color: var(--sbros-blue);
          font-size: 13px;
          transition: .3s;
        }

        .sbros-faq-item[open] summary i {
          transform: rotate(45deg);
        }

        /* ANSWER */

        .sbros-faq-answer {
          padding: 0 20px 20px 65px;
          background: var(--sbros-light);
        }

        .sbros-faq-answer p {
          color: var(--sbros-text);
          font-size: 14px;
          line-height: 1.9;
          margin: 0;
        }

        /* FAQ CONTACT LINK */

        .sbros-faq-answer a.sbros-faq-link {
          color: var(--sbros-blue);
          font-weight: 700;
          text-decoration: none;
          transition: .3s;
        }

        .sbros-faq-answer a.sbros-faq-link:hover {
          color: var(--sbros-navy);
          text-decoration: underline;
        }

        /* 08 - FINAL CTA */

        .sbros-final-cta {
          position: relative;
          padding: 100px 0;
          background: linear-gradient(120deg, #171d70, #10164e);
          overflow: hidden;
        }

        .sbros-cta-content {
          position: relative;
          z-index: 2;
          max-width: 850px;
          margin: auto;
          text-align: center;
        }

        .sbros-cta-label {
          color: var(--sbros-blue);
          font-size: 13px;
          font-weight: 800;
          letter-spacing: 3px;
          margin-bottom: 20px;
        }

        .sbros-cta-content h2 {
          color: white;
          font-size: 44px;
          line-height: 1.3;
          font-weight: 800;
          margin-bottom: 25px;
        }

        .sbros-cta-content h2 span {
          color: var(--sbros-blue);
        }

        .sbros-cta-content > p {
          color: #d5d9ef;
          font-size: 15px;
          line-height: 1.9;
        }

        .sbros-cta-buttons {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 15px;
          flex-wrap: wrap;
          margin-top: 35px;
        }

        .sbros-cta-buttons a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          padding: 16px 30px;
          border-radius: 5px;
          font-size: 14px;
          font-weight: 700;
          transition: .3s;
        }

        .sbros-cta-primary {
          background: var(--sbros-blue);
          color: white;
        }

        .sbros-cta-primary:hover {
          background: white;
          color: var(--sbros-navy);
        }

        .sbros-cta-secondary {
          border: 1px solid white;
          color: white;
        }

        .sbros-cta-secondary:hover {
          background: white;
          color: var(--sbros-navy);
        }

        .sbros-cta-contact {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 30px;
          flex-wrap: wrap;
          margin-top: 40px;
          color: white;
          font-size: 14px;
        }

        .sbros-cta-contact span {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sbros-cta-contact i {
          color: var(--sbros-blue);
        }

        /* RESPONSIVE TABLET */

        @media (max-width: 991px) {

          .sbros-complete-about .sbros-section-title {
            font-size: 34px;
          }

          .sbros-intro-content {
            padding-right: 0;
            margin-bottom: 40px;
          }

          .sbros-about-content {
            padding-left: 0;
            margin-top: 35px;
          }

          .sbros-approach-heading {
            padding-right: 0;
            margin-bottom: 40px;
          }

          .sbros-approach-timeline {
            padding-left: 0;
          }

          .sbros-project-intro-content {
            padding-right: 0;
            margin-bottom: 40px;
          }

        }

        /* RESPONSIVE MOBILE */

        @media (max-width: 767px) {

          .sbros-company-intro,
          .sbros-about-area,
          .sbros-approach-section,
          .sbros-expertise-section,
          .sbros-project-intro-section,
          .sbros-achievements-section,
          .sbros-faq-section,
          .sbros-final-cta {
            padding: 65px 0;
          }

          .sbros-complete-about .sbros-section-title {
            font-size: 28px;
          }

          .sbros-complete-about .sbros-section-heading {
            margin-bottom: 35px;
          }

          .sbros-complete-about .sbros-section-label {
            font-size: 11px;
            letter-spacing: 1.5px;
            gap: 9px;
          }

          .sbros-intro-content > p {
            font-size: 14px;
          }

          .sbros-intro-image img {
            height: 320px;
          }

          .sbros-intro-floating {
            bottom: 45px;
            padding: 12px;
          }

          .sbros-about-area .sbros-about-title {
            font-size: 30px;
          }

          .sbros-about-area .sbros-about-intro {
            font-size: 14px;
          }

          .sbros-about-image img {
            height: 330px;
          }

          .sbros-about-info {
            gap: 15px;
            padding: 20px 0;
          }

          .sbros-about-info-icon {
            min-width: 48px;
            height: 48px;
            font-size: 19px;
          }

          .sbros-about-info-content h4 {
            font-size: 17px;
          }

          .sbros-about-info-content p {
            font-size: 13px;
          }

          .sbros-approach-image img {
            height: 230px;
          }

          .sbros-timeline-item {
            gap: 15px;
            padding-bottom: 35px;
          }

          .sbros-timeline-number {
            min-width: 50px;
            height: 50px;
          }

          .sbros-timeline-item:not(:last-child)::after {
            left: 24px;
            top: 55px;
          }

          .sbros-timeline-content h3 {
            font-size: 17px;
          }

          .sbros-timeline-content p {
            font-size: 13px;
          }

          .sbros-service-card {
            padding: 25px 22px;
          }

          .sbros-service-card h3 {
            font-size: 18px;
          }

          .sbros-project-visual {
            min-height: 290px;
            padding: 35px 25px;
          }

          .sbros-project-visual h3 {
            font-size: 23px;
          }

          .sbros-achievement-card {
            padding: 28px 20px;
          }

          /* FAQ MOBILE */

          .sbros-faq-category-list {
            gap: 14px;
          }

          .sbros-faq-category-header {
            padding: 18px 15px;
            gap: 10px;
          }

          .sbros-faq-category-left {
            gap: 12px;
          }

          .sbros-faq-category-number {
            min-width: 43px;
            height: 43px;
            font-size: 16px;
          }

          .sbros-faq-category-title h3 {
            font-size: 13px;
            line-height: 1.5;
          }

          .sbros-faq-category-title span {
            font-size: 11px;
          }

          .sbros-faq-category-toggle {
            min-width: 34px;
            height: 34px;
            font-size: 13px;
          }

          .sbros-faq-category-content {
            padding: 12px;
          }

          .sbros-faq-item summary {
            padding: 15px 12px;
            gap: 10px;
            font-size: 12px;
          }

          .sbros-faq-question-number {
            min-width: 25px;
            font-size: 11px;
          }

          .sbros-faq-answer {
            padding: 0 12px 16px 47px;
          }

          .sbros-faq-answer p {
            font-size: 12px;
            line-height: 1.8;
          }

          .sbros-cta-content h2 {
            font-size: 30px;
          }

          .sbros-cta-content > p {
            font-size: 13px;
          }

          .sbros-cta-buttons a {
            width: 100%;
          }

          .sbros-cta-contact {
            flex-direction: column;
            gap: 15px;
          }

        }

        @media (max-width: 400px) {

          .sbros-complete-about .sbros-section-title {
            font-size: 25px;
          }

          .sbros-cta-content h2 {
            font-size: 26px;
          }

          .sbros-about-info-content h4 {
            font-size: 15px;
          }

          .sbros-faq-category-title h3 {
            font-size: 11px;
          }

          .sbros-faq-category-header {
            padding: 15px 10px;
          }

          .sbros-faq-category-left {
            gap: 9px;
          }

        }

      `}</style>
    </>
  );
};

export default AboutHomeOne;
