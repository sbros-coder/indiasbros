import React from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  CONFIG – links / image inga mattum maathina podhum                 */
/* ------------------------------------------------------------------ */
const HERO_IMAGE = "/assets/images/happy.webp"; // <-- unga image path (same as old)
const FORM_LINK = "/training-services#form1"; // enroll link (same as old)
const CONTACT_LINK = "/contact-us"; // contact link (same as old)
const EMAIL = "info@sbrostech.com";
const WEBSITE = "https://sbrostech.com/"; // same as old

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */
const heroStats = [
  { value: "100", label: "Training Hours" },
  { value: "11", label: "Course Modules" },
  { value: "5+", label: "Projects" },
  { value: "10+", label: "Tools" },
];

const benefits = [
  {
    icon: "fa-chart-line",
    title: "Huge Career Opportunities",
    text: "Explore digital marketing opportunities across different industries and learn about career paths in the online marketing field.",
  },
  {
    icon: "fa-money-bill-wave",
    title: "High-Paying Jobs",
    text: "Develop practical digital marketing skills that can help you prepare for professional marketing roles.",
  },
  {
    icon: "fa-store",
    title: "Boost for Entrepreneurs",
    text: "Learn how to promote your own brand, products and business through online marketing.",
  },
  {
    icon: "fa-bullseye",
    title: "In-Demand Skills",
    text: "Understand important digital marketing areas, including SEO, social media marketing, content marketing, email marketing and paid advertising.",
  },
  {
    icon: "fa-laptop-code",
    title: "Hands-On Experience",
    text: "Practise campaign planning and marketing activities through live projects and practical exercises.",
  },
  {
    icon: "fa-globe",
    title: "Global Opportunities",
    text: "Understand digital marketing opportunities in different markets, including remote work opportunities.",
  },
];

const suitableFor = [
  "Marketing and sales professionals who want to improve their skills.",
  "Business owners and entrepreneurs who want to grow online.",
  "Students, higher secondary pass-outs and graduates.",
  "People interested in changing their career.",
  "Non-IT professionals exploring digital marketing opportunities.",
  "Content creators and influencers who want to build their brand.",
];

const audience = [
  {
    icon: "fa-graduation-cap",
    title: "Students & Graduates",
    text: "Learn digital marketing fundamentals and explore career opportunities.",
  },
  {
    icon: "fa-bullhorn",
    title: "Marketing Professionals",
    text: "Improve your existing marketing knowledge with practical digital skills.",
  },
  {
    icon: "fa-shop",
    title: "Business Owners",
    text: "Understand how to promote your business, products and services online.",
  },
  {
    icon: "fa-laptop-house",
    title: "Freelancers",
    text: "Develop digital marketing skills for freelance work and projects.",
  },
  {
    icon: "fa-route",
    title: "Career Switchers",
    text: "Learn the basics of digital marketing and explore a new career direction.",
  },
  {
    icon: "fa-video",
    title: "Content Creators",
    text: "Understand online promotion and ways to build your digital presence.",
  },
];

const prerequisites = [
  "Basic computer knowledge and internet browsing skills.",
  "School-level mathematics is helpful but not compulsory.",
  "Interest in learning digital marketing.",
  "A personal laptop is required for practical training.",
];

const modules = [
  {
    no: "01",
    title: "Introduction to Digital Marketing",
    text: "Understand the digital marketing environment, different marketing channels and available career opportunities.",
  },
  {
    no: "02",
    title: "WordPress Website Designing",
    text: "Learn how to create professional websites using WordPress without writing code.",
  },
  {
    no: "03",
    title: "Search Engine Optimization (SEO)",
    text: "Understand on-page SEO, off-page SEO, technical SEO and keyword research to improve website visibility in search engines.",
  },
  {
    no: "04",
    title: "Content Marketing",
    text: "Learn content planning, blogging and copywriting techniques to create useful online content.",
  },
  {
    no: "05",
    title: "Social Media Marketing (SMM)",
    text: "Explore Facebook, Instagram, LinkedIn and other social media marketing strategies.",
  },
  {
    no: "06",
    title: "Search Engine Marketing (SEM)",
    text: "Learn Google Ads, pay-per-click (PPC) campaigns and basic ad optimization techniques.",
  },
  {
    no: "07",
    title: "Email Marketing",
    text: "Understand email campaigns, email automation and email list building.",
  },
  {
    no: "08",
    title: "Affiliate & Influencer Marketing",
    text: "Learn about affiliate marketing, partnership strategies and influencer collaborations.",
  },
  {
    no: "09",
    title: "Web Analytics & Conversion",
    text: "Understand Google Analytics, conversion optimization and A/B testing to measure marketing performance.",
  },
  {
    no: "10",
    title: "Digital Marketing Strategy & Tools",
    text: "Learn campaign planning, digital marketing tools and marketing automation.",
  },
  {
    no: "11",
    title: "Emerging Trends",
    text: "Explore new digital marketing trends, including AI in marketing, voice search and video marketing.",
  },
];

