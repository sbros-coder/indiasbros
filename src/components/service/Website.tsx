"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

const highlights = [
  {
    label: "Business Website Development",
    title: "Build a Professional Website for Your Business",
    text: "Present your business, services and brand with a well-structured website designed to help customers learn about your business and connect with you.",
  },
  {
    label: "E-Commerce Website Development",
    title: "Take Your Business Online with an E-Commerce Website",
    text: "Showcase your products and support online shopping with an easy-to-use e-commerce website designed around your business needs.",
  },
  {
    label: "WordPress Website Development",
    title: "Manage Your Website with Flexible WordPress Solutions",
    text: "Create a professional website with WordPress, giving your business a flexible platform to manage pages, content and updates.",
  },
  {
    label: "Responsive Web Design",
    title: "Deliver a Smooth Experience on Every Device",
    text: "Make it easier for visitors to explore your website with responsive layouts that adapt to desktops, tablets and smartphones.",
  },
];

// [title, subtitle, description]
const services = [
  ["Business Website Development", "Create a Strong Online Presence for Your Business", "We develop business websites that showcase your company, services and important information in a clear and professional way. Each website is planned around your brand and business goals."],
  ["Corporate Website Design", "Present Your Company with Confidence", "We design corporate websites that communicate your company's identity, services and values. A clear layout and organised content help visitors understand your business."],
  ["E-Commerce Website Development", "Create an Online Store for Your Products", "We develop e-commerce websites that help businesses display products and support online shopping. The website structure is planned to make product browsing and customer navigation easier."],
  ["WordPress Website Development", "Flexible Websites That Are Easy to Manage", "We create WordPress websites that allow businesses to manage website pages, publish content and make updates through a flexible content management platform."],
  ["Responsive Web Design", "A Consistent Experience Across All Devices", "We build responsive layouts that adapt to desktops, tablets and smartphones. This helps visitors browse your website comfortably on different screen sizes."],
  ["Custom Web Development", "Web Solutions Built Around Your Requirements", "When standard website layouts do not meet your needs, we plan custom web solutions based on your business processes, required features and project objectives."],
  ["Web Portal Development", "Make Information and Services Easier to Access", "We develop web portals with features such as user access, dashboards and organised information, based on the requirements of your project."],
  ["UI/UX Design", "Make Your Website Easy to Use", "We focus on clear navigation, organised layouts and user-friendly interfaces to help visitors find information and interact with your website."],
  ["Website Performance and SEO", "Build a Website with Search Visibility in Mind", "We consider website structure, page organisation, loading performance and basic search engine optimisation when developing websites, helping create a better experience for visitors and search engines."],
  ["Website Maintenance and Revamping", "Keep Your Existing Website Updated", "We help businesses maintain or refresh their existing websites. This may include content updates, design improvements, layout changes and technical maintenance based on project needs."],
  ["Hosting and Technical Support", "Support for Your Website After Development", "We provide hosting-related assistance and technical support to help businesses manage their website requirements after development."],
];

const steps = [
  ["Discover", "We understand your business, target audience, goals and website requirements."],
  ["Design", "We prepare a website layout that reflects your brand identity and provides a clear user experience."],
  ["Develop", "We build the website with responsive layouts and the functionality agreed for your project."],
  ["Test and Launch", "We review the website across different devices, check its key functions and prepare it for launch."],
];

const reasons = [
  ["Business-Focused Design", "We plan website layouts around your brand, services and business goals."],
  ["Responsive User Experience", "We create websites that adapt to different screen sizes and devices."],
  ["Suitable Website Solutions", "From business websites to e-commerce platforms and custom web solutions, we work around your project requirements."],
  ["Focus on Performance", "We consider website structure, usability and loading performance during development."],
  ["Ongoing Website Support", "We can assist with website maintenance, updates and technical support based on your requirements."],
];

