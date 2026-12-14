
"use client";

import Link from "next/link";
import React, { useState } from "react";

type ServiceItem = {
  id: number;
  number: string;
  title: string;
  // listHeading: string;
  items: string[];
  buttonText: string;
  image: string;
  alt: string;
  icon: string;
  link: string;
  delay: string;
};

const servicesData: ServiceItem[] = [
  {
    id: 1,
    number: "01",
    title: "ERP Software Solutions",
    // listHeading: "Our ERP Solutions Include:",
    items: [
      "Business Process Management",
      "Inventory and Stock Management",
      "Sales and Purchase Management",
      "Employee and HR Management",
      "Financial and Accounts Management",
      "Business Reports and Analytics",
      "Workflow Management",
      "Centralised Business Information",
    ],
    buttonText: "Explore ERP Solutions",
    image: "/assets/images/speaker.webp",
    alt: "SBros Tech ERP Software Solutions",
    icon: "flaticon-ux-design",
    link: "/training-services",
    delay: ".3s",
  },
  {
    id: 2,
    number: "02",
    title: "Software Development",
    // listHeading: "Our Software Development Services Include:",
    items: [
      "Custom Software Development",
      "HRM and Payroll Solutions",
      "CRM and Customer Management",
      "Workflow Automation",
      "Custom Web Application Development",
      "AI and Business Automation",
      "Mobile App Development",
      "Cloud and API Integration",
      "Software Maintenance and Support",
    ],
    buttonText: "Explore Software Development",
    image: "/assets/images/user.webp",
    alt: "Software Development Services",
    icon: "flaticon-management",
    link: "/software-development",
    delay: ".5s",
  },
  {
    id: 3,
    number: "03",
    title: "Digital Marketing",
    // listHeading: "Our Digital Marketing Services Include:",
    items: [
      "Search Engine Optimization (SEO)",
      "Local SEO",
      "Social Media Marketing",
      "Google Ads and PPC",
      "Content Marketing",
      "Email Marketing",
      "Online Branding",
      "Social Media Management",
      "Online Reputation Management",
      "Analytics and Reporting",
    ],
    buttonText: "Explore Digital Marketing",
    image: "/assets/images/man.webp",
    alt: "Digital Marketing Services",
    icon: "flaticon-digital-marketing",
    link: "/digital-marketing",
    delay: ".7s",
  },
  {
    id: 4,
    number: "04",
    title: "Website Development",
    // listHeading: "Our Website Development Services Include:",
    items: [
      "Business Website Development",
      "Corporate Website Design",
      "E-Commerce Website Development",
      "WordPress Website Development",
      "Responsive Web Design",
      "Custom Web Solutions",
      "Web Portals",
      "UI/UX Design",
      "Website Maintenance and Revamping",
      "Hosting and Technical Support",
    ],
    buttonText: "Explore Website Development",
    image: "/assets/images/seo.webp",
    alt: "Website Development Services",
    icon: "flaticon-software-application",
    link: "/website-development",
    delay: ".9s",
  },
  {
    id: 5,
    number: "05",
    title: "Network & Security System",
    // listHeading: "Our Network and Security Services Include:",
    items: [
      "Network Installation and Setup",
      "CCTV Camera Installation",
      "Security System Solutions",
      "Network Configuration",
      "Security System Maintenance and Support",
    ],
    buttonText: "Explore Network and Security",
    image: "/assets/images/electrician.webp",
    alt: "Network and Security Solutions",
    icon: "flaticon-graph",
    link: "/network-security",
    delay: "1s",
  },
  {
    id: 6,
    number: "06",
    title: "Graphic Design",
    // listHeading: "Our Graphic Design Services Include:",
    items: [
      "Logo Design",
      "Brand Identity Design",
      "Social Media Creatives",
      "Promotional Posters and Banners",
      "Marketing Materials",
      "Business Design Creatives",
    ],
    buttonText: "Explore Graphic Design",
    image: "/assets/images/design.webp",
    alt: "Creative Graphic Design Services",
    icon: "flaticon-internet",
    link: "/graphic-design",
    delay: "1.3s",
  },
];

