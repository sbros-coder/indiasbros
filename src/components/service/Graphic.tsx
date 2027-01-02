"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

const services = [
  {
    number: "01",
    icon: "✳",
    title: "Logo Design",
    subtitle: "Create a Logo That Represents Your Brand",
    description:
      "Your logo is an important part of your brand identity. We create distinctive logo designs that reflect your business values and help your brand become recognisable.",
    tag: "Brand Identity",
  },
  {
    number: "02",
    icon: "◈",
    title: "Brand Identity Design",
    subtitle: "Build a Consistent and Recognisable Brand",
    description:
      "Create a professional visual identity with consistent colours, typography and design elements that can be used across your marketing materials.",
    tag: "Visual Identity",
  },
  {
    number: "03",
    icon: "▧",
    title: "Social Media Design",
    subtitle: "Make Your Social Media Presence More Engaging",
    description:
      "Communicate your brand message through creative social media designs, promotional posts and visual content for your audience.",
    tag: "Digital Creative",
  },
  {
    number: "04",
    icon: "▤",
    title: "Brochure & Flyer Design",
    subtitle: "Present Your Business Information Professionally",
    description:
      "Promote your products and services through well-organised brochures and flyers that communicate important information clearly.",
    tag: "Print Design",
  },
  {
    number: "05",
    icon: "▣",
    title: "Poster & Banner Design",
    subtitle: "Promote Your Business, Events and Offers",
    description:
      "Make your promotions more noticeable with creative poster and banner designs for campaigns, events and advertisements.",
    tag: "Promotional Design",
  },
  {
    number: "06",
    icon: "⌘",
    title: "Digital Ad Creatives",
    subtitle: "Create Visuals for Your Advertising Campaigns",
    description:
      "We create advertising graphics suitable for websites and digital marketing campaigns to communicate your message effectively.",
    tag: "Ad Creative",
  },
  {
    number: "07",
    icon: "▦",
    title: "Business Cards & Stationery",
    subtitle: "Give Your Business a Professional Identity",
    description:
      "Present your business consistently through professionally designed business cards, letterheads, envelopes and ID cards.",
    tag: "Business Essentials",
  },
  {
    number: "08",
    icon: "⬡",
    title: "Packaging & Label Design",
    subtitle: "Make Your Products Stand Out",
    description:
      "Create attractive packaging and label designs that communicate product information and strengthen your product presentation.",
    tag: "Product Design",
  },
];

const pillars = [
  {
    number: "01",
    icon: "✳",
    title: "Tell Your Brand Story",
    description:
      "Every design element communicates something about your business. We create visuals that represent your identity and message.",
  },
  {
    number: "02",
    icon: "◎",
    title: "Build Brand Recognition",
    description:
      "Consistent colours, typography and design elements help customers recognise and remember your business.",
  },
  {
    number: "03",
    icon: "✦",
    title: "Create a Professional Impression",
    description:
      "Well-planned designs help present your products and services clearly and build confidence in your brand.",
  },
];

const deliverables = [
  {
    number: "01",
    icon: "⌘",
    title: "Source Files",
    description: "Editable working files of your approved designs.",
  },
  {
    number: "02",
    icon: "▧",
    title: "Print-Ready Artwork",
    description: "High-resolution files prepared for professional printing.",
  },
  {
    number: "03",
    icon: "▣",
    title: "Web & Social Media Formats",
    description: "Design files in suitable sizes for websites and social platforms.",
  },
  {
    number: "04",
    icon: "◈",
    title: "Brand Guidelines",
    description: "Colour, font and usage guidelines for consistent branding.",
  },
];

const process = [
  {
    number: "01",
    title: "Understand",
    description:
      "We learn about your business, target audience, brand identity and design requirements.",
  },
  {
    number: "02",
    title: "Create",
    description:
      "We develop creative design concepts based on your ideas and business goals.",
  },
  {
    number: "03",
    title: "Refine",
    description:
      "We review your feedback and make the required improvements to the design.",
  },
  {
    number: "04",
    title: "Deliver",
    description:
      "We prepare and deliver the approved designs in suitable digital or print formats.",
  },
];