const outcomes = [
  {
    title: "Explore Career Opportunities",
    text: "Understand different digital marketing roles and career opportunities across industries.",
  },
  {
    title: "Build Digital Marketing Skills",
    text: "Develop knowledge of important digital marketing concepts and techniques.",
  },
  {
    title: "Promote Your Business Online",
    text: "Understand how to promote your own brand, products or business through digital platforms.",
  },
  {
    title: "Learn Important Marketing Techniques",
    text: "Gain knowledge of SEO, social media, content marketing, email marketing and paid advertising.",
  },
  {
    title: "Gain Practical Experience",
    text: "Apply what you learn through practical projects and campaign activities.",
  },
  {
    title: "Receive Course Certification",
    text: "Earn an SBros Tech course completion certificate after meeting the course and assessment requirements.",
  },
];

const metrics = [
  { value: "11", label: "Modules" },
  { value: "100", label: "Training Hours" },
  { value: "10+", label: "Tools Covered" },
  { value: "5+", label: "Projects" },
];

const batches = [
  {
    icon: "fa-sun",
    title: "Weekday Batch",
    days: "Monday to Friday",
    perDay: "2 hours per day",
  },
  {
    icon: "fa-calendar-days",
    title: "Weekend Batch",
    days: "Saturday and Sunday",
    perDay: "5 hours per day",
  },
];

const courseInfo = [
  {
    icon: "fa-book-open",
    title: "Course Materials",
    text: "Study materials, templates and tools will be provided to support your learning throughout the course.",
  },
  {
    icon: "fa-language",
    title: "Language of Instruction",
    text: "The course is conducted in English. Tamil can also be used upon request.",
  },
  {
    icon: "fa-calendar-check",
    title: "Attendance Policy",
    text: "Students must maintain a minimum of 75% attendance to be eligible for course certification.",
  },
];

