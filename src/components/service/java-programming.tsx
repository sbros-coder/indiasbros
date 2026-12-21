import React from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  CONFIG – links / image inga mattum maathina podhum                 */
/* ------------------------------------------------------------------ */
const HERO_IMAGE = "/assets/images/modern.webp"; // <-- unga image path (same as old)
const FORM_LINK = "/training-services#form1"; // enroll link (same as old)
const CONTACT_LINK = "/contact-us"; // contact link (same as old)
const EMAIL = "info@sbrostech.com";
const WEBSITE = "https://www.sbrostech.com";
const WHATSAPP_LINK = "https://wa.me/918667052911"; // NEW: doc la irukkura number
const PHONE_MOBILE = { label: "+91 8667 052911", href: "tel:+918667052911" };
const PHONE_OFFICE = { label: "+91 4651 239543", href: "tel:+914651239543" };

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */
const facts = [
  { icon: "fa-book", text: "100 Hours" },
  { icon: "fa-layer-group", text: "12 Course Modules" },
  { icon: "fa-leaf", text: "Spring Boot Included" },
  { icon: "fa-briefcase", text: "Industry Projects" },
  { icon: "fa-certificate", text: "Certified Course" },
];

const benefits = [
  {
    icon: "fa-code",
    title: "Versatile & Powerful",
    text: "Java is used in different areas of software development, from mobile applications to enterprise systems. Learning Java helps you understand how different applications are developed.",
  },
  {
    icon: "fa-globe",
    title: "Platform Independent",
    text: 'Java follows the principle of "Write Once, Run Anywhere". This allows Java applications to run across different platforms with compatible Java environments.',
  },
  {
    icon: "fa-briefcase",
    title: "High Career Demand",
    text: "Many companies use Java for software and application development. Learning Java programming can help you prepare for opportunities in the software development field.",
  },
  {
    icon: "fa-users",
    title: "Strong Community Support",
    text: "Java has a large developer community with many libraries, learning resources and programming solutions. These resources can help you improve your coding knowledge.",
  },
  {
    icon: "fa-shield-halved",
    title: "Robust & Secure",
    text: "Java includes features that support reliable and secure application development, making it a widely used language for enterprise applications.",
  },
  {
    icon: "fa-rocket",
    title: "Foundation for the Future",
    text: "Learning Java strengthens your understanding of object-oriented programming (OOPs). These programming concepts can also help you learn other programming languages.",
  },
];

const audiences = [
  "Students, higher secondary pass-outs and graduates from any discipline.",
  "Software professionals who want to strengthen their programming foundation.",
  "Non-IT professionals interested in starting a career in technology.",
  "Job seekers preparing for Java Developer positions.",
  "Anyone interested in developing enterprise-level applications.",
];

const prerequisites = [
  "Basic computer literacy.",
  "School-level mathematics knowledge, including logic and simple algebra, is helpful but not compulsory.",
  "Interest in learning Java and developing programming skills.",
  "A personal laptop is required for hands-on practice.",
];

const phases = [
  {
    label: "Phase 1",
    title: "Core Java",
    modules: [
      {
        no: "01",
        title: "Introduction to Java",
        text: "Start with Java programming basics, JDK installation, IDE configuration and writing your first Java program.",
      },
      {
        no: "02",
        title: "Java Fundamentals",
        text: "Understand variables, data types, operators, control structures and arrays. Learn the basic concepts needed to write Java programs.",
      },
      {
        no: "03",
        title: "OOP Concepts",
        text: "Learn object-oriented programming concepts, including classes, objects, inheritance, polymorphism and abstraction.",
      },
    ],
  },
  {
    label: "Phase 2",
    title: "Web, Data & Tools",
    modules: [
      {
        no: "04",
        title: "Core Web & API Basics",
        text: "Understand HTTP fundamentals, JSON and REST principles. Learn how applications communicate through web APIs.",
      },
      {
        no: "05",
        title: "Database & SQL",
        text: "Learn JDBC, MySQL basics and CRUD operations. Understand how Java applications connect with databases and manage information.",
      },
      {
        no: "06",
        title: "Build Tools",
        text: "Get familiar with Maven and Gradle. Learn the basics of dependency management and project building.",
      },
    ],
  },
  {
    label: "Phase 3",
    title: "Spring Boot & APIs",
    modules: [
      {
        no: "07",
        title: "Spring Boot Introduction",
        text: "Understand Spring Boot setup, annotations and configuration. Learn how to get started with the Spring Boot framework.",
      },
      {
        no: "08",
        title: "Spring Boot Core",
        text: "Learn dependency injection, beans and application context. Understand the core concepts used in Spring Boot applications.",
      },
      {
        no: "09",
        title: "REST API Development",
        text: "Learn how to create RESTful services using controllers and request mappings. Understand the basics of API development.",
      },
      {
        no: "10",
        title: "Data Handling",
        text: "Explore Spring Data JPA, repositories and transactions. Learn how applications manage database operations.",
      },
      {
        no: "11",
        title: "Advanced API Features",
        text: "Understand validation, exception handling and testing. Learn how to manage errors and improve API reliability.",
      },
      {
        no: "12",
        title: "Security & Authentication",
        text: "Learn the basics of Spring Security, JWT and authorization. Understand how authentication and access control work in applications.",
      },
    ],
  },
];