const whyChooseData = [
  {
    number: "01",
    icon: "fas fa-layer-group",
    title: "Complete IT Solutions",
    description:
      "Access ERP, software development, website development, digital marketing, graphic design and networking services through one technology partner.",
  },
  {
    number: "02",
    icon: "fas fa-bullseye",
    title: "Business-Focused Solutions",
    description:
      "We understand your business requirements and focus on providing solutions that support your goals.",
  },
  {
    number: "03",
    icon: "fas fa-cogs",
    title: "Smart ERP and Software Solutions",
    description:
      "Simplify business processes and improve operational efficiency with suitable ERP and software solutions.",
  },
  {
    number: "04",
    icon: "fas fa-lightbulb",
    title: "Technology and Creativity",
    description:
      "We combine technical knowledge and creative thinking to deliver practical digital solutions.",
  },
  {
    number: "05",
    icon: "fas fa-headset",
    title: "Continuous Support",
    description:
      "We focus on maintaining service quality and supporting your ongoing technology requirements.",
  },
];

const processData = [
  {
    number: "01",
    icon: "fas fa-comments",
    title: "Understand",
    description:
      "We understand your business requirements, challenges and project objectives.",
  },
  {
    number: "02",
    icon: "fas fa-clipboard-list",
    title: "Plan",
    description:
      "We identify suitable technology solutions and prepare a clear project approach.",
  },
  {
    number: "03",
    icon: "fas fa-code",
    title: "Develop",
    description:
      "Our team works on developing the solution based on your requirements.",
  },
  {
    number: "04",
    icon: "fas fa-rocket",
    title: "Deliver",
    description:
      "We deliver the completed solution and provide relevant technical support.",
  },
];

const faqData = [
  {
    category: "Our IT Services",
    icon: "fas fa-laptop-code",
    questions: [
      {
        question: "What services does SBros Tech provide?",
        answer:
          "SBros Tech provides ERP software solutions, software development, website development, digital marketing, graphic design, network and security solutions, and training programs.",
      },
      {
        question: "Can I get multiple IT services from SBros Tech?",
        answer:
          "Yes. You can discuss multiple project requirements with our team and explore suitable IT and digital services based on your business needs.",
      },
      {
        question:
          "Does SBros Tech provide IT services in Nagercoil and Kanyakumari?",
        answer:
          "Yes. We serve businesses in Nagercoil, Kanyakumari and surrounding areas with different IT and digital solutions.",
      },
    ],
  },
  {
    category: "ERP and Software Solutions",
    icon: "fas fa-database",
    questions: [
      {
        question: "Does SBros Tech provide ERP software solutions?",
        answer:
          "Yes. We provide ERP software solutions to help businesses organise their operations, manage business processes and improve operational efficiency.",
      },
      {
        question: "How can ERP software help my business?",
        answer:
          "ERP software helps bring different business operations together, organise information, simplify workflows and support better business management.",
      },
      {
        question: "Does SBros Tech develop custom software for businesses?",
        answer:
          "Yes. We develop custom software solutions, including HRM, payroll, CRM and web applications based on business requirements.",
      },
    ],
  },
  {
    category: "Website and Digital Services",
    icon: "fas fa-globe",
    questions: [
      {
        question: "Does SBros Tech provide website development services?",
        answer:
          "Yes. We develop business websites, corporate websites, e-commerce websites and WordPress websites based on your requirements.",
      },
      {
        question: "Does SBros Tech offer SEO and digital marketing services?",
        answer:
          "Yes. Our digital marketing services include SEO, local SEO, social media marketing, Google Ads, content marketing and online branding.",
      },
      {
        question: "How can I get a quotation for my project?",
        answer:
          "You can contact our team through the website enquiry form, phone or email. Share your project requirements, and our team will discuss the suitable solution with you.",
      },
    ],
  },
];