/* ------------------------------------------------------------------ */
/*  Small reusable piece                                               */
/* ------------------------------------------------------------------ */
const SectionHead = ({
  tag,
  title,
  sub,
  light = false,
}: {
  tag: string;
  title: string;
  sub?: string;
  light?: boolean;
}) => (
  <div
    className={`dm-head ${light ? "dm-head-light" : ""}`}
    style={{ textAlign: "center" }}
  >
    <span className="dm-pill">{tag}</span>
    <h2 style={{ textAlign: "center" }}>{title}</h2>
    {sub && (
      <p
        style={{
          textAlign: "center",
          width: "100%",
          maxWidth: "760px",
          margin: "14px auto 0",
        }}
      >
        {sub}
      </p>
    )}
  </div>
);

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
const DigitalMarketing = () => {
  return (
    <div className="dm-page">
      {/* ============ HERO ============ */}
      <section className="dm-hero">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className="dm-pill">Professional Training</span>
              <h1 className="dm-hero-title">
                Digital Marketing Course in Nagercoil
              </h1>
              <p className="dm-hero-sub">Master the Digital World</p>
              <p className="dm-hero-text">
                Learn digital marketing with practical training at SBros Tech.
                Develop useful skills in SEO, social media marketing, Google
                Ads, content marketing and other important areas of online
                marketing. Get hands-on experience through practical exercises,
                live projects and real-world campaign activities.
              </p>

              <div className="dm-hero-stats">
                {heroStats.map((s) => (
                  <div key={s.label}>
                    <strong>{s.value}</strong>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>

              <div className="dm-btn-row">
                <a className="dm-btn dm-btn-primary" href={FORM_LINK}>
                  Enroll Now - ₹12,000
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </a>
              </div>

              <ul className="dm-hero-note">
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Practical Learning
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Live Projects
                </li>
                <li>
                  <i className="fa-solid fa-circle-check" aria-hidden="true" />
                  Course Certification
                </li>
              </ul>
            </div>

            <div className="col-lg-6">
              <div className="dm-visual">
                <div className="dm-visual-img">
                  <Image
                    src={HERO_IMAGE}
                    alt="Digital marketing students at SBros Tech training centre, Nagercoil"
                    width={640}
                    height={600}
                    priority
                  />
                  <div className="dm-visual-caption">
                    <span>Career-Focused Training</span>
                    <h2>Learn. Practise. Grow.</h2>
                    <p>
                      Build your digital marketing knowledge with structured
                      training at SBros Tech.
                    </p>
                  </div>
                </div>

                <div className="dm-float dm-float-top">
                  <span className="dm-float-icon">
                    <i className="fa-solid fa-chart-line" aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Real-World Skills</strong>
                    <small>Practical campaign experience</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY LEARN (navy panel + grid) ============ */}
      <section className="dm-section">
        <div className="container">
          <div className="dm-adv">
            <div className="dm-adv-side">
              <span className="dm-pill">Why Choose This Course</span>
              <h2>Why Learn Digital Marketing?</h2>
              <p>
                Digital marketing skills are useful for businesses,
                professionals and students. This course helps you understand
                online marketing methods and develop practical skills to reach
                the right audience.
              </p>
              <div className="dm-adv-badge">
                <strong>100</strong>
                <span>hours of practical training</span>
              </div>
            </div>

            <div className="dm-adv-grid">
              {benefits.map((b) => (
                <article className="dm-adv-card" key={b.title}>
                  <span className="dm-adv-icon">
                    <i className={`fa-solid ${b.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHO CAN JOIN (text + staggered tiles) ============ */}
      <section className="dm-section dm-alt">
        <div className="container">
          <div className="dm-who">
            <div className="dm-who-text">
              <span className="dm-pill">Who Can Join?</span>
              <h2>Designed for Your Next Step</h2>
              <p>
                Whether you are a student, business owner or working
                professional, this digital marketing course helps you understand
                online marketing and develop useful skills.
              </p>
              <h3>This course is suitable for:</h3>
              <ul className="dm-ticks">
                {suitableFor.map((s) => (
                  <li key={s}>
                    <i className="fa-solid fa-check" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dm-who-tiles">
              {audience.map((a) => (
                <div className="dm-tile" key={a.title}>
                  <span className="dm-tile-icon">
                    <i className={`fa-solid ${a.icon}`} aria-hidden="true" />
                  </span>
                  <h4>{a.title}</h4>
                  <p>{a.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ PREREQUISITES (stepper strip) ============ */}
      <section className="dm-section">
        <div className="container">
          <SectionHead
            tag="Get Ready to Learn"
            title="Course Prerequisites"
            sub="You do not need an advanced technical background to join this digital marketing training course. A basic understanding of computers and an interest in online marketing are enough to get started."
          />
          <ol className="dm-checkpoints">
            {prerequisites.map((p, i) => (
              <li key={p}>
                <span className="dm-checkpoint-dot">
                  <i className="fa-solid fa-check" aria-hidden="true" />
                </span>
                <small>Step {i + 1}</small>
                <p>{p}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ CURRICULUM (zigzag timeline) ============ */}
      <section className="dm-section dm-alt">
        <div className="container">
          <SectionHead
            tag="Your Learning Journey"
            title="Digital Marketing Course Curriculum"
            sub="Learn digital marketing through 11 structured modules. The course covers important marketing concepts, online platforms, tools and campaign techniques."
          />
          <ol className="dm-timeline">
            {modules.map((m) => (
              <li className="dm-tl-item" key={m.no}>
                <span className="dm-tl-no">{m.no}</span>
                <div className="dm-tl-card">
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ OUTCOMES (navy, big numerals) ============ */}
      <section className="dm-section dm-navy">
        <div className="container">
          <SectionHead
            light
            tag="Your Future Starts Here"
            title="What You'll Achieve"
            sub="Through guided learning, practical exercises and project-based activities, you will develop a foundation in digital marketing. After completing the course, you will be able to:"
          />
          <div className="dm-outcomes">
            {outcomes.map((o, i) => (
              <div className="dm-outcome" key={o.title}>
                <span className="dm-outcome-no">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>

          <div className="dm-metrics">
            {metrics.map((m) => (
              <div key={m.label}>
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SCHEDULE (wide rows) ============ */}
      <section className="dm-section">
        <div className="container">
          <SectionHead
            tag="Learn at Your Pace"
            title="Flexible Schedule Options"
            sub="Choose a training batch that fits your daily schedule. SBros Tech offers weekday and weekend learning options."
          />
          <div className="dm-batches">
            {batches.map((b) => (
              <div className="dm-batch" key={b.title}>
                <span className="dm-batch-icon">
                  <i className={`fa-solid ${b.icon}`} aria-hidden="true" />
                </span>
                <div className="dm-batch-name">
                  <h3>{b.title}</h3>
                  <p>{b.days}</p>
                </div>
                <ul className="dm-batch-stats">
                  <li>
                    <strong>{b.perDay.split(" ")[0]} hrs</strong>
                    <span>per day</span>
                  </li>
                  <li>
                    <strong>10 hrs</strong>
                    <span>per week</span>
                  </li>
                  <li className="dm-batch-total">
                    <strong>10 Weeks</strong>
                    <span>Total Duration</span>
                  </li>
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ASSESSMENT + CERTIFICATION ============ */}
      <section className="dm-section dm-alt">
        <div className="container">
          <SectionHead
            tag="Measure Your Progress"
            title="Assessment & Certification"
            sub="Your learning progress is evaluated through written and practical assessments. These assessments help demonstrate your understanding of digital marketing concepts and practical campaign activities."
          />
          <div className="dm-assess">
            <div className="dm-assess-steps">
              <h3>Assessment Structure</h3>
              <ol>
                <li>
                  <span>01</span>
                  <div>
                    <h4>Written Assessment</h4>
                    <p>2 hours to assess your digital marketing knowledge.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <h4>Practical Project</h4>
                    <p>
                      2 hours to demonstrate your practical understanding
                      through campaign creation.
                    </p>
                  </div>
                </li>
              </ol>
              <div className="dm-attend">
                <strong>75%</strong>
                <p>
                  <b>Certification Requirement:</b> A minimum of 75% attendance
                  is required to be eligible for certification.
                </p>
              </div>
            </div>

            <div className="dm-cert">
              <span className="dm-cert-icon">
                <i className="fa-solid fa-award" aria-hidden="true" />
              </span>
              <small>SBros Tech Certification</small>
              <h3>Digital Marketing Course Completion Certificate</h3>
              <p>
                Students who successfully meet the course and assessment
                requirements will receive a Digital Marketing course completion
                certificate endorsed by SBros Tech Pvt Ltd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COURSE INFORMATION (divided columns) ============ */}
      <section className="dm-section">
        <div className="container">
          <SectionHead tag="Plan Your Learning" title="Course Information" />
          <div className="dm-info">
            {courseInfo.map((c) => (
              <div className="dm-info-col" key={c.title}>
                <span className="dm-info-icon">
                  <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ENROLL + LOCATION ============ */}
      <section className="dm-section dm-alt">
        <div className="container">
          <div className="dm-contact">
            <div className="dm-contact-main">
              <span className="dm-pill">Start Your Journey</span>
              <h2>Build Your Future with SBros Tech</h2>
              <p>
                Take the next step towards developing your digital marketing
                skills. Learn important online marketing techniques, gain
                practical experience and understand how digital marketing works.
              </p>
              <p>
                Contact the SBros Tech team to learn more about the course and
                enrollment details.
              </p>
              <a className="dm-btn dm-btn-light" href={FORM_LINK}>
                Enquire About Enrollment
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </a>
            </div>

            <div className="dm-contact-card">
              <span className="dm-contact-pin">
                <i className="fa-solid fa-location-dot" aria-hidden="true" />
              </span>
              <small>Training Location</small>
              <h3>SBros Tech Pvt Ltd</h3>
              <address>
                No. 15/25, Madavilagam,
                <br />
                Kandanvilai Post,
                <br />
                Kanniyakumari District,
                <br />
                Tamil Nadu – PIN 629810.
              </address>
              <a href={`mailto:${EMAIL}`}>
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                {EMAIL}
              </a>
              <a href={WEBSITE}>
                <i className="fa-solid fa-globe" aria-hidden="true" />
                www.sbrostech.com
              </a>
              <Link className="dm-contact-link" href={CONTACT_LINK}>
                Visit Contact Page
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default DigitalMarketing;