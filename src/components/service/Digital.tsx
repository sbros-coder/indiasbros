"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* =========================================================
   DIGITAL MARKETING SERVICES
========================================================= */

const services = [
  {
    number: "01",
    icon: "⌕",
    title: "Search Engine Optimization (SEO)",
    subtitle: "Improve Your Website's Visibility on Search Engines",
    description:
      "Make your website easier to discover through effective SEO strategies. We focus on improving website content, technical performance and search relevance to help businesses attract organic traffic.",
    features: [
      "On-Page SEO", "Off-Page SEO", "Technical SEO", "Keyword Research",
      "Website SEO Audit", "Competitor Analysis", "Link Building",
      "SEO Performance Monitoring",
    ],
  },
  {
    number: "02",
    icon: "⌖",
    title: "Local SEO",
    subtitle: "Connect with Customers Searching Near Them",
    description:
      "Improve your local online visibility and help nearby customers discover your business. Our Local SEO strategies focus on strengthening your presence in local search results and Google Maps.",
    features: [
      "Google Business Profile Optimization", "Local Keyword Research",
      "Local Business Listings", "Local Citation Building",
      "Review and Reputation Management", "Location-Based SEO Optimization",
    ],
  },
  {
    number: "03",
    icon: "#",
    title: "Social Media Marketing",
    subtitle: "Build Your Brand and Connect with Your Audience",
    description:
      "Create meaningful connections with your audience through strategic social media marketing. We help businesses maintain an active social presence, improve engagement and communicate their brand effectively.",
    features: [
      "Facebook Marketing", "Instagram Marketing", "LinkedIn Marketing",
      "Social Media Strategy", "Social Media Page Management",
      "Post and Reels Planning", "Audience Engagement",
      "Social Media Performance Analysis",
    ],
  },
  {
    number: "04",
    icon: "◎",
    title: "Google Ads & PPC",
    subtitle: "Reach Potential Customers Through Targeted Advertising",
    description:
      "Connect with people actively searching for your products or services through paid advertising. We plan and manage Google Ads campaigns based on your marketing objectives and target audience.",
    features: [
      "Google Search Ads", "Display Advertising", "YouTube Video Ads",
      "Keyword and Audience Targeting", "Campaign Setup and Management",
      "Ad Performance Monitoring", "Conversion Tracking",
    ],
  },
  {
    number: "05",
    icon: "✎",
    title: "Content Marketing",
    subtitle: "Create Content That Attracts and Builds Trust",
    description:
      "Quality content helps your business communicate its value and connect with the right audience. We develop content strategies that support brand awareness, audience engagement and search visibility.",
    features: [
      "Website Content", "Blog Writing", "SEO Content", "Social Media Content",
      "Promotional Content", "Content Strategy", "Website Copywriting",
    ],
  },
  {
    number: "06",
    icon: "✦",
    title: "Online Branding",
    subtitle: "Create a Strong and Consistent Digital Identity",
    description:
      "Build a recognisable brand across digital platforms. We help businesses maintain consistent online communication and present their products and services effectively.",
    features: [
      "Brand Positioning", "Digital Brand Identity", "Online Brand Promotion",
      "Social Media Branding", "Brand Awareness Campaigns",
      "Digital Presence Management",
    ],
  },
  {
    number: "07",
    icon: "▥",
    title: "Analytics & Reporting",
    subtitle: "Understand Your Marketing Performance Through Data",
    description:
      "Track your digital marketing activities and understand what is working. We use performance data to identify opportunities and improve marketing strategies.",
    features: [
      "Website Traffic Analysis", "Google Analytics Monitoring",
      "Search Performance Tracking", "Social Media Insights",
      "Campaign Performance Reports", "Conversion Analysis",
    ],
  },
  {
    number: "08",
    icon: "✉",
    title: "Email Marketing",
    subtitle: "Build Customer Relationships Through Email Campaigns",
    description:
      "Connect with your audience through relevant and targeted email communication. Email marketing helps businesses share updates, promote services and maintain customer relationships.",
    features: [
      "Email Campaign Planning", "Promotional Email Campaigns",
      "Newsletter Creation", "Email List Management",
      "Campaign Performance Tracking",
    ],
  },
  {
    number: "09",
    icon: "▷",
    title: "Video Advertising (YouTube)",
    subtitle: "Promote Your Business Through Engaging Video Ads",
    description:
      "Reach your target audience through video advertising. We help businesses plan YouTube advertising campaigns to communicate their message, promote services and increase brand awareness.",
    features: [
      "YouTube Ad Campaign Planning", "Audience Targeting",
      "Video Ad Promotion", "Campaign Monitoring", "Performance Analysis",
    ],
  },
  // {
  //   number: "10",
  //   icon: "⇄",
  //   title: "Affiliate Marketing",
  //   subtitle: "Expand Your Brand Reach Through Partnerships",
  //   description:
  //     "Build promotional partnerships that help your business reach new audiences. Affiliate marketing can support business promotion through relevant partners and performance-based campaigns.",
  //   features: [
  //     "Affiliate Campaign Planning", "Partner Identification",
  //     "Promotional Strategy", "Campaign Monitoring", "Performance Tracking",
  //   ],
  // },
  {
    number: "10",
    icon: "★",
    title: "Online Reputation Management",
    subtitle: "Build Trust Through a Positive Online Presence",
    description:
      "Your online reputation influences how customers view your business. We help businesses monitor their online presence and manage customer feedback to build trust and credibility.",
    features: [
      "Online Review Monitoring", "Customer Feedback Management",
      "Brand Mention Monitoring", "Reputation Improvement Strategies",
      "Online Presence Monitoring",
    ],
  },
];

