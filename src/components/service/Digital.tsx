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
  {
    number: "10",
    icon: "⇄",
    title: "Affiliate Marketing",
    subtitle: "Expand Your Brand Reach Through Partnerships",
    description:
      "Build promotional partnerships that help your business reach new audiences. Affiliate marketing can support business promotion through relevant partners and performance-based campaigns.",
    features: [
      "Affiliate Campaign Planning", "Partner Identification",
      "Promotional Strategy", "Campaign Monitoring", "Performance Tracking",
    ],
  },
  {
    number: "11",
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
      <style jsx global>{`
        .sbros-digital-page {
          --dm-navy: #18247a;
          --dm-blue: #36b4f0;
          --dm-light: #f3f8fd;
          --dm-text: #69758c;
          --dm-border: #e2eaf4;
          overflow: hidden;
          color: var(--dm-text);
          font-family: "DM Sans", sans-serif;
          line-height: 1.8;
          background: #fff;
        }

        .sbros-digital-page *,
        .sbros-digital-page *::before,
        .sbros-digital-page *::after {
          box-sizing: border-box;
        }

        .sbros-digital-page h1,
        .sbros-digital-page h2,
        .sbros-digital-page h3,
        .sbros-digital-page h4 {
          color: var(--dm-navy);
          font-family: "Montserrat", sans-serif;
          font-weight: 800;
          line-height: 1.25;
        }

        .sbros-digital-page p {
          margin: 0 0 17px;
        }

        .dm-container {
          width: min(1200px, calc(100% - 40px));
          margin: 0 auto;
        }

        .dm-section {
          padding: 95px 0;
        }

        .dm-heading {
          max-width: 780px;
          margin: 0 auto 52px;
          text-align: center;
        }

        .dm-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 17px;
          color: #1887c4;
          font-size: 12px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .dm-eyebrow::before,
        .dm-eyebrow::after {
          width: 27px;
          height: 2px;
          background: var(--dm-blue);
          content: "";
        }

        .dm-heading h2 {
          margin: 0 0 17px;
          font-size: clamp(29px, 4vw, 43px);
          letter-spacing: -1.3px;
        }

        .dm-heading h2 em {
          color: var(--dm-blue);
          font-style: normal;
        }

        .dm-heading p {
          max-width: 690px;
          margin: auto;
          font-size: 15px;
        }

        /* HERO */

        .dm-hero {
          position: relative;
          padding: 100px 0 90px;
          background:
            radial-gradient(circle at 85% 15%, #d5efff 0, transparent 32%),
            radial-gradient(circle at 10% 95%, #e5e9ff 0, transparent 32%),
            #f5f8fd;
        }

        .dm-hero-grid {
          display: grid;
          grid-template-columns: 1.08fr 0.92fr;
          align-items: center;
          gap: 65px;
        }

        .dm-hero-content .dm-eyebrow {
          justify-content: flex-start;
        }

        .dm-hero h1 {
          margin: 0 0 25px;
          font-size: clamp(39px, 5vw, 61px);
          letter-spacing: -2px;
        }

        .dm-hero h1 em {
          display: block;
          color: var(--dm-blue);
          font-style: normal;
        }

        .dm-hero-content > p {
          max-width: 650px;
          font-size: 16px;
        }

        .dm-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 13px;
          margin-top: 30px;
        }

        .dm-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 13px;
          min-height: 51px;
          padding: 12px 25px;
          border: 2px solid var(--dm-blue);
          border-radius: 7px;
          background: var(--dm-blue);
          color: #fff;
          font-weight: 800;
          text-decoration: none;
          transition: 0.25s;
        }

        .dm-btn:hover {
          border-color: var(--dm-navy);
          background: var(--dm-navy);
          color: #fff;
          transform: translateY(-3px);
        }

        .dm-btn-outline {
          border-color: var(--dm-navy);
          background: transparent;
          color: var(--dm-navy);
        }

        .dm-btn-outline:hover {
          background: var(--dm-navy);
          color: #fff;
        }

        .dm-hero-visual {
          position: relative;
          min-width: 0;
        }

        .dm-visual-card {
          position: relative;
          overflow: hidden;
          padding: 18px;
          border: 1px solid #fff;
          border-radius: 28px;
          background: #fff;
          box-shadow: 0 30px 70px rgba(24, 36, 122, 0.15);
        }

        .dm-visual-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 7px 5px 15px;
          color: var(--dm-navy);
          font-size: 12px;
          font-weight: 800;
        }

        .dm-visual-dots {
          display: flex;
          gap: 5px;
        }

        .dm-visual-dots i {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: var(--dm-blue);
        }

        .dm-visual-main {
          padding: 26px;
          border-radius: 17px;
          background: linear-gradient(135deg, #18247a, #248ec9);
          color: #fff;
        }

        .dm-visual-main small {
          color: #bceaff;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 2px;
        }

        .dm-visual-main h3 {
          margin: 12px 0;
          color: #fff;
          font-size: 25px;
        }

        .dm-visual-main p {
          color: #e1f5ff;
          font-size: 12px;
        }

        /* ANIMATED GRAPH */

        .dm-chart {
          position: relative;
          display: flex;
          align-items: end;
          gap: 11px;
          height: 150px;
          padding: 15px 15px 0;
          overflow: hidden;
          border-radius: 12px;
          background: #fff;
        }

        .dm-chart i {
          position: relative;
          display: block;
          flex: 1;
          height: var(--bar-height);
          min-width: 0;
          border-radius: 6px 6px 0 0;
          transform: scaleY(0);
          transform-origin: bottom;
          background: linear-gradient(180deg, #42c5f7 0%, #2587c8 48%, #18247a 100%);
          animation: dm-bar-grow 1.1s cubic-bezier(.22,.8,.25,1) forwards,
                     dm-bar-pulse 2.8s ease-in-out 1.2s infinite alternate;
          animation-delay: var(--bar-delay), calc(var(--bar-delay) + 1.2s);
          box-shadow: 0 0 14px rgba(54, 180, 240, 0.12);
        }

        .dm-chart i:nth-child(1) {
          --bar-height: 35%;
          --bar-delay: 0.1s;
        }

        .dm-chart i:nth-child(2) {
          --bar-height: 52%;
          --bar-delay: 0.22s;
        }

        .dm-chart i:nth-child(3) {
          --bar-height: 45%;
          --bar-delay: 0.34s;
        }

        .dm-chart i:nth-child(4) {
          --bar-height: 70%;
          --bar-delay: 0.46s;
        }

        .dm-chart i:nth-child(5) {
          --bar-height: 60%;
          --bar-delay: 0.58s;
        }

        .dm-chart i:nth-child(6) {
          --bar-height: 85%;
          --bar-delay: 0.7s;
        }

        .dm-chart i:nth-child(7) {
          --bar-height: 100%;
          --bar-delay: 0.82s;
        }

        @keyframes dm-bar-grow {
          from {
            transform: scaleY(0);
          }
          to {
            transform: scaleY(1);
          }
        }

        @keyframes dm-bar-pulse {
          from {
            filter: brightness(1);
          }
          to {
            filter: brightness(1.22);
          }
        }

        .dm-chart::after {
          position: absolute;
          right: 15px;
          bottom: 0;
          left: 15px;
          height: 2px;
          background: linear-gradient(90deg, transparent, #36b4f0, transparent);
          content: "";
          animation: dm-chart-line 3s ease-in-out infinite;
        }

        @keyframes dm-chart-line {
          0%, 100% {
            opacity: 0.25;
            transform: scaleX(0.3);
          }
          50% {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        .dm-visual-stats {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 9px;
          margin-top: 12px;
        }

        .dm-visual-stats div {
          padding: 13px 7px;
          border-radius: 10px;
          background: var(--dm-light);
          text-align: center;
        }

        .dm-visual-stats b {
          display: block;
          color: var(--dm-navy);
          font-size: 15px;
        }

        .dm-visual-stats small {
          font-size: 9px;
        }

        /* Moved below the chart card to prevent overlap */

        .dm-floating {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: fit-content;
          max-width: 100%;
          margin: 18px 0 0 auto;
          padding: 14px 22px;
          border-radius: 12px;
          background: var(--dm-blue);
          color: #fff;
          font-size: 13px;
          font-weight: 800;
          box-shadow: 0 14px 30px #36b4f04d;
          animation: dm-floating-motion 3s ease-in-out infinite;
        }

        @keyframes dm-floating-motion {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        /* INTRODUCTION */

        .dm-intro-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          align-items: center;
          gap: 65px;
        }

        .dm-intro-image {
          position: relative;
          min-height: 410px;
        }

        .dm-intro-image img {
          width: 100%;
          height: 410px;
          border-radius: 20px 90px 20px 20px;
          object-fit: cover;
          box-shadow: 0 22px 45px #18247a1c;
        }

        .dm-image-label {
          position: absolute;
          right: -18px;
          bottom: 25px;
          padding: 17px 23px;
          border-radius: 12px;
          background: var(--dm-navy);
          color: #fff;
          font-size: 13px;
          font-weight: 800;
        }

        .dm-intro-content h2 {
          margin: 0 0 22px;
          font-size: clamp(29px, 3.5vw, 40px);
        }

        .dm-intro-content h2 em {
          color: var(--dm-blue);
          font-style: normal;
        }

        .dm-intro-points {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin: 25px 0;
        }

        .dm-intro-points span {
          padding: 11px 13px;
          border: 1px solid var(--dm-border);
          border-radius: 8px;
          background: #fff;
          color: var(--dm-navy);
          font-size: 12px;
          font-weight: 800;
        }

        .dm-intro-points span::before {
          margin-right: 8px;
          color: var(--dm-blue);
          content: "✓";
        }

        /* SERVICES */

        .dm-services-section {
          background: var(--dm-light);
        }

        .dm-service-list {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 22px;
        }

        .dm-service-card {
          position: relative;
          overflow: hidden;
          padding: 29px;
          border: 1px solid var(--dm-border);
          border-radius: 17px;
          background: #fff;
          transition: 0.3s;
        }

        .dm-service-card:hover {
          border-color: var(--dm-blue);
          box-shadow: 0 20px 45px #18247a12;
          transform: translateY(-5px);
        }

        .dm-service-card:nth-child(3n + 2) {
          background: linear-gradient(145deg, #fff, #f0f9ff);
        }

        .dm-service-card-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 20px;
        }

        .dm-service-number {
          color: #d9e6f5;
          font-family: "Montserrat", sans-serif;
          font-size: 39px;
          font-weight: 800;
          line-height: 1;
        }

        .dm-service-icon {
          display: grid;
          place-items: center;
          width: 54px;
          height: 54px;
          border-radius: 14px;
          background: var(--dm-navy);
          color: #fff;
          font-size: 25px;
          font-weight: 800;
        }

        .dm-service-card h3 {
          margin: 0 0 9px;
          font-size: 21px;
        }

        .dm-service-card h4 {
          margin: 0 0 14px;
          color: #1887c4;
          font-family: "DM Sans", sans-serif;
          font-size: 14px;
          font-weight: 800;
        }

        .dm-service-card p {
          font-size: 14px;
        }

        .dm-service-features {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 9px 13px;
          margin: 20px 0 0;
          padding: 18px 0 0;
          border-top: 1px solid var(--dm-border);
          list-style: none;
        }

        .dm-service-features li {
          position: relative;
          padding-left: 16px;
          color: #4f5e76;
          font-size: 12px;
          line-height: 1.5;
        }

        .dm-service-features li::before {
          position: absolute;
          top: 0;
          left: 0;
          color: var(--dm-blue);
          font-weight: 900;
          content: "✓";
        }

        .dm-service-contact {
          display: inline-flex;
          gap: 9px;
          margin-top: 20px;
          color: var(--dm-navy);
          font-size: 13px;
          font-weight: 800;
          text-decoration: none;
        }

        .dm-service-contact:hover {
          color: #1887c4;
        }

        /* WHY CHOOSE US */

        .dm-why {
          position: relative;
          padding: 100px 0;
          background:
            radial-gradient(circle at 95% 5%, #3045a0 0, transparent 35%),
            #111b60;
          color: #d1d9f3;
        }

        .dm-heading-light h2 {
          color: #fff;
        }

        .dm-heading-light p {
          color: #c1cbed;
        }

        .dm-heading-light .dm-eyebrow {
          color: #72d0ff;
        }

        .dm-benefit-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 17px;
        }

        .dm-benefit {
          padding: 27px 21px;
          border: 1px solid #ffffff25;
          border-radius: 14px;
          background: #ffffff0b;
          transition: 0.3s;
        }

        .dm-benefit:hover {
          border-color: var(--dm-blue);
          background: #ffffff14;
          transform: translateY(-6px);
        }

        .dm-benefit-icon {
          display: grid;
          place-items: center;
          width: 49px;
          height: 49px;
          margin-bottom: 23px;
          border-radius: 12px;
          background: var(--dm-blue);
          color: #fff;
          font-size: 23px;
        }

        .dm-benefit > span {
          display: block;
          margin-bottom: 12px;
          color: #7bcfff;
          font-size: 12px;
          font-weight: 800;
        }

        .dm-benefit h3 {
          margin: 0 0 13px;
          color: #fff;
          font-size: 17px;
        }

        .dm-benefit p {
          margin: 0;
          color: #c1cbed;
          font-size: 13px;
        }

        /* PROCESS */

        .dm-process-section {
          background: #fff;
        }

        .dm-process-grid {
          display: grid;
          grid-template-columns: repeat(4, minmax(0, 1fr));
          gap: 20px;
        }

        .dm-process-item {
          position: relative;
          padding: 28px 22px;
          border-top: 4px solid var(--dm-blue);
          border-radius: 0 0 13px 13px;
          background: var(--dm-light);
        }

        .dm-process-item:not(:last-child)::after {
          position: absolute;
          top: 44px;
          right: -20px;
          z-index: 2;
          width: 20px;
          height: 2px;
          background: var(--dm-blue);
          content: "";
        }

        .dm-process-number {
          display: grid;
          place-items: center;
          width: 52px;
          height: 52px;
          margin-bottom: 21px;
          border-radius: 50%;
          background: var(--dm-navy);
          color: #fff;
          font-family: "Montserrat", sans-serif;
          font-weight: 800;
        }

        .dm-process-item h3 {
          margin: 0 0 11px;
          font-size: 19px;
        }

        .dm-process-item p {
          margin: 0;
          font-size: 13px;
        }

        /* LOCATION CTA */

        .dm-location-section {
          padding: 85px 0;
          background: var(--dm-light);
        }

        .dm-location-box {
          position: relative;
          overflow: hidden;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          align-items: center;
          gap: 40px;
          padding: 55px;
          border-radius: 25px;
          background: linear-gradient(120deg, #18247a, #205da4);
          color: #dbe8ff;
        }

        .dm-location-box::after {
          position: absolute;
          top: -90px;
          right: -80px;
          width: 300px;
          height: 300px;
          border: 40px solid #ffffff0b;
          border-radius: 50%;
          content: "";
        }

        .dm-location-box h2 {
          margin: 0 0 19px;
          color: #fff;
          font-size: clamp(28px, 3.5vw, 40px);
        }

        .dm-location-box p {
          color: #dbe8ff;
          font-size: 14px;
        }

        .dm-location-side {
          position: relative;
          z-index: 1;
          padding: 25px;
          border: 1px solid #ffffff35;
          border-radius: 15px;
          background: #ffffff10;
        }

        .dm-location-side small {
          display: block;
          margin-bottom: 12px;
          color: #8bd9ff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 1px;
        }

        .dm-location-side strong {
          display: block;
          margin-bottom: 18px;
          color: #fff;
          font-family: "Montserrat", sans-serif;
          font-size: 23px;
        }

        /* NEW CREATIVE FAQ DESIGN */

        .dm-faq-section {
          position: relative;
          background: #f5f8fd;
        }

        .dm-faq-section .dm-heading {
          margin-bottom: 42px;
        }

        .dm-faq-wrapper {
          display: grid;
          grid-template-columns: 0.75fr 1.25fr;
          gap: 30px;
          align-items: stretch;
        }

        .dm-faq-intro {
          position: relative;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 440px;
          padding: 35px;
          border-radius: 22px;
          background: linear-gradient(150deg, #18247a 0%, #176da9 100%);
          color: #fff;
        }

        .dm-faq-intro::before {
          position: absolute;
          right: -85px;
          bottom: -100px;
          width: 260px;
          height: 260px;
          border: 35px solid #ffffff12;
          border-radius: 50%;
          content: "";
        }

        .dm-faq-intro > div {
          position: relative;
          z-index: 1;
        }

        .dm-faq-intro small {
          display: inline-block;
          margin-bottom: 18px;
          color: #9de2ff;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
        }

        .dm-faq-intro h3 {
          margin: 0 0 17px;
          color: #fff;
          font-size: 32px;
          line-height: 1.25;
        }

        .dm-faq-intro p {
          color: #dcecff;
          font-size: 14px;
        }

        .dm-faq-intro .dm-faq-contact {
          position: relative;
          z-index: 1;
          margin-top: 35px;
          padding: 20px;
          border: 1px solid #ffffff35;
          border-radius: 13px;
          background: #ffffff12;
        }

        .dm-faq-contact strong {
          display: block;
          margin-bottom: 9px;
          color: #fff;
          font-size: 15px;
        }

        .dm-faq-contact a {
          display: block;
          margin-top: 5px;
          color: #a9e5ff;
          font-size: 13px;
          font-weight: 700;
          text-decoration: none;
        }

        .dm-faq-content {
          min-width: 0;
        }

        .dm-faq-tabs {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 10px;
          margin-bottom: 19px;
        }

        .dm-faq-tab {
          min-height: 76px;
          padding: 12px 10px;
          border: 1px solid #dfe8f3;
          border-radius: 12px;
          background: #fff;
          color: var(--dm-navy);
          font-size: 12px;
          font-weight: 800;
          line-height: 1.4;
          text-align: center;
          cursor: pointer;
          transition: 0.25s;
        }

        .dm-faq-tab span {
          display: block;
          margin-bottom: 5px;
          color: #36b4f0;
          font-family: "Montserrat", sans-serif;
          font-size: 18px;
        }

        .dm-faq-tab.active {
          border-color: var(--dm-blue);
          background: var(--dm-navy);
          color: #fff;
          box-shadow: 0 10px 25px #18247a20;
          transform: translateY(-3px);
        }

        .dm-faq-tab.active span {
          color: #8ce0ff;
        }

        .dm-faq-category-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin: 0 0 14px;
          padding: 0 3px;
        }

        .dm-faq-category-title h3 {
          margin: 0;
          font-size: 18px;
        }

        .dm-faq-category-title small {
          color: #8a98ad;
          font-size: 11px;
          font-weight: 700;
        }

        .dm-faq-list {
          display: grid;
          gap: 12px;
        }

        .dm-faq-item {
          position: relative;
          overflow: hidden;
          border: 1px solid #e0e9f3;
          border-radius: 13px;
          background: #fff;
          transition: 0.25s;
        }

        .dm-faq-item.active {
          border-color: #75cff5;
          box-shadow: 0 12px 28px #18247a0d;
        }

        .dm-faq-question {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
          padding: 18px;
          border: 0;
          background: transparent;
          color: var(--dm-navy);
          font-size: 13px;
          font-weight: 800;
          line-height: 1.6;
          text-align: left;
          cursor: pointer;
        }

        .dm-faq-qnumber {
          display: grid;
          place-items: center;
          flex: none;
          width: 39px;
          height: 39px;
          border-radius: 11px;
          background: #eaf7ff;
          color: #168dcc;
          font-family: "Montserrat", sans-serif;
          font-size: 12px;
          font-weight: 800;
        }

        .dm-faq-question > span:nth-child(2) {
          flex: 1;
        }

        .dm-faq-toggle {
          display: grid;
          place-items: center;
          flex: none;
          width: 29px;
          height: 29px;
          border-radius: 50%;
          background: #edf7fd;
          color: #168dcc;
          font-size: 20px;
          line-height: 1;
          transition: 0.25s;
        }

        .dm-faq-item.active .dm-faq-toggle {
          background: var(--dm-blue);
          color: #fff;
          transform: rotate(180deg);
        }

        .dm-faq-answer {
          padding: 0 25px 22px 71px;
          animation: dm-faq-reveal 0.3s ease both;
        }

        .dm-faq-answer p {
          margin: 0;
          padding-top: 13px;
          border-top: 1px solid #edf1f7;
          color: #69758c;
          font-size: 13px;
          line-height: 1.8;
        }

        @keyframes dm-faq-reveal {
          from {
            opacity: 0;
            transform: translateY(-7px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* BOTTOM CTA */

        .dm-bottom-cta {
          padding: 0 0 90px;
        }

        .dm-bottom-cta-inner {
          padding: 55px 25px;
          border-radius: 20px;
          background: linear-gradient(120deg, #e7f6ff, #eef0ff);
          text-align: center;
        }

        .dm-bottom-cta-inner h2 {
          margin: 0 0 15px;
          font-size: clamp(26px, 3vw, 36px);
        }

        .dm-bottom-cta-inner p {
          max-width: 650px;
          margin: 0 auto 25px;
        }

        .dm-bottom-cta-inner .dm-buttons {
          justify-content: center;
        }

        @media (max-width: 1000px) {
          .dm-hero-grid,
          .dm-intro-grid {
            gap: 35px;
          }

          .dm-benefit-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .dm-process-grid {
            grid-template-columns: repeat(2, 1fr);
          }

          .dm-process-item::after {
            display: none;
          }

          .dm-faq-wrapper {
            grid-template-columns: 1fr;
          }

          .dm-faq-intro {
            min-height: 300px;
          }
        }

        @media (max-width: 767px) {
          .dm-section {
            padding: 65px 0;
          }

          .dm-hero {
            padding: 65px 0;
          }

          .dm-hero-grid,
          .dm-intro-grid,
          .dm-location-box {
            grid-template-columns: 1fr;
          }

          .dm-hero h1 {
            font-size: 39px;
          }

          .dm-hero-visual {
            max-width: 550px;
            margin: 10px auto 0;
          }

          .dm-floating {
            margin-right: 0;
          }

          .dm-intro-image {
            min-height: 300px;
          }

          .dm-intro-image img {
            height: 300px;
          }

          .dm-image-label {
            right: 5px;
          }

          .dm-service-list {
            grid-template-columns: 1fr;
          }

          .dm-service-card {
            padding: 25px;
          }

          .dm-location-box {
            padding: 32px 24px;
          }

          .dm-faq-tabs {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 520px) {
          .dm-container {
            width: min(100% - 30px, 1200px);
          }

          .dm-heading {
            margin-bottom: 35px;
          }

          .dm-hero h1 {
            font-size: 34px;
          }

          .dm-buttons {
            flex-direction: column;
          }

          .dm-buttons .dm-btn {
            width: 100%;
          }

          .dm-intro-points,
          .dm-service-features {
            grid-template-columns: 1fr;
          }

          .dm-benefit-grid,
          .dm-process-grid {
            grid-template-columns: 1fr;
          }

          .dm-visual-main {
            padding: 18px;
          }

          .dm-visual-main h3 {
            font-size: 21px;
          }

          .dm-chart {
            height: 125px;
            gap: 7px;
            padding: 12px 10px 0;
          }

          .dm-faq-intro {
            min-height: 330px;
            padding: 27px;
          }

          .dm-faq-intro h3 {
            font-size: 27px;
          }

          .dm-faq-tabs {
            gap: 8px;
          }

          .dm-faq-tab {
            min-height: 60px;
          }

          .dm-faq-question {
            gap: 10px;
            padding: 14px;
            font-size: 12px;
          }

          .dm-faq-answer {
            padding: 0 15px 17px;
          }

          .dm-faq-answer p {
            font-size: 12px;
          }

          .dm-location-box {
            padding: 28px 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .sbros-digital-page *,
          .sbros-digital-page *::before,
          .sbros-digital-page *::after {
            scroll-behavior: auto !important;
            animation: none !important;
            transition: none !important;
          }

          .dm-chart i {
            transform: scaleY(1);
          }
        }
      `}</style>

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