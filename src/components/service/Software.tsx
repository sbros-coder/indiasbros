
"use client";

import React, { useState } from "react";
import Image from "next/image";

/* =========================================================
   SERVICE ICONS
========================================================= */

const icons: Record<string, React.ReactNode> = {
  erp: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  hrm: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="9" cy="8" r="3.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 5.5a3 3 0 0 1 0 5.5M18 14.3c1.8.8 3 2.5 3 4.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  crm: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 20V10M9 20V4M15 20v-7M21 20V8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  web: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3 9h18M7 6.5h.1M10 6.5h.1" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  ai: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.8" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  ),
  mobile: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="7" y="2.5" width="10" height="19" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
      <path d="M11 18.5h2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  api: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  support: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4 2.6-2.6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
};

/* =========================================================
   SERVICES DATA
========================================================= */

type Service = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  icon: keyof typeof icons;
  points?: string[];
};

const softwareServices: Service[] = [
  {
    number: "01",
    title: "Custom ERP Development",
    subtitle: "Bring Your Business Processes Together",
    description:
      "Our ERP software development focuses on connecting important business activities through an integrated system. These ERP software solutions can help businesses organise information, coordinate workflows and manage operations more efficiently.",
    icon: "erp",
    points: [
      "Business Process Management",
      "Inventory and Stock Management",
      "Sales and Purchase Workflows",
      "Employee and HR Management",
      "Financial and Accounts Processes",
      "Business Reports and Data Management",
      "Workflow Coordination",
    ],
  },
  {
    number: "02",
    title: "HRM and Payroll Software Solutions",
    subtitle: "Simplify Employee and Payroll Management",
    description:
      "Our HRM and payroll software helps businesses organise employee information and manage routine HR activities. The system can support employee records, attendance, leave and payroll processes.",
    icon: "hrm",
  },
  {
    number: "03",
    title: "CRM and Workflow Automation",
    subtitle: "Improve Customer and Lead Management",
    description:
      "CRM software development helps businesses organise customer information, track leads and support sales activities. Workflow automation can also reduce repetitive tasks and make daily processes easier to manage.",
    icon: "crm",
  },
  {
    number: "04",
    title: "Custom Web Application Development",
    subtitle: "Web Applications Designed for Your Business",
    description:
      "Our web application development services include business portals and tailored online systems built around your requirements. Our focus is on creating accessible, user-friendly applications that support your business workflows.",
    icon: "web",
  },
  {
    number: "05",
    title: "AI and Business Automation",
    subtitle: "Make Everyday Workflows More Efficient",
    description:
      "Our AI and business automation solutions help businesses explore AI integration to support repetitive tasks, improve processes and make better use of technology.",
    icon: "ai",
  },
  {
    number: "06",
    title: "Mobile App Development",
    subtitle: "Connect Your Business with Mobile Applications",
    description:
      "We develop mobile applications designed around business and customer needs, helping make services and information accessible through mobile devices.",
    icon: "mobile",
  },
  {
    number: "07",
    title: "Cloud, API and System Integration",
    subtitle: "Connect Your Business Systems",
    description:
      "Our cloud and API integration services help different applications exchange information and work together. Integration requirements are planned based on the systems your business uses.",
    icon: "api",
  },
  {
    number: "08",
    title: "Software Maintenance and Support",
    subtitle: "Keep Your Software Working Effectively",
    description:
      "Our software maintenance and support services help businesses address software issues, manage updates and maintain existing applications.",
    icon: "support",
  },
];

/* =========================================================
   DEVELOPMENT PROCESS
========================================================= */

const softwareProcess = [
  {
    number: "01",
    title: "Understand Your Requirements",
    description:
      "We learn about your business, current challenges and project objectives.",
  },
  {
    number: "02",
    title: "Plan and Design",
    description:
      "We define the solution, plan its features and prepare a user-friendly design based on your needs.",
  },
  {
    number: "03",
    title: "Develop and Test",
    description:
      "We build and test the software to check its functionality and alignment with the agreed requirements.",
  },
  {
    number: "04",
    title: "Launch and Support",
    description:
      "We help prepare the solution for launch and discuss ongoing maintenance and support requirements.",
  },
];