const faqGroups = [
  {
    name: "Website Development",
    items: [
      ["What types of websites does SBros Tech develop?", "SBros Tech develops business websites, corporate websites, e-commerce websites, WordPress websites, web portals and custom web solutions based on project requirements."],
      ["Does SBros Tech create mobile-friendly websites?", "Yes. We develop responsive websites that adapt to desktops, tablets and smartphones, helping visitors browse across different devices."],
      ["Can SBros Tech create a website for a new business?", "Yes. We can help new businesses create a professional website to introduce their company, present their services and share contact information."],
    ],
  },
  {
    name: "Website Features and Solutions",
    items: [
      ["Does SBros Tech provide WordPress website development?", "Yes. We develop WordPress websites that allow businesses to manage pages, content and website updates through a flexible platform."],
      ["Can SBros Tech develop an e-commerce website?", "Yes. We develop e-commerce websites to help businesses display products and support online shopping based on their requirements."],
      ["Does SBros Tech provide website maintenance and redesign services?", "Yes. We can help update, maintain or revamp existing websites based on the required design and technical improvements."],
    ],
  },
  {
    name: "Projects and Support",
    items: [
      ["How do I start a website development project?", "Contact our team and share your business details, website goals and required features. We can discuss your requirements and the next steps."],
      ["Does SBros Tech provide website services in Nagercoil and Kanyakumari?", "Yes. We serve businesses in Nagercoil, Kanyakumari and surrounding areas with website and other IT services."],
      ["How can I get a quotation for my website?", "You can contact us through the website enquiry form, phone or email. Share your project requirements so our team can understand the scope of work."],
    ],
  },
];

// [blue shape, outline] : services 0-10, why choose us 11-14
const artPaths = [
  ["M44 38h32v22H44z", "M15 10h90v60H15zM15 22h90M44 38h32v22H44zM53 38v-6h14v6M44 48h32"],
  ["M38 16h28v54H38z", "M38 16h28v54H38zM66 34h20v36H66M28 70h68M45 26h4M55 26h4M45 38h4M55 38h4M45 50h4M55 50h4M73 46h6M73 58h6"],
  ["M38 28h50l-7 22H45z", "M22 18h10l12 42h38M38 28h50l-7 22H45M48 70h.1M78 70h.1"],
  ["M24 30h30v24H24z", "M15 10h90v60H15zM15 22h90M24 30h30v24H24zM62 32h32M62 42h32M62 52h22M24 62h70"],
  ["M14 16h60v40H14z", "M14 16h60v40H14zM34 68h20M44 56v12M82 28h24v42H82zM90 64h8"],
  ["M15 10h90v12H15z", "M15 10h90v60H15zM15 22h90M42 35L30 46l12 11M78 35l12 11-12 11M66 32L54 60"],
  ["M38 50h10v14H38zM56 40h10v24H56zM74 30h10v34H74z", "M15 10h90v60H15zM15 22h90M38 50h10v14H38zM56 40h10v24H56zM74 30h10v34H74zM22 34h6M22 44h6M22 54h6"],
  ["M24 30h42v14H24z", "M15 10h90v60H15zM15 22h90M24 30h42v14H24zM24 54h40M24 62h28M80 36l18 18h-10l5 11-6 2-4-11-6 6z"],
  ["M40 44a14 14 0 1 0 28 0a14 14 0 1 0-28 0", "M15 10h90v60H15zM15 22h90M40 44a14 14 0 1 0 28 0a14 14 0 1 0-28 0M64 54l16 14M47 48l5-6 4 3 6-8"],
  ["M46 40a14 14 0 1 0 28 0a14 14 0 1 0-28 0", "M46 40a14 14 0 1 0 28 0a14 14 0 1 0-28 0M60 14v12M60 54v12M34 40h12M74 40h12M42 22l8 8M70 50l8 8M78 22l-8 8M50 50l-8 8"],
  ["M30 12h60v16H30zM30 32h60v16H30zM30 52h60v16H30z", "M30 12h60v16H30zM30 32h60v16H30zM30 52h60v16H30zM40 20h.1M40 40h.1M40 60h.1M58 20h22M58 40h22M58 60h22"],
  ["M50 40a10 10 0 1 0 20 0a10 10 0 1 0-20 0", "M34 40a26 26 0 1 0 52 0a26 26 0 1 0-52 0M42 40a18 18 0 1 0 36 0a18 18 0 1 0-36 0M60 40l30-28M80 12h10v10"],
  ["M30 12h26v24H30z", "M30 12h26v24H30zM64 12h26v24H64zM30 46h26v24H30zM77 46v24M65 58h24"],
  ["M24 64a36 36 0 0 1 72 0z", "M24 64a36 36 0 0 1 72 0zM60 64l20-24M31 46l7 4M60 29v8M89 46l-7 4"],
  ["M26 38h14v22H26zM80 38h14v22H80z", "M32 38a28 28 0 0 1 56 0M26 38h14v22H26zM80 38h14v22H80zM87 60c0 10-10 12-23 12"],
];