const themes = [
  {
    name: "Sky Blue",
    color: "#35aee8",
    background: "linear-gradient(135deg, #35aee8, #1356a6)",
    accent: "#bceeff",
  },
  {
    name: "Creative Coral",
    color: "#f16b59",
    background: "linear-gradient(135deg, #f16b59, #a82d47)",
    accent: "#ffe0d6",
  },
  {
    name: "Fresh Green",
    color: "#269c78",
    background: "linear-gradient(135deg, #269c78, #075b50)",
    accent: "#c8ffdf",
  },
  {
    name: "Royal Purple",
    color: "#8b5cf6",
    background: "linear-gradient(135deg, #8b5cf6, #43218f)",
    accent: "#e9d5ff",
  },
  {
    name: "Midnight",
    color: "#172554",
    background: "linear-gradient(135deg, #253b78, #090e2b)",
    accent: "#91dfff",
  },
];


const heroThemes = [
  {
    name: "Sky Blue",
    color: "#35aee8",
    background: "linear-gradient(135deg, #35aee8, #1356a6)",
  },
  {
    name: "Creative Coral",
    color: "#f16b59",
    background: "linear-gradient(135deg, #f16b59, #a82d47)",
  },
  {
    name: "Fresh Green",
    color: "#269c78",
    background: "linear-gradient(135deg, #269c78, #075b50)",
  },
  {
    name: "Royal Purple",
    color: "#8b5cf6",
    background: "linear-gradient(135deg, #8b5cf6, #43218f)",
  },
];

const faqGroups = [
  {
    category: "Graphic Design Services",
    questions: [
      {
        question: "How can I choose the right graphic design service for my business?",
        answer:
          "The right design depends on your business goals, brand identity and target audience. Our team can understand your requirements and help you identify a suitable design solution. Contact our team to discuss your ideas.",
      },
      {
        question: "What graphic design services does SBros Tech provide?",
        answer:
          "SBros Tech provides logo design, brand identity design, social media design, brochure and flyer design, poster and banner design, digital ad creatives, business cards, stationery, packaging and label design.",
      },
      {
        question: "Does SBros Tech create designs for both digital and print use?",
        answer:
          "Yes. We prepare designs for digital platforms and print materials based on the intended use and project requirements.",
      },
    ],
  },
  {
    category: "Branding & Creative Design",
    questions: [
      {
        question: "Can SBros Tech help create a brand identity for a new business?",
        answer:
          "Yes. We create logo designs and visual identity elements that help new businesses establish a consistent and recognisable brand image.",
      },
      {
        question: "Does SBros Tech design social media posts and advertising creatives?",
        answer:
          "Yes. We create social media graphics and digital advertising creatives to help businesses communicate promotions, services and brand messages.",
      },
      {
        question: "Can I get brochures, flyers and business cards designed?",
        answer:
          "Yes. We provide brochure, flyer, business card, letterhead, envelope and other business stationery design services.",
      },
    ],
  },
  {
    category: "Projects & Design Delivery",
    questions: [
      {
        question: "How can I start a graphic design project with SBros Tech?",
        answer:
          "You can share your design ideas, business details and project requirements with our team. We will understand your needs and discuss the next steps. Contact our team to get started.",
      },
      {
        question: "Will I receive high-quality files for my completed designs?",
        answer:
          "Yes. Approved designs can be prepared in suitable formats for digital use and professional printing. Editable source files and other deliverables can be discussed based on the project.",
      },
      {
        question: "Can SBros Tech redesign my existing brand materials?",
        answer:
          "Yes. We can work on refreshing existing design materials based on your requirements, helping maintain a more consistent and professional visual identity.",
      },
    ],
  },
];