/* =========================================================
   WHY CHOOSE SBROS TECH
========================================================= */

const whyChooseUs = [
  {
    number: "01",
    title: "Solutions Based on Your Needs",
    description:
      "We plan software around your business requirements and workflows.",
  },
  {
    number: "02",
    title: "Integrated Business Systems",
    description:
      "From ERP and HRM to CRM and custom applications, we help businesses explore suitable software solutions.",
  },
  {
    number: "03",
    title: "Focus on Usability",
    description:
      "We consider user experience and practical functionality when planning software.",
  },
  {
    number: "04",
    title: "Structured Development Approach",
    description:
      "We follow clear stages for understanding, planning, development, testing and launch.",
  },
  {
    number: "05",
    title: "Ongoing Support",
    description:
      "We can discuss maintenance and support needs for existing and newly developed software.",
  },
];

/* =========================================================
   FAQ DATA
========================================================= */

const faqGroups = [
  {
    number: "01",
    category: "SOFTWARE DEVELOPMENT",
    shortTitle: "Software Development",
    description: "Learn about our software development services.",
    questions: [
      {
        question: "What types of software does SBros Tech develop?",
        answer:
          "SBros Tech works on ERP, HRM, payroll, CRM, custom web applications, mobile applications and business automation solutions based on project requirements.",
      },
      {
        question: "Does SBros Tech provide custom software development?",
        answer:
          "Yes. We develop software based on business requirements, workflows and project objectives.",
      },
      {
        question: "How do I start a software development project?",
        answer:
          "Contact our team and share your business requirements. We can discuss your objectives and the type of software solution that may suit your project.",
      },
    ],
  },
  {
    number: "02",
    category: "ERP AND BUSINESS MANAGEMENT SOLUTIONS",
    shortTitle: "ERP & Business Management",
    description: "Explore ERP, HRM, payroll and CRM solutions.",
    questions: [
      {
        question: "What is ERP software and how can it help a business?",
        answer:
          "ERP software connects business processes in an organised system. It can help businesses manage information, coordinate workflows and improve visibility across operations.",
      },
      {
        question: "Does SBros Tech provide HRM, payroll and CRM solutions?",
        answer:
          "Yes. We provide HRM and payroll solutions to organise employee-related activities, and CRM solutions to support customer and lead management.",
      },
      {
        question: "Can ERP software be planned around my business requirements?",
        answer:
          "ERP requirements can differ from one business to another. Contact our team to discuss your processes and the features your business needs.",
      },
    ],
  },
  {
    number: "03",
    category: "APPLICATIONS AND TECHNICAL SUPPORT",
    shortTitle: "Applications & Support",
    description: "Find information about applications and support.",
    questions: [
      {
        question: "Does SBros Tech develop web and mobile applications?",
        answer:
          "Yes. We develop custom web applications, business portals and mobile applications based on project requirements.",
      },
      {
        question: "Does SBros Tech provide software maintenance and support?",
        answer:
          "Yes. We can discuss maintenance and support requirements for existing software, including issue resolution and updates.",
      },
      {
        question: "How can I get a quotation for software development?",
        answer:
          "You can contact SBros Tech through the website enquiry form, phone or email. Share your project details so our team can understand your requirements.",
      },
    ],
  },
];

/* =========================================================
   COMPONENT
========================================================= */