const Art = ({ i }: { i: number }) => (
  <svg
    viewBox="0 0 120 80"
    width="100%"
    height="120"
    aria-hidden="true"
    style={{
      display: "block",
      marginBottom: 22,
      borderRadius: 14,
      background: "#eef7fd",
    }}
  >
    <g className="wd-art-logo">
      <path d={artPaths[i][0]} fill="#36b4f0" />

      <path
        d={artPaths[i][1]}
        fill="none"
        stroke="#18247a"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  </svg>
);

// Free Unsplash photos, same order as highlights
const photos = [
  "photo-1487014679447-9f8336841d58",
  "photo-1563013544-824ae1b704d3",
  "photo-1658297063569-162817482fb6",
  "photo-1768293336571-c48f8765a82d",
];

const Buttons = () => (
  <div className="wd-actions">
    <Link href="/contact-us" className="wd-btn">Get Your Website ↗</Link>
  </div>
);

const Heading = ({ label, title, accent, text }: { label: string; title: string; accent: string; text?: string }) => (
  <header className="wd-heading">
    <span className="wd-eyebrow">{label}</span>
    <h2>{title} <em>{accent}</em></h2>
    {text && <p>{text}</p>}
  </header>
);

const styles = `
@import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Montserrat:wght@700;800&display=swap");
.wd {
  --navy: #18247a;
  --sky: #36b4f0;
  --soft: #f5f8fd;
  --text: #727b90;
  --line: #e2eaf6;
  background: #fff;
  color: var(--text);
  font-family: "DM Sans", sans-serif;
  line-height: 1.8;
}
.wd *, .wd *::before, .wd *::after {
  box-sizing: border-box;
}
.wd h1, .wd h2, .wd h3, .wd h4 {
  font-family: "Montserrat", sans-serif;
  color: var(--navy);
  line-height: 1.2;
  margin: 0 0 14px;
}
.wd h1 {
  font-size: clamp(34px, 4.6vw, 62px);
  font-weight: 800;
  letter-spacing: -0.03em;
}
.wd h2 {
  font-size: clamp(27px, 3.4vw, 44px);
  font-weight: 800;
  letter-spacing: -0.02em;
}
.wd h3 {
  font-size: 19px;
}
.wd h4 {
  font-size: 14px;
  color: #1887c4;
}
.wd em {
  display: block;
  font-style: normal;
  color: var(--sky);
}
.wd p {
  margin: 0 0 16px;
}
.wd strong {
  color: var(--navy);
}
.wd .wd-wrap {
  width: min(1200px, 100% - 40px);
  margin: 0 auto;
}
.wd .wd-section {
  padding: 90px 0;
}
.wd .wd-soft, .wd .wd-hero {
  background: var(--soft);
}
.wd .wd-split {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  align-items: center;
}
.wd .wd-top {
  align-items: start;
}
.wd .wd-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
  color: var(--sky);
  font-size: 14px;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}
.wd .wd-eyebrow::before, .wd .wd-eyebrow::after {
  content: "";
  flex: none;
  width: 32px;
  height: 3px;
  background: var(--sky);
}
.wd .wd-heading {
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
}
.wd .wd-top .wd-heading {
  margin: 0;
  text-align: left;
}
.wd .wd-center {
  max-width: 820px;
  text-align: center;
}
.wd .wd-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 28px;
}
.wd .wd-btn {
  display: inline-block;
  padding: 13px 30px;
  border: 2px solid var(--sky);
  border-radius: 8px;
  background: var(--sky);
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  transition: 0.25s;
}
.wd .wd-btn:hover {
  background: var(--navy);
  border-color: var(--navy);
  color: #fff;
}
.wd .wd-btn--ghost {
  background: #fff;
  color: var(--navy);
}
.wd a:focus-visible, .wd button:focus-visible {
  outline: 3px solid var(--navy);
  outline-offset: 3px;
}
.wd .wd-hero {
  padding: 90px 0;
}
.wd .wd-visual {
  padding: 14px;
  background: #fff;
  border-radius: 28px 90px 28px 90px;
  box-shadow: 0 30px 60px rgba(24, 36, 122, 0.14);
}
.wd .wd-image {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 18px 76px 18px 76px;
}
.wd .wd-rows article {
  display: grid;
  grid-template-columns: 1fr 1.4fr 1.4fr;
  gap: 30px;
  align-items: center;
  padding: 34px 20px;
  border-bottom: 1px solid var(--line);
  transition: background 0.25s;
}
.wd .wd-rows article:hover {
  background: var(--soft);
}
.wd .wd-rows article span {
  color: var(--sky);
  font-weight: 700;
}
.wd .wd-rows article h2 {
  font-size: 22px;
  margin: 0;
}
.wd .wd-rows article p {
  margin: 0;
}
.wd .wd-about {
  padding-left: 30px;
  border-left: 4px solid var(--sky);
}
.wd .wd-services {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}
.wd .wd-services article {
  padding: 32px 28px;
  border: 1px solid var(--line);
  border-radius: 18px;
  transition: 0.25s;
}
.wd .wd-services article:hover {
  border-color: var(--sky);
  box-shadow: 0 18px 40px rgba(24, 36, 122, 0.12);
}
.wd .wd-services span {
  display: inline-block;
  margin-bottom: 20px;
  padding: 6px 16px;
  border-radius: 8px;
  background: var(--navy);
  color: #fff;
  font-weight: 700;
}
.wd .wd-steps {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
  margin: 0;
  padding: 0;
  list-style: none;
  counter-reset: step;
}
.wd .wd-steps li {
  counter-increment: step;
  padding: 28px 24px;
  background: #fff;
  border-radius: 18px;
  border-top: 5px solid var(--sky);
}
.wd .wd-steps li::before {
  content: counter(step);
  display: block;
  font: 800 48px "Montserrat", sans-serif;
  color: var(--navy);
}
.wd .wd-dark {
  background: var(--navy);
  color: #cbd3f5;
}
.wd .wd-dark h2, .wd .wd-dark h3 {
  color: #fff;
}
.wd .wd-why {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 20px;
}
.wd .wd-why article {
  flex: 1 1 300px;
  max-width: 385px;
  padding: 28px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 18px;
  background: rgba(255, 255, 255, 0.06);
}
.wd .wd-faq {
  display: grid;
  grid-template-columns: 340px 1fr;
  gap: 36px;
  align-items: start;
}
.wd .wd-cat {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  width: 100%;
  margin-bottom: 12px;
  padding: 20px 22px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: #fff;
  color: var(--navy);
  font: 700 16px "DM Sans", sans-serif;
  text-align: left;
  cursor: pointer;
  transition: 0.25s;
}
.wd .wd-cat[aria-pressed=true] {
  background: var(--navy);
  border-color: var(--navy);
  color: #fff;
}
.wd .wd-help {
  display: grid;
  margin-top: 24px;
  padding: 24px;
  border-radius: 14px;
  background: var(--sky);
  color: var(--navy);
}
.wd .wd-help a {
  color: var(--navy);
  font-weight: 700;
}
.wd .wd-qa {
  margin-bottom: 14px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: #fff;
  transition: 0.3s;
}
.wd .wd-qa button {
  display: flex;
  align-items: center;
  gap: 18px;
  width: 100%;
  padding: 22px;
  border: 0;
  background: none;
  color: var(--navy);
  font: 700 17px/1.5 "DM Sans", sans-serif;
  text-align: left;
  cursor: pointer;
}
.wd .wd-qa b {
  flex: none;
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background: var(--soft);
  color: var(--sky);
}
.wd .wd-qa span {
  flex: 1;
}
.wd .wd-qa i {
  flex: none;
  width: 10px;
  height: 10px;
  border: solid var(--sky);
  border-width: 0 3px 3px 0;
  transform: rotate(45deg);
  transition: transform 0.3s;
}
.wd .wd-qa.is-open {
  border-color: var(--sky);
  box-shadow: 0 16px 36px rgba(54, 180, 240, 0.18);
}
.wd .wd-qa.is-open b {
  background: var(--sky);
  color: #fff;
}
.wd .wd-qa.is-open i {
  transform: rotate(225deg);
}
.wd .wd-qa.is-open .wd-answer {
  grid-template-rows: 1fr;
  visibility: visible;
}
.wd .wd-answer {
  display: grid;
  grid-template-rows: 0fr;
  visibility: hidden;
  transition: grid-template-rows 0.3s, visibility 0.3s;
}
.wd .wd-answer > div {
  overflow: hidden;
}
.wd .wd-answer p {
  margin: 0;
  padding: 0 24px 24px 84px;
}
.wd .wd-cta {
  padding: 60px 30px;
  border-radius: 28px;
  background: var(--navy);
  color: #cbd3f5;
  text-align: center;
}
.wd .wd-cta h2 {
  color: #fff;
}
.wd .wd-cta p {
  max-width: 760px;
  margin-inline: auto;
}
.wd .wd-cta .wd-actions {
  justify-content: center;
}
.wd .wd-cta .wd-btn:hover {
  background: #fff;
  border-color: #fff;
  color: var(--navy);
}
@media (max-width: 900px) {
  .wd .wd-section, .wd .wd-hero {
    padding: 56px 0;
  }
  .wd .wd-split, .wd .wd-faq, .wd .wd-rows article {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .wd .wd-services, .wd .wd-steps {
    grid-template-columns: repeat(2, 1fr);
  }
}
@media (max-width: 600px) {
  .wd .wd-services, .wd .wd-steps {
    grid-template-columns: 1fr;
  }
  .wd .wd-eyebrow {
    gap: 8px;
    font-size: 12px;
  }
  .wd .wd-eyebrow::before, .wd .wd-eyebrow::after {
    width: 18px;
  }
  .wd .wd-qa button {
    gap: 10px;
    padding: 16px;
    font-size: 15px;
  }
  .wd .wd-answer p {
    padding: 0 16px 18px;
  }
}

/* attractive extras */
.wd { overflow: clip; }
.wd .wd-hero { background: radial-gradient(circle at 90% 10%, #d4effd, transparent 45%), radial-gradient(circle at 0 100%, #e4e8ff, transparent 40%), var(--soft); }
.wd .wd-checks { display: flex; flex-wrap: wrap; gap: 10px; margin: 26px 0 0; padding: 0; list-style: none; }
.wd .wd-checks li { padding: 6px 14px; border-radius: 99px; background: #fff; border: 1px solid var(--line); color: var(--navy); font-weight: 700; font-size: 13px; }
.wd .wd-checks li::before { content: "✓ "; color: var(--sky); }
.wd .wd-visual { position: relative; }
.wd .wd-float { position: absolute; left: -18px; bottom: -22px; display: flex; align-items: center; gap: 12px; padding: 14px 20px; border-radius: 14px; background: var(--navy); color: #fff; font-weight: 700; box-shadow: 0 16px 34px rgba(24,36,122,.3); }
.wd .wd-icon { display: grid; place-items: center; width: 54px; height: 54px; margin-bottom: 20px; border-radius: 16px; background: linear-gradient(135deg, var(--sky), var(--navy)); color: #fff; }
.wd .wd-icon svg { width: 27px; height: 27px; fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; stroke-linejoin: round; }
.wd .wd-banners { display: grid; grid-template-columns: repeat(2, 1fr); gap: 24px; }
.wd .wd-banners article { padding: 38px; border-radius: 24px; border: 1px solid var(--line); background: linear-gradient(145deg, #fff, var(--soft)); transition: .3s; }
.wd .wd-banners article:hover { transform: translateY(-6px); border-color: var(--sky); box-shadow: 0 22px 44px rgba(24,36,122,.12); }
.wd .wd-banners h2 { font-size: 23px; }
.wd .wd-banners small { display: block; margin-bottom: 8px; color: #1887c4; font-weight: 700; font-size: 14px; }
.wd .wd-services { display: flex; flex-wrap: wrap; justify-content: center; }
.wd .wd-services article { position: relative; flex: 0 1 calc((100% - 44px) / 3); }
.wd .wd-services article > span { position: absolute; top: 28px; right: 24px; margin: 0; padding: 0; background: none; color: #dbe6f6; font: 800 40px "Montserrat", sans-serif; }
.wd .wd-services article:hover { transform: translateY(-6px); background: linear-gradient(180deg, #fff, #eef8fe); }
.wd .wd-why .wd-icon { background: var(--sky); }
.wd .wd-location { padding: 60px 30px; border-radius: 28px; border: 2px dashed var(--sky); background: var(--soft); max-width: 960px; }
.wd .wd-cta { background: linear-gradient(120deg, var(--navy) 40%, #1d6fb8); }
@media (max-width: 900px) { .wd .wd-banners { grid-template-columns: 1fr; } .wd .wd-services article { flex-basis: calc((100% - 22px) / 2); } }
@media (max-width: 600px) { .wd .wd-services article { flex-basis: 100%; } .wd .wd-float { left: 8px; } .wd .wd-banners article { padding: 26px; } }
@media (prefers-reduced-motion: reduce) { .wd * { transition: none !important; } }

/* showcase with website models */
.wd .wd-showcase { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 30px; }
.wd .wd-showcase article { display: flex; flex-direction: column; overflow: hidden; border-radius: 26px; background: #fff; border: 1px solid var(--line); box-shadow: 0 16px 40px rgba(24,36,122,.08); }
.wd .wd-stage { display: flex; flex-direction: column; justify-content: center; min-height: 370px; padding: 32px; background: linear-gradient(145deg, #e6f5fd, #e9ecff); }
.wd .wd-info { flex: 1; padding: 30px 32px 20px; border-top: 4px solid var(--sky); }
.wd .wd-showcase small { display: block; margin-bottom: 10px; color: #1887c4; font-size: 14px; font-weight: 700; }
.wd .wd-showcase h2 { font-size: clamp(21px, 2vw, 27px); }
.wd .wd-mock { min-width: 0; font-size: 12px; line-height: 1.4; color: var(--navy); }
.wd .wd-window { overflow: hidden; border-radius: 16px; background: #fff; box-shadow: 0 24px 48px rgba(24,36,122,.16); }
.wd .wd-bar { display: flex; align-items: center; gap: 6px; padding: 10px 14px; background: var(--navy); color: #cbd3f5; }
.wd .wd-bar i { width: 9px; height: 9px; border-radius: 50%; background: var(--sky); }
.wd .wd-bar span { margin-left: 8px; }
.wd .wd-screen { min-height: 270px; padding: 16px; }
.wd .wd-nav { display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; margin-bottom: 14px; }
.wd .wd-banner { display: flex; flex-direction: column; align-items: flex-start; justify-content: center; gap: 10px; min-height: 100px; margin-bottom: 12px; padding: 18px; border-radius: 12px; background: linear-gradient(120deg, var(--navy), var(--sky)); color: #fff; font-size: 18px; }
.wd .wd-mock em { display: inline-block; margin: 0; padding: 5px 12px; border-radius: 6px; background: var(--sky); color: #fff; font-size: 11px; font-weight: 700; }
.wd .wd-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
.wd .wd-tiles > div { padding: 10px; border-radius: 10px; background: var(--soft); text-align: center; font-weight: 700; }
.wd .wd-mock u { display: block; height: 9px; margin-bottom: 10px; border-radius: 5px; background: #dbe6f6; text-decoration: none; }
.wd .wd-product { display: block; margin-bottom: 6px; font-size: 30px; }
.wd .wd-admin { display: flex; gap: 14px; padding: 0 14px 0 0; }
.wd .wd-side { display: grid; align-content: start; gap: 14px; padding: 16px 12px; background: #101a5c; color: #fff; }
.wd .wd-editor { flex: 1; padding-top: 16px; }
.wd .wd-devices { display: flex; align-items: flex-end; justify-content: center; gap: 12px; }
.wd .wd-device { padding: 10px; border: 6px solid var(--navy); border-radius: 14px; background: #fff; box-shadow: 0 18px 36px rgba(24,36,122,.16); }
.wd .wd-desktop { width: 55%; height: 250px; }
.wd .wd-tablet { width: 27%; height: 200px; }
.wd .wd-phone { width: 16%; height: 150px; padding: 6px; }
.wd .wd-device b { display: block; height: 35%; margin-bottom: 10px; border-radius: 8px; background: linear-gradient(120deg, var(--navy), var(--sky)); }
.wd .wd-device i { display: block; height: 7px; margin-bottom: 7px; border-radius: 4px; background: #dbe6f6; }
.wd .wd-device > div { display: flex; flex-wrap: wrap; gap: 6px; }
.wd .wd-device u { flex: 1 1 30px; height: 30px; margin: 0; }
.wd .wd-phone u:nth-child(n+2) { display: none; }
@media (max-width: 900px) {
  .wd .wd-showcase { grid-template-columns: minmax(0, 1fr); }
  .wd .wd-stage { min-height: 0; padding: 18px; }
  .wd .wd-info { padding: 22px 20px 8px; }
  .wd .wd-side { display: none; }
  .wd .wd-admin { padding-left: 14px; }
}

/* card illustrations */
.wd .wd-dark p { color: #cbd3f5; }
.wd .wd-services article > span { top: 40px; right: 40px; color: #18247a; font-size: 18px; }
.wd .wd-reply p { margin: 0; padding: 0 24px 24px 84px; }
@media (max-width: 600px) { .wd .wd-reply p { padding: 0 16px 18px; } }

/* section 2: animated photos */
.wd .wd-photo { overflow: hidden; aspect-ratio: 3 / 2; background: linear-gradient(145deg, var(--navy), var(--sky)); }
.wd .wd-photo img { display: block; width: 100%; height: 100%; object-fit: cover; animation: wd-zoom 10s ease-in-out infinite alternate; }
.wd .wd-showcase article { transition: translate .35s, box-shadow .35s; }
.wd .wd-showcase article:hover { translate: 0 -10px; box-shadow: 0 28px 56px rgba(24,36,122,.18); }
@keyframes wd-zoom { from { transform: scale(1); } to { transform: scale(1.14); } }
@keyframes wd-rise { from { opacity: 0; transform: translateY(60px); } to { opacity: 1; transform: none; } }
@supports (animation-timeline: view()) {
  .wd .wd-showcase article { animation: wd-rise both; animation-timeline: view(); animation-range: entry 0% entry 45%; }
}
/* FAQ */
.wd .wd-radio { position: absolute; opacity: 0; pointer-events: none; }
.wd .wd-panels > div { display: none; }
#wd-tab-0:checked ~ .wd-panels > div:nth-child(1), #wd-tab-1:checked ~ .wd-panels > div:nth-child(2), #wd-tab-2:checked ~ .wd-panels > div:nth-child(3) { display: block; }
#wd-tab-0:checked ~ aside label[for="wd-tab-0"], #wd-tab-1:checked ~ aside label[for="wd-tab-1"], #wd-tab-2:checked ~ aside label[for="wd-tab-2"] { background: #18247a; border-color: #18247a; color: #fff; }
#wd-tab-0:focus-visible ~ aside label[for="wd-tab-0"], #wd-tab-1:focus-visible ~ aside label[for="wd-tab-1"], #wd-tab-2:focus-visible ~ aside label[for="wd-tab-2"] { outline: 3px solid var(--sky); outline-offset: 2px; }
.wd .wd-qa summary { display: flex; align-items: center; gap: 18px; padding: 22px; color: var(--navy); font-weight: 700; font-size: 17px; line-height: 1.5; cursor: pointer; list-style: none; }
.wd .wd-qa summary::-webkit-details-marker { display: none; }
.wd .wd-qa[open] { border-color: var(--sky); box-shadow: 0 16px 36px rgba(54,180,240,.18); }
.wd .wd-qa[open] b { background: var(--sky); color: #fff; }
.wd .wd-qa[open] i { transform: rotate(225deg); }
.wd .wd-qa[open] .wd-reply { animation: wd-open .35s ease; }
@keyframes wd-open { from { opacity: 0; transform: translateY(-8px); } to { opacity: 1; transform: none; } }
@media (max-width: 600px) { .wd .wd-qa summary { gap: 10px; padding: 16px; font-size: 15px; } }
@media (prefers-reduced-motion: reduce) { .wd * { animation: none !important; } }
`;