/* =========================================================
   WHY CHOOSE US
========================================================= */

const benefits = [
  {
    number: "01",
    icon: "◈",
    title: "Customized Marketing Strategies",
    text: "We plan digital marketing activities based on your business objectives and target audience.",
  },
  {
    number: "02",
    icon: "▥",
    title: "Data-Driven Campaign Management",
    text: "We monitor campaign performance and use available data to identify areas for improvement.",
  },
  {
    number: "03",
    icon: "⌘",
    title: "Integrated Digital Marketing",
    text: "We bring SEO, social media, paid advertising and content strategies together to support your online presence.",
  },
  {
    number: "04",
    icon: "✓",
    title: "Transparent Performance Reporting",
    text: "We track important marketing activities and provide performance insights to understand campaign progress.",
  },
];

/* =========================================================
   PROCESS
========================================================= */

const process = [
  {
    number: "01",
    title: "Strategy",
    text: "We understand your business, target audience, competitors and marketing objectives.",
  },
  {
    number: "02",
    title: "Execution",
    text: "We implement suitable SEO, social media, content and advertising activities.",
  },
  {
    number: "03",
    title: "Optimization",
    text: "We monitor performance and identify opportunities to improve campaigns.",
  },
  {
    number: "04",
    title: "Growth",
    text: "We use performance insights to refine strategies and support continuous improvement.",
  },
];

/* =========================================================
   FAQ
========================================================= */

