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

export default function WebsiteDevelopment() {
  return (
    <div className="wd">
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
                        <p>
                          {a}
                          {j === 0 && (
                            <>
                              <br />
                              <Link href="/contact-us" className="wd-btn">Contact Us ↗</Link>
                            </>
                          )}
                        </p>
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