export default function WebsiteDevelopment() {
  return (
    <div className="wd">
      <style dangerouslySetInnerHTML={{ __html: styles }} />

      <section className="wd-hero">
        <div className="wd-wrap wd-split">
          <div>
            <span className="wd-eyebrow">Website Development Company in Nagercoil</span>
            <h1>Professional Websites <em>for Growing Businesses.</em></h1>
            <p><strong>SBros Tech</strong> creates professional, responsive and user-friendly websites that help businesses build a strong online presence and connect with their customers. We focus on clean design, reliable functionality and smooth browsing experiences across different devices.</p>
            <p>From business and corporate websites to e-commerce platforms and custom web solutions, we develop websites around your brand identity and business requirements.</p>
            <Buttons />
            <ul className="wd-checks">
              <li>Responsive Web Design</li>
              <li>Professional Development</li>
              <li>Business-Focused Solutions</li>
            </ul>
          </div>
          <div className="wd-visual">
            <Image src="/assets/images/Showcase.webp" alt="Professional website development and digital business solutions by SBros Tech" width={720} height={600} sizes="(max-width: 900px) 100vw, 50vw" priority className="wd-image" />
            <div className="wd-float">{"</>"} Built for Your Business</div>
          </div>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap wd-showcase">
          {highlights.map((h, i) => (
            <article key={h.label}>
              <div className="wd-photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`https://images.unsplash.com/${photos[i]}?auto=format&fit=crop&w=1000&h=680&q=75`} alt={h.label} loading="lazy" />
              </div>
              <div className="wd-info">
                <small>{h.label}</small>
                <h2>{h.title}</h2>
                <p>{h.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="wd-section wd-soft">
        <div className="wd-wrap wd-split wd-top">
          <Heading label="About our website development" title="Websites Designed to Support" accent="Your Business Goals." />
          <div className="wd-about">
            <p>Your website is an important part of your business presence. At SBros Tech, we create websites that clearly present your brand, explain your services and make it easier for customers to connect with your business.</p>
            <p>As a website development company serving Nagercoil and Kanyakumari, we work with businesses to understand their goals, audience and website requirements. Our approach combines visual design, useful content, responsive layouts and reliable functionality.</p>
            <p>Whether you need a new business website, an online store or a custom web solution, we focus on building a website that suits your requirements and supports your business objectives.</p>
          </div>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap">
          <Heading label="Our website development services" title="Website Solutions" accent="for Different Business Needs." text="We provide website development services to help businesses establish their online presence, present their services and reach their customers." />
          <div className="wd-services">
            {services.map(([title, subtitle, text], i) => (
              <article key={title}>
                <span>{String(i + 1).padStart(2, "0")}</span>
                <Art i={i} />
                <h3>{title}</h3>
                <h4>{subtitle}</h4>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wd-section wd-soft">
        <div className="wd-wrap">
          <Heading label="Our website development process" title="From Your Idea to" accent="A Professional Website." text="We follow a structured process to understand your requirements and develop a website that supports your business objectives." />
          <ol className="wd-steps">
            {steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="wd-section wd-dark">
        <div className="wd-wrap">
          <Heading label="Why choose SBros Tech?" title="A Reliable Website Development" accent="Partner for Your Business." text="Choosing the right website development partner helps ensure your website reflects your business and meets your requirements. At SBros Tech, we focus on practical design, useful functionality and a smooth user experience." />
          <div className="wd-why">
            {reasons.map(([title, text], i) => (
              <article key={title}>
                <Art i={[11, 4, 12, 13, 14][i]} />
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="wd-section">
        <div className="wd-wrap wd-center wd-location">
          <Heading label="Website development in Nagercoil and Kanyakumari" title="Helping Businesses Build" accent="Their Online Presence." />
          <p>SBros Tech provides website development services in Nagercoil, serving businesses across Kanyakumari and surrounding areas. We work with businesses to create professional websites that present their services, communicate their brand and make it easier for customers to get in touch.</p>
          <p>Whether you are starting a new business, updating an existing website or planning an online store, our team is ready to discuss your website requirements.</p>
          <Link href="/contact-us" className="wd-btn">Contact Us ↗</Link>
        </div>
      </section>

      <section className="wd-section wd-soft">
        <div className="wd-wrap">
          <Heading label="Frequently asked questions" title="Website Development" accent="FAQs." text="Find answers to common questions about our website development services, website solutions, projects and technical support." />
          <div className="wd-faq">
            {faqGroups.map((g, i) => (
              <input key={g.name} type="radio" name="wd-tab" id={`wd-tab-${i}`} className="wd-radio" defaultChecked={i === 0} />
            ))}
            <aside>
              {faqGroups.map((g, i) => (
                <label key={g.name} htmlFor={`wd-tab-${i}`} className="wd-cat">
                  {g.name}
                  <span aria-hidden="true">→</span>
                </label>
              ))}
              <div className="wd-help">
                <strong>Still have questions?</strong>
                <a href="tel:+917811009192">+91 7811009192</a>
                <a href="mailto:info@sbrostech.com">info@sbrostech.com</a>
              </div>
            </aside>

            <div className="wd-panels">
              {faqGroups.map((g, i) => (
                <div key={g.name}>
                  {g.items.map(([q, a], j) => (
                    <details
                      key={q}
                      className="wd-qa"
                      {...({ name: `wd-faq-${i}`, open: j === 0 } as object)}
                      onToggle={(e) => {
                        const current = e.currentTarget;
                        if (!current.open) return;
                        current.parentElement?.querySelectorAll("details").forEach((d) => {
                          if (d !== current) d.open = false;
                        });
                      }}
                    >
                      <summary>
                        <b>Q{j + 1}</b>
                        <span>{q}</span>
                        <i aria-hidden="true" />
                      </summary>
                      <div className="wd-reply">
                        <p>{a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}