const faqGroups = [
  {
    name: "Digital Marketing Services",
    shortName: "Digital Marketing",
    description: "Learn about our digital marketing solutions.",
    items: [
      {
        question:
          "How can I choose the right digital marketing strategy for my business?",
        answer:
          "The right strategy depends on your business goals, audience and services. Our team can understand your requirements and suggest suitable marketing activities. Contact our team to discuss your digital marketing needs.",
      },
      {
        question: "What digital marketing services does SBros Tech provide?",
        answer:
          "SBros Tech provides SEO, Local SEO, social media marketing, Google Ads, content marketing, online branding, analytics and reporting, email marketing, video advertising, affiliate marketing and online reputation management.",
      },
      {
        question: "Can digital marketing help a small business grow online?",
        answer:
          "Yes. Digital marketing can help small businesses improve online visibility, connect with potential customers and build brand awareness through suitable online channels.",
      },
    ],
  },
  {
    name: "SEO and Online Advertising",
    shortName: "SEO & Advertising",
    description: "Understand SEO, Google Ads and social media advertising.",
    items: [
      {
        question: "Does SBros Tech provide SEO services in Nagercoil?",
        answer:
          "Yes. We provide SEO services for businesses targeting Nagercoil, Kanyakumari and other locations. Our SEO activities focus on improving website visibility and organic search performance.",
      },
      {
        question: "What is the difference between SEO and Google Ads?",
        answer:
          "SEO focuses on improving organic visibility in search results, while Google Ads uses paid campaigns to display advertisements to targeted audiences. Both can support different business marketing goals.",
      },
      {
        question:
          "Can SBros Tech manage Facebook and Instagram advertising campaigns?",
        answer:
          "Yes. We can help businesses plan and manage social media advertising campaigns to reach relevant audiences and promote their products or services.",
      },
    ],
  },
  {
    name: "Campaigns and Performance",
    shortName: "Campaigns & Results",
    description: "Find out how we plan, monitor and improve campaigns.",
    items: [
      {
        question: "How can I get started with digital marketing for my business?",
        answer:
          "You can share your business details and marketing goals with our team. We will understand your requirements and discuss suitable digital marketing services. Contact our team to get started.",
      },
      {
        question: "How do you measure digital marketing performance?",
        answer:
          "We monitor relevant performance indicators such as website traffic, search visibility, social media engagement, advertising performance and enquiries, depending on the campaign objectives.",
      },
      {
        question:
          "How long does it take to see results from digital marketing?",
        answer:
          "The time required depends on the marketing channel, competition, budget and campaign objectives. SEO generally takes time to build organic visibility, while paid advertising can begin generating traffic once campaigns are active. Results may vary.",
      },
    ],
  },
];

/* =========================================================
   SECTION HEADING
========================================================= */

const SectionHeading = ({
  label,
  title,
  accent,
  description,
  light = false,
}: {
  label: string;
  title: string;
  accent?: string;
  description?: string;
  light?: boolean;
}) => (
  <div className={`dm-heading ${light ? "dm-heading-light" : ""}`}>
    <span className="dm-eyebrow">{label}</span>
    <h2>
      {title} {accent && <em>{accent}</em>}
    </h2>
    {description && <p>{description}</p>}
  </div>
);

/* =========================================================
   PAGE COMPONENT
========================================================= */