const Service = () => {
  const [activeCard, setActiveCard] = useState<number | null>(null);
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const toggleCard = (id: number) => {
    setActiveCard((current) => (current === id ? null : id));
  };

  const toggleFaq = (id: string) => {
    setActiveFaq((current) => (current === id ? null : id));
  };

  return (
    <>
      <div className="it-service-2__area pt-120 pb-90 sbros-service-page">
        <div className="container">

          {/* SECTION TITLE */}
          <div className="row">
            <div className="col-12">
              <div className="sbros-services-heading text-center mb-50">
                <span className="sbros-services-subtitle">
                  OUR SERVICES
                </span>

                <h2 className="sbros-services-title">
                  Smart IT and Digital Solutions for{" "}
                  <span>Businesses in Nagercoil</span>
                </h2>

                <p className="sbros-services-description">
                  SBros Tech provides reliable IT and digital services to help
                  businesses improve their operations, build a strong online
                  presence and achieve business growth. From ERP and software
                  development to website development, digital marketing,
                  graphic design and network security, we offer practical
                  solutions designed around your business requirements.
                </p>
              </div>
            </div>
          </div>

          {/* SERVICE CARDS */}
          <div className="row">
            {servicesData.map((service) => (
              <div
                key={service.id}
                className="col-xl-4 col-lg-4 col-md-6 mb-30 wow itfadeUp"
                data-wow-duration=".9s"
                data-wow-delay={service.delay}
              >
                <div className="it-service-2__item p-relative fix sbros-hover-card">

                  {/* SERVICE IMAGE */}
                  <div className="it-service-2__thumb fix p-relative">
                    <img
                      className="w-100"
                      src={service.image}
                      alt={service.alt}
                    />
                  </div>

                  {/* NORMAL CARD CONTENT */}
                  <div className="it-service-2__wrapper fix sbros-card-default">
                    <div className="it-service-2__content-box text-center">
                      <div className="it-service-2__top sbros-card-title-row">

                        <div className="it-service-2__icon">
                          <span>
                            <i className={service.icon}></i>
                          </span>
                        </div>

                        <Link href={service.link}>
                          <h5 className="it-service-2__title-sm">
                            {service.title}
                          </h5>
                        </Link>

                      </div>
                    </div>
                  </div>

                  {/* MOBILE TOGGLE */}
                  <button
                    type="button"
                    className="sbros-overlay-toggle"
                    aria-label={
                      activeCard === service.id
                        ? "Close service details"
                        : "View service details"
                    }
                    aria-expanded={activeCard === service.id}
                    aria-controls={`service-overlay-${service.id}`}
                    onClick={() => toggleCard(service.id)}
                  >
                    <i
                      className={
                        activeCard === service.id
                          ? "fas fa-times"
                          : "fas fa-plus"
                      }
                    ></i>
                  </button>

                  {/* HOVER DETAILS OVERLAY */}
                  <div
                    id={`service-overlay-${service.id}`}
                    className={`sbros-service-overlay ${
                      activeCard === service.id
                        ? "sbros-overlay-active"
                        : ""
                    }`}
                  >
                    <div className="sbros-overlay-content">

                      <div className="sbros-overlay-header">
                        <h5 className="sbros-overlay-title">
                          {service.number}. {service.title}
                        </h5>
                      </div>

                      <div className="sbros-overlay-details">
                        {/* <strong className="sbros-overlay-list-heading">
                          {service.listHeading}
                        </strong> */}

                        <ul className="sbros-overlay-list">
                          {service.items.map((item, index) => (
                            <li key={index}>
                              <i className="fas fa-check-circle"></i>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="sbros-overlay-footer">
                        <Link
                          href={service.link}
                          className="sbros-overlay-readmore"
                        >
                          {service.buttonText}
                          <i className="fas fa-arrow-right"></i>
                        </Link>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* =====================================
          WHY CHOOSE SBROS TECH
      ===================================== */}
      <section className="sbros-why-section">
        <div className="container">

          <div className="sbros-section-heading text-center">
            <span className="sbros-section-subtitle">
              WHY CHOOSE SBROS TECH?
            </span>

            <h2 className="sbros-section-title">
              Your Trusted IT Solutions Partner for{" "}
              <span>Business Growth</span>
            </h2>

            <p className="sbros-section-description">
              Choosing the right technology partner can make a difference in
              your business operations and growth. At SBros Tech, we focus on
              understanding your requirements and providing suitable IT and
              digital solutions.
            </p>
          </div>

          <div className="row">
            {whyChooseData.map((item) => (
              <div
                className="col-xl-4 col-lg-4 col-md-6 mb-30"
                key={item.number}
              >
                <div className="sbros-why-card">

                  <div className="sbros-why-card-top">
                    <span className="sbros-why-number">
                      {item.number}
                    </span>

                    <div className="sbros-why-icon">
                      <i className={item.icon}></i>
                    </div>
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  <div className="sbros-why-bottom-line"></div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================
          OUR WORKING PROCESS
      ===================================== */}
      <section className="sbros-process-section">
        <div className="container">

          <div className="sbros-section-heading text-center">
            <span className="sbros-section-subtitle">
              HOW WE WORK
            </span>

            <h2 className="sbros-section-title">
              Our <span>Working Process</span>
            </h2>

            <p className="sbros-section-description">
              From understanding your needs to delivering solutions, we follow
              a clear process to work towards your business objectives.
            </p>
          </div>

          <div className="row sbros-process-row">
            {processData.map((item, index) => (
              <div
                className="col-xl-3 col-lg-3 col-md-6 mb-30"
                key={item.number}
              >
                <div className="sbros-process-card">

                  <div className="sbros-process-number">
                    {item.number}
                  </div>

                  <div className="sbros-process-icon">
                    <i className={item.icon}></i>
                  </div>

                  <h4>{item.title}</h4>

                  <p>{item.description}</p>

                  {index !== processData.length - 1 && (
                    <div className="sbros-process-arrow">
                      <i className="fas fa-arrow-right"></i>
                    </div>
                  )}

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================
          OUR SERVICE LOCATIONS
      ===================================== */}
      <section className="sbros-location-section">
        <div className="container">

          <div className="sbros-location-box">

            <div className="sbros-location-icon">
              <i className="fas fa-map-marker-alt"></i>
            </div>

            <div className="sbros-location-content">
              <span className="sbros-section-subtitle">
                OUR SERVICE LOCATIONS
              </span>

              <h2 className="sbros-section-title">
                Serving Businesses in{" "}
                <span>Nagercoil and Kanyakumari</span>
              </h2>

              <p>
                SBros Tech provides ERP software solutions, software
                development, website development, digital marketing, graphic
                design, training and network security services for businesses
                in Nagercoil, Kanyakumari and surrounding areas.
              </p>

              <p>
                Whether you want to improve business operations through ERP
                software, build a professional website or strengthen your
                online presence, our team is ready to understand your
                requirements and help you find the right solution.
              </p>

              <Link
                href="/contact-us"
                className="sbros-location-button"
              >
                Contact Our Team
                <i className="fas fa-arrow-right"></i>
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* =====================================
          FREQUENTLY ASKED QUESTIONS
      ===================================== */}
      <section className="sbros-faq-section">
        <div className="container">

          <div className="sbros-section-heading text-center">
            <span className="sbros-section-subtitle">
              FAQ
            </span>

            <h2 className="sbros-section-title">
              Frequently Asked <span>Questions</span>
            </h2>

            <p className="sbros-section-description">
              Find answers to common questions about our IT services, ERP
              software solutions, website development and digital services.
            </p>
          </div>

          <div className="sbros-faq-wrapper">
            {faqData.map((category, categoryIndex) => (
              <div
                className="sbros-faq-category"
                key={category.category}
              >

                <div className="sbros-faq-category-heading">
                  <div className="sbros-faq-category-icon">
                    <i className={category.icon}></i>
                  </div>

                  <h3>{categoryIndex + 1}. {category.category}</h3>
                </div>

                <div className="sbros-faq-list">
                  {category.questions.map((faq, questionIndex) => {
                    const faqId = `${categoryIndex}-${questionIndex}`;
                    const isActive = activeFaq === faqId;

                    return (
                      <div
                        className={`sbros-faq-item ${
                          isActive ? "sbros-faq-active" : ""
                        }`}
                        key={faqId}
                      >

                        <button
                          type="button"
                          className="sbros-faq-question"
                          onClick={() => toggleFaq(faqId)}
                          aria-expanded={isActive}
                        >
                          <span className="sbros-faq-question-text">
                            <span className="sbros-faq-question-number">
                              {String(questionIndex + 1).padStart(2, "0")}
                            </span>

                            {faq.question}
                          </span>

                          <span className="sbros-faq-toggle">
                            <i
                              className={
                                isActive
                                  ? "fas fa-minus"
                                  : "fas fa-plus"
                              }
                            ></i>
                          </span>
                        </button>

                        <div
                          className={`sbros-faq-answer ${
                            isActive ? "sbros-faq-answer-open" : ""
                          }`}
                        >
                          <div className="sbros-faq-answer-inner">
                            <p>{faq.answer}</p>
                          </div>
                        </div>

                      </div>
                    );
                  })}
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* =====================================
          FINAL CALL TO ACTION
      ===================================== */}
      <section className="sbros-final-cta">
        <div className="container">

          <div className="sbros-final-cta-content">

            <div className="sbros-cta-icon">
              <i className="fas fa-headset"></i>
            </div>

            <span className="sbros-cta-subtitle">
            LET&apos;S BUILD SOMETHING GREAT
            </span>

            <h2>
              Looking for the Right IT and ERP Solutions for Your Business?
            </h2>

            <p>
              Whether you need ERP software, custom software development,
              website development, digital marketing or other IT services,
              SBros Tech is ready to help you find the right technology
              solutions.
            </p>

            <p>
             Let&apos;s understand your business requirements and turn your ideas
into 
              into practical solutions.
            </p>

            <Link href="/contact-us" className="sbros-final-cta-button">
              Get in Touch
              <i className="fas fa-arrow-right"></i>
            </Link>

          </div>

        </div>
      </section>
    </>
  );
};

export default Service;