const outcomes = [
  {
    icon: "fa-code",
    title: "Solid Java Programming Skills",
    text: "Learn to write, debug and improve Java programs with a better understanding of programming fundamentals.",
  },
  {
    icon: "fa-diagram-project",
    title: "Project Experience",
    text: "Work on practical projects and gain experience that you can use to showcase your programming knowledge.",
  },
  {
    icon: "fa-cubes",
    title: "Strong OOPs Knowledge",
    text: "Understand object-oriented programming principles such as inheritance, polymorphism, abstraction and encapsulation.",
  },
  {
    icon: "fa-user-tie",
    title: "Job Readiness",
    text: "Develop programming knowledge that helps you prepare for software development roles and technical interviews.",
  },
  {
    icon: "fa-leaf",
    title: "Spring Boot Knowledge",
    text: "Understand the fundamentals of Spring Boot and learn how it is used in enterprise Java development.",
  },
  {
    icon: "fa-award",
    title: "Course Completion Certificate",
    text: "Receive an official Java Programming course completion certificate from SBros Tech after successfully completing the course and assessment.",
  },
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

const assessment = [
  {
    big: "2 hrs",
    title: "Written Assessment",
    text: "2 hours of written assessment to evaluate your theoretical understanding of Java programming.",
  },
  {
    big: "2 hrs",
    title: "Project Execution",
    text: "2 hours of practical project work to demonstrate your programming skills.",
  },
  {
    big: "75%",
    title: "Attendance Requirement",
    text: "A minimum of 75% attendance is required to be eligible for course certification.",
  },
];

const courseInfo = [
  {
    icon: "fa-book-open",
    title: "Course Materials",
    text: "Study materials, code samples and learning resources will be provided to support your Java programming training.",
  },
  {
    icon: "fa-language",
    title: "Language of Instruction",
    text: "The course is conducted in English. Tamil will also be used upon request.",
  },
  {
    icon: "fa-calendar-check",
    title: "Attendance Policy",
    text: "Students must maintain a minimum of 75% attendance to be eligible for certification.",
  },
];

const courseDetails = [
  { label: "Duration", value: "100 Hours" },
  { label: "Next Batch", value: "Flexible Start" },
  { label: "Batch Size", value: "Maximum 15 Students" },
  { label: "Training Mode", value: "Classroom" },
  { label: "Skill Level", value: "Beginner to Advanced" },
  { label: "Certificate", value: "Yes, Provided" },
];

const highlights = [
  "Core Java + Spring Boot",
  "12 Comprehensive Modules",
  "Hands-on Projects",
  "Industry Expert Trainers",
  "Job Interview Preparation",
  "Lifetime Material Access",
  "Placement Assistance",
  "Small Batch Size",
];

/* ------------------------------------------------------------------ */
/*  Small reusable pieces                                              */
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
    className={`${"sectionHead"} ${light ? "sectionHeadLight" : ""}`}
    style={{ textAlign: "center" }}
  >
    <span className={"pill"}>{tag}</span>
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
const JavaCourse = () => {
  return (
    <div className={"page"}>
      {/* ============ HERO ============ */}
      <section className={"hero"}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className={"pill"}>Java Programming</span>
              <h1 className={"heroTitle"}>
                Java Programming Course in Nagercoil
              </h1>
              <p className={"heroSub"}>
                Build Your Future in Software Development
              </p>
              <p className={"heroText"}>
                Learn Java programming from the basics and develop the skills
                needed to build applications. At SBros Tech, our Java
                Programming Course covers core Java, object-oriented
                programming, database connectivity and Spring Boot. Through
                practical exercises and industry-related projects, you can
                improve your programming knowledge and gain hands-on
                experience.
              </p>

              <div className={"facts"}>
                {facts.map((f) => (
                  <span className={"fact"} key={f.text}>
                    <i className={`fa-solid ${f.icon}`} aria-hidden="true" />
                    {f.text}
                  </span>
                ))}
              </div>

              <div className={"btnRow"}>
                <Link href={FORM_LINK} className={"btnPrimary"}>
                  Enroll Now - ₹12,000
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div className="col-lg-6">
              <div className={"heroWrap"}>
                <div className={"heroImage"}>
                  <Image
                    src={HERO_IMAGE}
                    alt="Students learning Java programming and Spring Boot at SBros Tech, Nagercoil"
                    width={640}
                    height={560}
                    priority
                  />
                </div>

                <div className={"floatCard floatTop"}>
                  <span className={"floatIcon"}>12</span>
                  <div>
                    <strong>12 Modules</strong>
                    <small>Core Java to Spring Boot</small>
                  </div>
                </div>

                <div className={"floatCard floatBottom"}>
                  <span className={"floatIcon"}>
                    <i className="fa-solid fa-certificate" aria-hidden="true" />
                  </span>
                  <div>
                    <strong>Certified Course</strong>
                    <small>100 hours of training</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY LEARN JAVA (bento) ============ */}
      <section className={"section whySection"}>
        <div className="container">
          <SectionHead
            tag="Why Java"
            title="Why Learn Java Programming?"
            sub="Java is widely used for developing applications, enterprise software and other technology solutions. Learning Java helps you understand programming concepts and build a strong foundation in software development."
          />

          <div className={"bento"}>
            {benefits.map((b, i) => (
              <article
                key={b.title}
                className={`bentoCard ${
                  i === 0 ? "bentoWide bentoDark" : ""
                } ${i === 5 ? "bentoWide bentoBlue" : ""}`}
              >
                <span className={"bentoNo"} aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className={"bentoIcon"}>
                  <i className={`fa-solid ${b.icon}`} aria-hidden="true" />
                </span>
                <div className={"bentoBody"}>
                  <h3>{b.title}</h3>
                  <p>{b.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHO + PREREQUISITES ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <SectionHead
            tag="Eligibility"
            title="Who Should Take This Course?"
            sub="Our Java Programming Course is suitable for beginners and learners who want to improve their programming knowledge and explore software development opportunities."
          />
          <div className={"eligGrid"}>
            <div className={"eligNavy"}>
              <h3>This course is suitable for</h3>
              <ul>
                {audiences.map((a) => (
                  <li key={a}>
                    <i className="fa-solid fa-check" aria-hidden="true" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={"eligLight"}>
              <h3>Java Programming Course Prerequisites</h3>
              <p className={"eligNote"}>
                You do not need advanced programming knowledge to start
                learning Java. A basic understanding of computers and an
                interest in programming will help you get started.
              </p>
              <ul>
                {prerequisites.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CURRICULUM ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead
            tag="Curriculum"
            title="Java Programming Course Curriculum"
            sub="Learn Java step by step through 12 structured modules. The curriculum covers Java fundamentals, object-oriented programming, databases, Spring Boot and REST API development."
          />
          <div className={"phases"}>
            {phases.map((phase) => (
              <div className={"phase"} key={phase.label}>
                <div className={"phaseHead"}>
                  <small>{phase.label}</small>
                  <h3>{phase.title}</h3>
                </div>
                <ol>
                  {phase.modules.map((m) => (
                    <li key={m.no}>
                      <span className={"modNo"}>{m.no}</span>
                      <div>
                        <h4>{m.title}</h4>
                        <p>{m.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ OUTCOMES ============ */}
      <section className={"section navySection"}>
        <div className="container">
          <SectionHead
            light
            tag="Outcomes"
            title="What You'll Achieve"
            sub="Our Java programming training combines theoretical learning with practical exercises and project work. By completing the course, you can develop the following skills:"
          />
          <div className={"outcomeGrid"}>
            {outcomes.map((o) => (
              <div className={"outcome"} key={o.title}>
                <span className={"outcomeIcon"}>
                  <i className={`fa-solid ${o.icon}`} aria-hidden="true" />
                </span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ SCHEDULE ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <SectionHead
            tag="Schedule"
            title="Flexible Schedule Options"
            sub="Choose a batch that suits your daily schedule. SBros Tech offers weekday and weekend training options for students."
          />
          <div className={"tickets"}>
            {batches.map((b) => (
              <div className={"ticket"} key={b.title}>
                <div className={"ticketTop"}>
                  <span className={"ticketIcon"}>
                    <i className={`fa-solid ${b.icon}`} aria-hidden="true" />
                  </span>
                  <h3>{b.title}</h3>
                </div>
                <ul className={"ticketBody"}>
                  <li>{b.days}</li>
                  <li>{b.perDay}</li>
                  <li>10 hours per week</li>
                </ul>
                <div className={"ticketFoot"}>Total Duration: 10 Weeks</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ASSESSMENT + CERTIFICATION ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead
            tag="Evaluation"
            title="Assessment & Certification"
            sub="Your learning progress is evaluated through written and practical assessments. These assessments help measure your understanding of Java programming concepts and your ability to apply them."
          />
          <div className={"assessGrid"}>
            <div className={"stats"}>
              {assessment.map((a) => (
                <div className={"stat"} key={a.title}>
                  <strong>{a.big}</strong>
                  <div>
                    <h4>{a.title}</h4>
                    <p>{a.text}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className={"certCard"}>
              <span className={"certIcon"}>
                <i className="fa-solid fa-trophy" aria-hidden="true" />
              </span>
              <h3>Java Programming Certification</h3>
              <p>
                Students who successfully complete the course and assessment
                will receive a Java Programming certificate endorsed by SBros
                Tech Pvt. Ltd.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COURSE INFORMATION + LOCATION ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <SectionHead tag="Details" title="Course Information" />
          <div className="row g-4">
            {courseInfo.map((c) => (
              <div className="col-lg-4 col-md-6" key={c.title}>
                <div className={"infoCard"}>
                  <span className={"infoIcon"}>
                    <i className={`fa-solid ${c.icon}`} aria-hidden="true" />
                  </span>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className={"location"}>
            <div className={"locationText"}>
              <h3>Training Location</h3>
              <address>
                <strong>SBros Tech Pvt. Ltd.</strong>
                <br />
                No. 15/25, Madavilagam,
                <br />
                Kandanvilai Post,
                <br />
                Kanniyakumari District,
                <br />
                Tamil Nadu – PIN 629810.
              </address>
            </div>
            <div className={"locationLinks"}>
              <a href={`mailto:${EMAIL}`}>
                <i className="fa-solid fa-envelope" aria-hidden="true" />
                {EMAIL}
              </a>
              <a href={WEBSITE} target="_blank" rel="noopener noreferrer">
                <i className="fa-solid fa-globe" aria-hidden="true" />
                www.sbrostech.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ INVESTMENT ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead tag="Fees" title="Java Programming Course Investment" />
          <div className={"priceGrid"}>
            <div className={"priceCard"}>
              <small>Course Fee</small>
              <strong>₹12,000</strong>
              <span>100 Hours of Training</span>
              <Link href={FORM_LINK} className={"btnLight"}>
                Enroll Now
                <i className="fa-solid fa-arrow-right" aria-hidden="true" />
              </Link>
            </div>

            <div className={"details"}>
              <h3>Course Details</h3>
              <dl>
                {courseDetails.map((d) => (
                  <div className={"detailRow"} key={d.label}>
                    <dt>{d.label}</dt>
                    <dd>{d.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* ============ NEED GUIDANCE ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <div className={"help"}>
            <div className={"helpText"}>
              <h2>Need Guidance?</h2>
              <p>
                Have questions about the Java Programming Course, fees or
                upcoming batches? Contact our team for course information and
                enrollment assistance.
              </p>
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={"btnWhatsapp"}
              >
                <i className="fa-brands fa-whatsapp" aria-hidden="true" />
                WhatsApp Now
              </a>
            </div>

            <div className={"helpCards"}>
              <div className={"helpCard"}>
                <span className={"helpIcon"}>
                  <i className="fa-solid fa-user" aria-hidden="true" />
                </span>
                <div>
                  <small>Contact Persons</small>
                  <strong>Gevica / Vincy</strong>
                </div>
              </div>
              <a className={"helpCard"} href={PHONE_MOBILE.href}>
                <span className={"helpIcon"}>
                  <i className="fa-solid fa-mobile-screen" aria-hidden="true" />
                </span>
                <div>
                  <small>Phone</small>
                  <strong>{PHONE_MOBILE.label}</strong>
                </div>
              </a>
              <a className={"helpCard"} href={PHONE_OFFICE.href}>
                <span className={"helpIcon"}>
                  <i className="fa-solid fa-building" aria-hidden="true" />
                </span>
                <div>
                  <small>Office</small>
                  <strong>{PHONE_OFFICE.label}</strong>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ HIGHLIGHTS ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead tag="Highlights" title="Java Programming Course Highlights" />
          <div className={"chipGrid"}>
            {highlights.map((h) => (
              <div className={"chip"} key={h}>
                <i className="fa-solid fa-circle-check" aria-hidden="true" />
                <span>{h}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className={"section ctaSection"}>
        <div className="container">
          <div className={"cta"}>
            <div className={"ctaText"}>
              <h2>Start Learning Java Today</h2>
              <p>
                Build your programming foundation with Java and Spring Boot
                training at SBros Tech. Learn through practical sessions, work on
                projects and develop skills for your software development
                journey.
              </p>
            </div>
            <div className={"ctaSide"}>
              <small>Course Fee</small>
              <strong>₹12,000</strong>
              <div className={"ctaBtns"}>
                <Link href={FORM_LINK} className={"btnLight"}>
                  Enroll Now
                  <i className="fa-solid fa-arrow-right" aria-hidden="true" />
                </Link>
                <Link href={CONTACT_LINK} className={"btnGhost"}>
                  Contact Us
                  <i className="fa-solid fa-phone" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default JavaCourse;