export default function Graphic() {
  const [activeTheme, setActiveTheme] = useState(0);
  const [activeHeroTheme, setActiveHeroTheme] = useState(0);
  const [activeGroup, setActiveGroup] = useState(0);
  const [activeFaq, setActiveFaq] = useState<string | null>("0-0");

  const selectedTheme = themes[activeTheme];
  const selectedHeroTheme = heroThemes[activeHeroTheme];

  const toggleFaq = (id: string) => {
    setActiveFaq((current) => (current === id ? null : id));
  };

  return (
    <main className="sbros-graphic-page">
      {/* HERO */}
      <section className="sg-hero">
        <div className="sg-container sg-hero-grid">
          <div className="sg-hero-content">
            <span className="sg-eyebrow">
              <span className="sg-eyebrow-dot" />
              CREATIVE DESIGN STUDIO · SBROS TECH
            </span>

            <h1 style={{ fontSize: "clamp(2.5rem, 4.5vw, 4.5rem)" }}>
              Creative Graphic Design
              <span> That Makes Your Brand Unforgettable.</span>
            </h1>

            <p className="sg-hero-description">
              Create a memorable brand identity with professional graphic
              design services from SBros Tech. We transform your ideas into
              meaningful visual designs that help businesses communicate
              their message, build recognition and connect with their audience.
            </p>

            <p className="sg-hero-location">
              Serving businesses in <strong>Nagercoil</strong>,{" "}
              <strong>Kanyakumari</strong> and beyond.
            </p>

            <div className="sg-hero-actions">
              <Link href="/contact-us" className="sg-btn sg-btn-primary">
                Start Your Design Project <span>↗</span>
              </Link>
              
            </div>

            <div className="sg-hero-points">
              <span><i>✓</i> Brand-focused creativity</span>
              <span><i>✓</i> Digital & print designs</span>
              <span><i>✓</i> Professional execution</span>
            </div>
          </div>

          <div className="sg-hero-art">
            <div className="sg-art-orbit sg-orbit-one" />
            <div className="sg-art-orbit sg-orbit-two" />

            <div className="sg-art-main">
              <div className="sg-art-topline">
                <span>SBROS CREATIVE LAB</span>
                <span>01 / 05</span>
              </div>

              <div
                className="sg-art-poster"
                style={{ background: selectedHeroTheme.background, padding: "18px" }}
              >
                <Image
                  src="/assets/images/graphic-tablet.webp"
                  alt="Graphic designer working on creative design projects"
                  width={600}
                  height={450}
                  className="sg-hero-image"
                  style={{
                    display: "block",
                    width: "100%",
                    height: "auto",
                    maxHeight: "100%",
                    objectFit: "contain",
                    objectPosition: "center",
                    margin: "auto",
                  }}
                />
              </div>

              <div className="sg-art-footer">
                <span>VISUAL IDENTITY</span>
                <span className="sg-art-footer-mark">✳</span>
                <span>CREATIVE DIRECTION</span>
              </div>
            </div>

            <div className="sg-floating-card sg-floating-top">
              <span>✳</span>
              <div><strong>Creative</strong><small>By design</small></div>
            </div>

            <div className="sg-floating-card sg-floating-bottom">
              <span className="sg-floating-colours">
                {heroThemes.map((item, index) => (
                  <button
                    type="button"
                    key={item.name}
                    aria-label={`Change graphic frame to ${item.name}`}
                    aria-pressed={activeHeroTheme === index}
                    title={item.name}
                    onClick={() => setActiveHeroTheme(index)}
                    style={{
                      background: "transparent",
                      border: 0,
                      padding: 0,
                      cursor: "pointer",
                    }}
                  >
                    <i style={{ background: item.color }} />
                  </button>
                ))}
              </span>
              <div><strong>Brand colours</strong><small>Made consistent</small></div>
            </div>
          </div>
        </div>
        <div className="sg-hero-bottom">
          <span>DESIGN WITH PURPOSE</span>
          <span>SCROLL TO EXPLORE ↓</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="sg-intro">
        <div className="sg-container">
          <div className="sg-intro-heading">
            <div>
              <span className="sg-eyebrow">DESIGN WITH PURPOSE</span>
              <h2>
                More Than Design.
                <span> Build a Stronger Brand.</span>
              </h2>
            </div>
            <p>
              Good graphic design is not just about appearance. It helps
              communicate your brand story, create recognition and build trust
              with your customers.
            </p>
          </div>

          <div className="sg-pillar-grid">
            {pillars.map((item) => (
              <article className="sg-pillar-card" key={item.number}>
                <div className="sg-pillar-top">
                  <span className="sg-pillar-icon">{item.icon}</span>
                  <span className="sg-pillar-number">{item.number}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="sg-pillar-arrow">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="sg-services" id="graphic-services">
        <div className="sg-container">
          <div className="sg-section-heading">
            <div>
              <span className="sg-eyebrow">OUR CREATIVE CAPABILITIES</span>
              <h2>
                Graphic Design Services
                <span> For Every Brand.</span>
              </h2>
            </div>
            <p>
              From creative concepts to final artwork, we create visual
              solutions that help your business communicate effectively
              across digital and print platforms.
            </p>
          </div>

          <div className="sg-service-grid">
            {services.map((service) => (
              <article className="sg-service-card" key={service.number}>
                <div className="sg-service-card-top">
                  <span className="sg-service-icon">{service.icon}</span>
                  <span className="sg-service-number">{service.number}</span>
                </div>
                <span className="sg-service-tag">{service.tag}</span>
                <h3>{service.title}</h3>
                <h4>{service.subtitle}</h4>
                <p>{service.description}</p>
                <Link
                  href="/contact-us"
                  className="sg-service-link"
                  aria-label={`Enquire about ${service.title}`}
                >
                  Discuss this service <span>↗</span>
                </Link>
                <span className="sg-service-decoration">{service.icon}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BRAND EXPERIENCE */}
      <section className="sg-brand-section">
        <div className="sg-container sg-brand-grid">
          <div className="sg-brand-visual">
            <div
              className="sg-brand-panel"
              style={{ background: selectedTheme.background }}
            >
              <div className="sg-brand-panel-top">
                <span>SBROS TECH · BRAND STUDIO</span>
                <span>✳</span>
              </div>

              <div className="sg-brand-symbol">B<span>.</span></div>

              <div className="sg-brand-panel-copy">
                <span>YOUR BRAND. YOUR STORY.</span>
                <h3>
                  Make Your Brand
                  <strong style={{ color: selectedTheme.accent }}>
                    Impossible to Ignore.
                  </strong>
                </h3>
              </div>

              <div className="sg-brand-panel-bottom">
                <span>VISUAL IDENTITY</span>
                <span>EST. SBROS TECH</span>
              </div>
            </div>

            <div className="sg-theme-picker">
              <span>EXPLORE BRAND COLOURS</span>
              <div className="sg-theme-options">
                {themes.map((item, index) => (
                  <button
                    type="button"
                    key={item.name}
                    aria-label={`Preview ${item.name} theme`}
                    aria-pressed={activeTheme === index}
                    title={item.name}
                    className={activeTheme === index ? "active" : ""}
                    style={{ background: item.color }}
                    onClick={() => setActiveTheme(index)}
                  />
                ))}
              </div>
              <strong>{selectedTheme.name}</strong>
            </div>
          </div>

          <div className="sg-brand-content">
            <span className="sg-eyebrow">WHY SBROS TECH?</span>
            <h2>
              Creative Solutions.
              <span> Consistent Quality.</span>
            </h2>
            <p>
              Choosing the right graphic design partner helps your business
              maintain a professional and consistent brand identity. At SBros
              Tech, we combine creativity, attention to detail and your
              business objectives to create meaningful designs.
            </p>

            <div className="sg-benefit-list">
              <div>
                <span>01</span>
                <section>
                  <h3>Brand-Focused Creativity</h3>
                  <p>Designs that reflect your identity, message and goals.</p>
                </section>
              </div>
              <div>
                <span>02</span>
                <section>
                  <h3>Professional Visual Quality</h3>
                  <p>Clean layouts and thoughtful design details.</p>
                </section>
              </div>
              <div>
                <span>03</span>
                <section>
                  <h3>Digital and Print Designs</h3>
                  <p>Artwork prepared for your intended requirements.</p>
                </section>
              </div>
              <div>
                <span>04</span>
                <section>
                  <h3>Collaborative Approach</h3>
                  <p>Your ideas and feedback remain part of the process.</p>
                </section>
              </div>
            </div>

            <Link href="/contact-us" className="sg-text-link">
              Create with SBros Tech <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="sg-deliverables">
        <div className="sg-container">
          <div className="sg-deliver-heading">
            <span className="sg-eyebrow">THE FINISHING TOUCH</span>
            <h2>
              Your Designs.
              <span> Ready for the Real World.</span>
            </h2>
            <p>
              We prepare approved designs in suitable formats so you can use
              them across different platforms, online and in print.
            </p>
          </div>

          <div className="sg-deliver-grid">
            {deliverables.map((item) => (
              <article className="sg-deliver-card" key={item.number}>
                <span className="sg-deliver-number">{item.number}</span>
                <span className="sg-deliver-icon">{item.icon}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="sg-process">
        <div className="sg-container">
          <div className="sg-process-heading">
            <span className="sg-eyebrow">FROM CONCEPT TO CREATION</span>
            <h2>
              A Creative Process.
              <span> A Clear Direction.</span>
            </h2>
            <p>
              A clear, collaborative process helps keep your project organised
              from the initial discussion to final delivery.
            </p>
          </div>

          <div className="sg-process-grid">
            {process.map((step) => (
              <article className="sg-process-card" key={step.number}>
                <div className="sg-process-number">{step.number}</div>
                <span className="sg-process-line" />
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL SEO */}
      <section className="sg-local">
        <div className="sg-container sg-local-inner">
          <div className="sg-local-symbol">✳</div>
          <div>
            <span className="sg-eyebrow">LOCAL CREATIVE PARTNER</span>
            <h2>
              Graphic Design Services in
              <span> Nagercoil & Kanyakumari.</span>
            </h2>
            <p>
              SBros Tech provides graphic design services for businesses
              looking to build a strong and consistent brand identity. From
              logo and branding to social media creatives, brochures, posters
              and packaging designs, we help turn your ideas into professional
              visuals.
            </p>
            <p>
              We serve businesses in Nagercoil, Kanyakumari and surrounding
              areas with creative design solutions based on their requirements.
              Whether you are launching a new business or refreshing your
              existing brand, our team is ready to help.
            </p>
            <Link href="/contact-us" className="sg-btn sg-btn-primary">
              Talk About Your Project <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="sgq" id="graphic-faq">
        <div className="sgq-wrap">
          <header className="sgq-head">
            <span className="sgq-eyebrow">NEED TO KNOW?</span>
            <h2>
              Frequently Asked
              <span> Questions.</span>
            </h2>
            <p>
              Find answers to common questions about our graphic design
              services, branding and project delivery.
            </p>
          </header>

          <div className="sgq-board" data-group={activeGroup}>
            <aside className="sgq-side">
              <div className="sgq-swatches">
                {faqGroups.map((group, groupIndex) => (
                  <button
                    type="button"
                    key={group.category}
                    className={`sgq-swatch ${
                      activeGroup === groupIndex ? "is-active" : ""
                    }`}
                    aria-pressed={activeGroup === groupIndex}
                    onClick={() => {
                      setActiveGroup(groupIndex);
                      setActiveFaq(`${groupIndex}-0`);
                    }}
                  >
                    <b>0{groupIndex + 1}</b>
                    <span>{group.category}</span>
                    <small>{group.questions.length} questions</small>
                    <em aria-hidden="true">↗</em>
                  </button>
                ))}
              </div>

              <div className="sgq-help">
                <strong>Still have questions?</strong>
                <Link href="/contact-us">Talk to our team ↗</Link>
              </div>
            </aside>

            <div className="sgq-panel">
              <div className="sgq-panel-top">
                <h3>{faqGroups[activeGroup].category}</h3>
                <span>{faqGroups[activeGroup].questions.length} questions</span>
              </div>

              {faqGroups[activeGroup].questions.map((item, questionIndex) => {
                const id = `${activeGroup}-${questionIndex}`;
                const isOpen = activeFaq === id;

                return (
                  <div
                    className={`sgq-item ${isOpen ? "is-open" : ""}`}
                    key={item.question}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => toggleFaq(id)}
                    >
                      <span className="sgq-qno">Q{questionIndex + 1}</span>
                      <span>{item.question}</span>
                      <i className="sgq-toggle" aria-hidden="true" />
                    </button>

                    <div className="sgq-answer">
                      <div>
                        <p>{item.answer}</p>

                        {questionIndex === 0 && (
                          <Link href="/contact-us" className="sgq-cta">
                            Contact Us <span>↗</span>
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

     
    </main>
  );
}