const SoftwareDevelopment = () => {
  const [activeFaqGroup, setActiveFaqGroup] = useState<number | null>(null);

  // Only one FAQ question can be open at a time.
  const [activeFaqQuestion, setActiveFaqQuestion] = useState<number | null>(null);

  const handleFaqGroupClick = (index: number) => {
    setActiveFaqGroup((current) => (current === index ? null : index));

    // Close the previously opened question when changing category.
    setActiveFaqQuestion(null);
  };

  const handleFaqQuestionClick = (index: number) => {
    setActiveFaqQuestion((current) => (current === index ? null : index));
  };

  return (
    <section className="sbros-software">

      {/* INTRODUCTION */}

      <div className="sbros-software__intro">
        <div className="sbros-software__container">
          <div className="sbros-software__intro-grid">

            <div className="sbros-software__content">
              <span className="sbros-software__eyebrow">
                WHAT WE DO
              </span>

              <h2>
                Innovative Software Solutions
                <br />
                <span>to Simplify Your Business Operations.</span>
              </h2>

              <p className="sbros-software__lead">
                <strong>SBros Tech</strong> develops practical software
                solutions that help businesses simplify daily operations,
                improve productivity and manage their workflows more
                effectively.
              </p>

              <p className="sbros-software__description">
                From ERP, HRM and CRM systems to custom web and mobile
                applications, we build technology solutions around your
                business requirements.
              </p>

              <a
                href="/contact-us"
                className="sbros-software__button"
                aria-label="Discuss your software development project with SBros Tech"
              >
                Discuss Your Project
                <span aria-hidden="true">↗</span>
              </a>

              <div className="sbros-software__highlights">
                <div className="sbros-software__highlight">
                  <span className="sbros-software__check">✓</span>
                  <div>
                    <strong>Custom-Built Solutions</strong>
                    <p>Designed around your business needs.</p>
                  </div>
                </div>

                <div className="sbros-software__highlight">
                  <span className="sbros-software__check">✓</span>
                  <div>
                    <strong>Reliable Development</strong>
                    <p>Built with usability and quality in mind.</p>
                  </div>
                </div>

                <div className="sbros-software__highlight">
                  <span className="sbros-software__check">✓</span>
                  <div>
                    <strong>Business-Focused Technology</strong>
                    <p>Solutions designed to support growth.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* SOFTWARE DEVELOPMENT IMAGE */}

            <div className="sbros-software__visual">
              <div className="sbros-software__image-frame">

                <div className="sbros-software__image-label">
                  <span className="sbros-software__status-dot" />
                  TECHNOLOGY THAT WORKS FOR YOU
                </div>

                <Image
                  src="/assets/images/lifestyle.webp"
                  alt="Innovative software solutions and digital business technology"
                  width={720}
                  height={600}
                  priority={false}
                  sizes="(max-width: 991px) 100vw, 50vw"
                  className="sbros-software__image"
                />

                <div className="sbros-software__image-caption">
                  <span className="sbros-software__caption-icon">
                    {"</>"}
                  </span>

                  <div>
                    <strong>Software Built Around You</strong>
                    <p>Smarter systems. Better workflows.</p>
                  </div>
                </div>

              </div>

              <div className="sbros-software__decor sbros-software__decor--one" />
              <div className="sbros-software__decor sbros-software__decor--two" />
            </div>

          </div>
        </div>
      </div>

      {/* SOFTWARE SERVICES */}

      <div className="sbros-software__services">
        <div className="sbros-software__container">

          <div className="sbros-software__section-heading">
            <span className="sbros-software__eyebrow">
              OUR SERVICES
            </span>

            <h2>
              Custom Software and
              <br />
              <span>Business Solutions.</span>
            </h2>

            <p>
              We provide software development services for businesses
              looking to organise their operations, improve workflows
              and support their digital growth.
            </p>
          </div>

          <div className="sbros-software__service-grid">
            {softwareServices.map((service) => (
              <article
                className="sbros-software__service-card"
                key={service.number}
              >
                <div className="sbros-software__card-top">
                  <span className="sbros-software__card-icon">
                    {icons[service.icon]}
                  </span>

                  <span className="sbros-software__number">
                    {service.number}
                  </span>
                </div>

                <h3>{service.title}</h3>

                <h4>{service.subtitle}</h4>

                <p>{service.description}</p>

                {service.points && (
                  <ul className="sbros-software__card-list">
                    {service.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}

                <span className="sbros-software__card-line" />
              </article>
            ))}
          </div>

          <div className="sbros-software__services-cta">
            <a
              href="/contact-us"
              className="sbros-software__button"
            >
              Discuss ERP Requirements
              <span aria-hidden="true">↗</span>
            </a>
          </div>

        </div>
      </div>

      {/* ABOUT OUR SOFTWARE DEVELOPMENT */}

      <div className="sbros-software__about">
        <div className="sbros-software__container">

          <div className="sbros-software__section-heading">
            <span className="sbros-software__eyebrow">
              ABOUT OUR SOFTWARE DEVELOPMENT
            </span>

            <h2>
              Software Solutions Built Around
              <br />
              <span>Your Business Requirements.</span>
            </h2>

            <p>
              As a software development company in Nagercoil, SBros Tech
              works with businesses to understand their requirements
              and develop solutions that support their day-to-day
              operations.
            </p>

            <p>
              Our software development services in Nagercoil cover
              business management systems, ERP software solutions,
              HRM and payroll, CRM, custom web applications and
              mobile applications. We also provide custom software
              development based on your business workflows. We focus
              on practical functionality, ease of use and solutions
              that align with your business processes.
            </p>

            <p>
              Whether you are planning a new software project or
              looking to improve an existing system, our team can
              help you explore a suitable approach for your
              requirements.
            </p>
          </div>

        </div>
      </div>

      {/* DEVELOPMENT PROCESS */}

      <div className="sbros-software__process">
        <div className="sbros-software__container">

          <div className="sbros-software__section-heading">
            <span className="sbros-software__eyebrow">
              OUR APPROACH
            </span>

            <h2>
              From Business Requirements
              <br />
              <span>to Working Software.</span>
            </h2>

            <p>
              We follow a structured development approach to keep
              each project focused on its requirements, usability
              and business objectives.
            </p>
          </div>

          <div className="sbros-software__process-grid">
            {softwareProcess.map((step) => (
              <article
                className="sbros-software__process-item"
                key={step.number}
              >
                <span className="sbros-software__process-number">
                  {step.number}
                </span>

                <h3>{step.title}</h3>

                <p>{step.description}</p>
              </article>
            ))}
          </div>

        </div>
      </div>

      {/* WHY CHOOSE SBROS TECH */}

      <div className="sbros-software__why">
        <div className="sbros-software__container">

          <div className="sbros-software__section-heading">
            <span className="sbros-software__eyebrow">
              WHY CHOOSE SBROS TECH?
            </span>

            <h2>
              A Practical Software Development
              <br />
              <span>Partner for Your Business.</span>
            </h2>

            <p>
              Choosing the right development partner can help keep
              your software project aligned with your business needs.
              At SBros Tech, we focus on understanding requirements
              and building useful technology solutions.
            </p>
          </div>

          <div className="sbros-software__why-grid">
            {whyChooseUs.map((item) => (
              <article
                className="sbros-software__process-item"
                key={item.number}
              >
                <span className="sbros-software__process-number">
                  {item.number}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>
              </article>
            ))}
          </div>

        </div>
      </div>

      {/* =====================================================
         FREQUENTLY ASKED QUESTIONS - 3 CIRCLE DESIGN
      ===================================================== */}

      <div className="sbros-software__faq">
        <div className="sbros-software__container">

          <div className="sbros-software__section-heading">
            <span className="sbros-software__eyebrow">
              FREQUENTLY ASKED QUESTIONS
            </span>

            <h2>
              Software Development
              <br />
              <span>FAQs.</span>
            </h2>

            <p>
              Find answers to common questions about our software
              development services, business solutions and technical
              support.
            </p>
          </div>

          {/* THREE CIRCLE CATEGORY BUTTONS */}

          <div className="sbros-software__faq-circles">

            {faqGroups.map((group, index) => (
              <button
                type="button"
                key={group.number}
                className={`sbros-software__faq-circle ${
                  activeFaqGroup === index
                    ? "sbros-software__faq-circle--active"
                    : ""
                }`}
                onClick={() => handleFaqGroupClick(index)}
                aria-expanded={activeFaqGroup === index}
                aria-controls="sbros-software-faq-content"
              >
                <span className="sbros-software__circle-number">
                  {group.number}
                </span>

                <span className="sbros-software__circle-title">
                  {group.shortTitle}
                </span>

                <span className="sbros-software__circle-icon">
                  {activeFaqGroup === index ? "−" : "+"}
                </span>
              </button>
            ))}

          </div>

          {/* SELECTED CATEGORY QUESTIONS */}

          <div
            id="sbros-software-faq-content"
            className={`sbros-software__faq-content ${
              activeFaqGroup !== null
                ? "sbros-software__faq-content--active"
                : ""
            }`}
          >

            {activeFaqGroup !== null && (
              <div className="sbros-software__faq-panel">

                <div className="sbros-software__faq-panel-heading">

                  <span className="sbros-software__faq-panel-number">
                    {faqGroups[activeFaqGroup].number}
                  </span>

                  <div>
                    <h3>
                      {faqGroups[activeFaqGroup].category}
                    </h3>

                    <p>
                      {faqGroups[activeFaqGroup].description}
                    </p>
                  </div>

                </div>

                <div className="sbros-software__faq-list">

                  {faqGroups[activeFaqGroup].questions.map(
                    (faq, faqIndex) => (
                      <div
                        className={`sbros-software__faq-item ${
                          activeFaqQuestion === faqIndex
                            ? "sbros-software__faq-item--open"
                            : ""
                        }`}
                        key={faq.question}
                      >

                        <button
                          type="button"
                          className="sbros-software__faq-item-button"
                          onClick={() => handleFaqQuestionClick(faqIndex)}
                          aria-expanded={activeFaqQuestion === faqIndex}
                        >

                          <span className="sbros-software__faq-number">
                            {String(faqIndex + 1).padStart(2, "0")}
                          </span>

                          <span className="sbros-software__faq-question">
                            {faq.question}
                          </span>

                          <span
                            className="sbros-software__faq-toggle"
                            aria-hidden="true"
                          >
                            {activeFaqQuestion === faqIndex ? "−" : "+"}
                          </span>

                        </button>

                        {activeFaqQuestion === faqIndex && (
                          <div className="sbros-software__faq-answer">
                            <p>{faq.answer}</p>
                          </div>
                        )}

                      </div>
                    )
                  )}

                </div>

              </div>
            )}

          </div>

        </div>
      </div>

      {/* =====================================================
         FAQ CIRCLE DESIGN STYLES
      ===================================================== */}

      <style jsx>{`

        /* FAQ SECTION TOP GAP */

        .sbros-software__faq {
          padding-top: 70px;
        }

        .sbros-software__faq-circles {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 35px;
          max-width: 1000px;
          margin: 55px auto 45px;
          justify-items: center;
          align-items: center;
        }

        .sbros-software__faq-circle {
          position: relative;
          width: 230px;
          height: 230px;
          border-radius: 50%;
          border: 2px solid #dce5f1;
          background: #ffffff;
          color: #182d70;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 25px;
          cursor: pointer;
          transition: all 0.35s ease;
          box-shadow: 0 8px 25px rgba(20, 45, 100, 0.06);
        }

        .sbros-software__faq-circle:hover {
          border-color: #36b4e8;
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(20, 45, 100, 0.12);
        }

        .sbros-software__faq-circle--active {
          background: linear-gradient(145deg, #36b4e8, #258ed0);
          border-color: #36b4e8;
          color: #ffffff;
          transform: translateY(-8px);
          box-shadow: 0 15px 35px rgba(54, 180, 232, 0.25);
        }

        .sbros-software__circle-number {
          font-size: 38px;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 17px;
          color: #36b4e8;
          transition: color 0.3s ease;
        }

        .sbros-software__faq-circle--active .sbros-software__circle-number {
          color: #ffffff;
        }

        .sbros-software__circle-title {
          font-size: 17px;
          font-weight: 700;
          line-height: 1.5;
          max-width: 175px;
        }

        .sbros-software__circle-icon {
          position: absolute;
          bottom: 22px;
          right: 27px;
          width: 30px;
          height: 30px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 23px;
          font-weight: 600;
          color: #36b4e8;
          background: #edf9fe;
          transition: all 0.3s ease;
        }

        .sbros-software__faq-circle--active .sbros-software__circle-icon {
          background: #ffffff;
          color: #258ed0;
        }

        .sbros-software__faq-content {
          max-width: 1050px;
          margin: 0 auto;
        }

        .sbros-software__faq-panel {
          padding: 35px 40px;
          background: #f4f8ff;
          border: 1px solid #e2eaf5;
          border-radius: 16px;
          animation: sbrosFaqReveal 0.4s ease;
        }

        @keyframes sbrosFaqReveal {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .sbros-software__faq-panel-heading {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 25px;
        }

        .sbros-software__faq-panel-number {
          min-width: 58px;
          height: 58px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #36b4e8;
          color: #ffffff;
          font-size: 21px;
          font-weight: 800;
        }

        .sbros-software__faq-panel-heading h3 {
          color: #182d70;
          font-size: 23px;
          font-weight: 700;
          line-height: 1.4;
          margin: 0 0 5px;
        }

        .sbros-software__faq-panel-heading p {
          color: #748096;
          font-size: 15px;
          line-height: 1.6;
          margin: 0;
        }

        .sbros-software__faq-list {
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .sbros-software__faq-item {
          background: #ffffff;
          border: 1px solid #e0e6ef;
          border-radius: 12px;
          overflow: hidden;
          transition: border-color 0.3s ease,
                      box-shadow 0.3s ease;
        }

        .sbros-software__faq-item--open {
          border-color: #36b4e8;
          box-shadow: 0 5px 18px rgba(30, 80, 130, 0.06);
        }

        .sbros-software__faq-item-button {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 17px;
          min-height: 85px;
          padding: 18px 25px;
          cursor: pointer;
          border: none;
          background: transparent;
          text-align: left;
          font-family: inherit;
        }

        .sbros-software__faq-number {
          flex-shrink: 0;
          color: #36b4e8;
          font-size: 16px;
          font-weight: 700;
        }

        .sbros-software__faq-question {
          flex: 1;
          color: #182d70;
          font-size: 19px;
          font-weight: 700;
          line-height: 1.5;
        }

        .sbros-software__faq-toggle {
          flex-shrink: 0;
          width: 32px;
          height: 32px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #edf9fe;
          color: #36b4e8;
          font-size: 23px;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .sbros-software__faq-item--open .sbros-software__faq-toggle {
          background: #36b4e8;
          color: #ffffff;
        }

        .sbros-software__faq-answer {
          padding: 0 70px 22px;
          animation: sbrosFaqReveal 0.3s ease;
        }

        .sbros-software__faq-answer p {
          margin: 0;
          color: #707b8e;
          font-size: 16px;
          line-height: 1.8;
        }

        @media (max-width: 991px) {

          .sbros-software__faq-circles {
            gap: 20px;
          }

          .sbros-software__faq-circle {
            width: 190px;
            height: 190px;
          }

          .sbros-software__circle-number {
            font-size: 32px;
          }

          .sbros-software__circle-title {
            font-size: 15px;
          }

          .sbros-software__faq-panel {
            padding: 28px;
          }

          .sbros-software__faq-question {
            font-size: 17px;
          }

        }

        @media (max-width: 767px) {

          .sbros-software__faq {
            padding-top: 50px;
          }

          .sbros-software__faq-circles {
            grid-template-columns: 1fr;
            gap: 22px;
            margin: 35px auto;
          }

          .sbros-software__faq-circle {
            width: 200px;
            height: 200px;
          }

          .sbros-software__faq-panel {
            padding: 22px 15px;
          }

          .sbros-software__faq-panel-heading {
            gap: 12px;
          }

          .sbros-software__faq-panel-heading h3 {
            font-size: 18px;
          }

          .sbros-software__faq-panel-heading p {
            font-size: 13px;
          }

          .sbros-software__faq-panel-number {
            min-width: 45px;
            height: 45px;
            font-size: 17px;
          }

          .sbros-software__faq-item-button {
            gap: 10px;
            min-height: 75px;
            padding: 15px;
          }

          .sbros-software__faq-question {
            font-size: 15px;
          }

          .sbros-software__faq-answer {
            padding: 0 20px 20px 45px;
          }

          .sbros-software__faq-answer p {
            font-size: 14px;
          }

        }

      `}</style>

    </section>
  );
};

export default SoftwareDevelopment;