const DigitalPage = () => {
  const [activeCategory, setActiveCategory] = useState(0);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  return (
    <main className="sbros-digital-page">
      {/* HERO */}

      <section className="dm-hero">
        <div className="dm-container dm-hero-grid">
          <div className="dm-hero-content">
            <span className="dm-eyebrow">
              Digital Marketing Company in Nagercoil
            </span>

            <h1>
              Build Your Digital Presence.
              <em>Grow Your Business.</em>
            </h1>

            <p>
              Build a stronger online presence and reach the right audience
              with effective digital marketing strategies.
            </p>

            <p>
              At SBros Tech, we provide digital marketing services that help
              businesses improve search visibility, build brand awareness
              and connect with potential customers. From SEO and social media
              marketing to Google Ads and content marketing, we create
              strategies based on your business goals.
            </p>

            <p>
              As a digital marketing company serving Nagercoil, Kanyakumari
              and beyond, we help businesses strengthen their online presence
              and create better opportunities for growth.
            </p>

            <div className="dm-buttons">
              <Link href="/contact-us" className="dm-btn">
                Start Your Project <span>↗</span>
              </Link>

             
            </div>
          </div>

          <div className="dm-hero-visual">
            <div className="dm-visual-card">
              <div className="dm-visual-top">
                <span>SBROS DIGITAL GROWTH</span>
                <div className="dm-visual-dots">
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div className="dm-visual-main">
                <small>MARKETING PERFORMANCE</small>
                <h3>Make Your Business More Visible Online</h3>
                <p>
                  Strategy, creativity and performance working together.
                </p>

                <div className="dm-chart" aria-label="Animated marketing growth graph">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </div>
              </div>

              <div className="dm-visual-stats">
                <div>
                  <b>SEO</b>
                  <small>Search Visibility</small>
                </div>
                <div>
                  <b>PPC</b>
                  <small>Paid Campaigns</small>
                </div>
                <div>
                  <b>SMM</b>
                  <small>Social Presence</small>
                </div>
              </div>
            </div>

            <div className="dm-floating">
              ✦ Digital Growth Starts Here
            </div>
          </div>
        </div>
      </section>

      {/* INTRODUCTION */}

      <section className="dm-section">
        <div className="dm-container dm-intro-grid">
          <div className="dm-intro-image">
            <Image
              src="/assets/images/view.webp"
              alt="Digital marketing strategy and social media marketing"
              width={650}
              height={500}
              sizes="(max-width: 767px) 100vw, 50vw"
            />

            <div className="dm-image-label">
              Strategy • Creativity • Growth
            </div>
          </div>

          <div className="dm-intro-content">
            <span className="dm-eyebrow">What We Do</span>

            <h2>
              Digital Marketing Solutions That
              <em> Drive Real Growth.</em>
            </h2>

            <p>
              At SBros Tech, we provide comprehensive digital marketing
              solutions designed to help businesses build a strong online
              presence and reach their target audience.
            </p>

            <p>
              From search engine optimization and social media marketing
              to paid advertising and content strategies, our team focuses
              on creating campaigns that support your business objectives.
            </p>

            <div className="dm-intro-points">
              <span>Search Engine Optimization</span>
              <span>Social Media Marketing</span>
              <span>Paid Advertising</span>
              <span>Content Marketing</span>
            </div>

            <Link href="/contact-us" className="dm-btn">
              Start Your Project <span>↗</span>
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}

      <section className="dm-section dm-services-section">
        <div className="dm-container">
          <SectionHeading
            label="Our Services"
            title="Complete Digital Marketing"
            accent="Services for Business Growth."
            description="Every business needs the right digital strategy to reach its audience. At SBros Tech, we combine creativity, marketing knowledge and performance analysis to support your online growth."
          />

          <div className="dm-service-list">
            {services.map((service) => (
              <article className="dm-service-card" key={service.number}>
                <div className="dm-service-card-top">
                  <span className="dm-service-number">
                    {service.number}
                  </span>

                  <span className="dm-service-icon">
                    {service.icon}
                  </span>
                </div>

                <h3>{service.title}</h3>
                <h4>{service.subtitle}</h4>

                <p>{service.description}</p>

                <ul className="dm-service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                <Link href="/contact-us" className="dm-service-contact">
                  Discuss This Service <span>↗</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE SBROS TECH */}

      <section className="dm-why">
        <div className="dm-container">
          <SectionHeading
            label="Why Choose SBros Tech?"
            title="Smart Digital Marketing Strategies."
            accent="Measurable Results."
            description="Choosing the right digital marketing partner can help your business build a stronger online presence. At SBros Tech, we focus on understanding your business goals and developing marketing strategies that support your growth."
            light
          />

          <div className="dm-benefit-grid">
            {benefits.map((benefit) => (
              <article className="dm-benefit" key={benefit.number}>
                <div className="dm-benefit-icon">
                  {benefit.icon}
                </div>

                <span>{benefit.number}</span>

                <h3>{benefit.title}</h3>

                <p>{benefit.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL MARKETING PROCESS */}

      <section className="dm-section dm-process-section">
        <div className="dm-container">
          <SectionHeading
            label="Our Digital Marketing Process"
            title="A Structured Approach to"
            accent="Online Growth."
            description="We follow a structured approach to understand your goals, implement suitable marketing activities and continuously improve campaign performance."
          />

          <div className="dm-process-grid">
            {process.map((item) => (
              <article className="dm-process-item" key={item.number}>
                <div className="dm-process-number">
                  {item.number}
                </div>

                <h3>{item.title}</h3>

                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* LOCAL DIGITAL MARKETING */}

      <section className="dm-location-section">
        <div className="dm-container">
          <div className="dm-location-box">
            <div>
              <span className="dm-eyebrow">
                Digital Marketing in Nagercoil
              </span>

              <h2>
                Looking to Grow Your Business Online?
              </h2>

              <p>
                SBros Tech helps businesses in Nagercoil, Kanyakumari and
                surrounding areas improve their digital presence through
                SEO, social media marketing, Google Ads, content marketing
                and online branding.
              </p>

              <p>
                Whether you want to improve your website&apos;s search
                visibility, reach more customers through social media or
                generate enquiries through online advertising, our team
                can help you plan the right digital marketing approach.
              </p>

              <Link href="/contact-us" className="dm-btn">
                Talk to Our Team <span>↗</span>
              </Link>
            </div>

            <div className="dm-location-side">
              <small>OUR SERVICE LOCATIONS</small>
              <strong>Nagercoil</strong>
              <strong>Kanyakumari</strong>
              <strong>Surrounding Areas</strong>
              <p>
                Digital marketing solutions planned around your business
                and target audience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ - NEW CREATIVE DESIGN */}

      <section className="dm-section dm-faq-section">
        <div className="dm-container">
          <SectionHeading
            label="Frequently Asked Questions"
            title="Got Questions?"
            accent="We Have Answers."
            description="Explore common questions about digital marketing, SEO, advertising campaigns and how we help businesses improve their online presence."
          />

          <div className="dm-faq-wrapper">
            <div className="dm-faq-intro">
              <div>
                <small>SBROS TECH SUPPORT</small>
                <h3>
                  Everything You Need to Know About Digital Marketing.
                </h3>
                <p>
                  Find helpful information about our services, campaign
                  strategies and performance. Choose a topic to explore
                  the answers.
                </p>
              </div>

              <div className="dm-faq-contact">
                <strong>Still Have Questions?</strong>
                <a href="tel:+917811009192">
                  +91 7811009192
                </a>
                <a href="mailto:info@sbrostech.com">
                  info@sbrostech.com
                </a>
              </div>
            </div>

            <div className="dm-faq-content">
              <div className="dm-faq-tabs">
                {faqGroups.map((group, index) => (
                  <button
                    key={group.name}
                    type="button"
                    className={`dm-faq-tab ${
                      activeCategory === index ? "active" : ""
                    }`}
                    onClick={() => {
                      setActiveCategory(index);
                      setActiveFaq(0);
                    }}
                    aria-pressed={activeCategory === index}
                  >
                    <span>0{index + 1}</span>
                    {group.shortName}
                  </button>
                ))}
              </div>

              <div className="dm-faq-category-title">
                <h3>{faqGroups[activeCategory].name}</h3>
                <small>
                  {faqGroups[activeCategory].items.length} QUESTIONS
                </small>
              </div>

              <div className="dm-faq-list">
                {faqGroups[activeCategory].items.map((item, index) => {
                  const isOpen = activeFaq === index;

                  return (
                    <article
                      className={`dm-faq-item ${isOpen ? "active" : ""}`}
                      key={item.question}
                    >
                      <button
                        type="button"
                        className="dm-faq-question"
                        onClick={() =>
                          setActiveFaq(isOpen ? null : index)
                        }
                        aria-expanded={isOpen}
                      >
                        <span className="dm-faq-qnumber">
                          Q{String(index + 1).padStart(2, "0")}
                        </span>

                        <span>{item.question}</span>

                        <span className="dm-faq-toggle">
                          {isOpen ? "−" : "+"}
                        </span>
                      </button>

                      {isOpen && (
                        <div className="dm-faq-answer">
                          <p>{item.answer}</p>

                          {index === 0 && (
                            <Link href="/contact-us" className="dm-btn">
                              Contact Us <span>↗</span>
                            </Link>
                          )}
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </main>
  );
};

export default DigitalPage;