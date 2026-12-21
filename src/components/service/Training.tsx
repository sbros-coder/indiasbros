"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";


/* =========================================================
   TYPES
========================================================= */

type Category = "Full Stack" | "Programming" | "Marketing";

interface Course {
  id: number;
  category: Category;
  title: string;
  description: string;
  featuresTitle: string;
  features: string[];
  hours: string;
  link: string;
  icon: string;
}

interface TrainingForm {
  name: string;
  email: string;
  phone: string;
  course: string[];
  message: string;
}

interface FaqItem {
  question: string;
  answer: string;
  linkText?: string; // part of the answer that links to /contact-us
}

interface FaqCategory {
  title: string;
  items: FaqItem[];
}

/* =========================================================
   EMAILJS CONFIGURATION
========================================================= */

const EMAILJS_SERVICE_ID = "service_te4h95e";
const EMAILJS_TEMPLATE_ID = "template_za9t21s";
const EMAILJS_PUBLIC_KEY = "KyXcPc1wkkbjpjgIo";

// Same reCAPTCHA site key used in the Contact form.
const CAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
  "6Ld4tBQuAAAAAP87Y3QFA3Aijr9_1Z9aOQcHzr10";

/* =========================================================
   COURSE DATA  (links are unchanged)
========================================================= */

const courses: Course[] = [
  {
    id: 1,
    category: "Full Stack",
    title: "Full Stack Development in Python",
    description:
      "Learn to develop modern web applications using Python and popular web technologies. This course covers both backend and frontend development.",
    featuresTitle: "What You Will Learn:",
    features: [
      "Python Core to Advanced",
      "Django and Flask Frameworks",
      "React.js Integration",
      "Database Management",
      "Live Project Development",
    ],
    hours: "200 Hours",
    link: "/python-training",
    icon: "fa-brands fa-python",
  },
  {
    id: 2,
    category: "Full Stack",
    title: "Full Stack Development in Java",
    description:
      "Develop your skills in Java-based application development with training in backend frameworks, frontend technologies and databases.",
    featuresTitle: "What You Will Learn:",
    features: [
      "Core Java and Advanced Java",
      "Spring Boot and Microservices",
      "React.js Frontend",
      "MySQL and MongoDB",
      "Cloud Deployment with AWS",
    ],
    hours: "200 Hours",
    link: "/java-training",
    icon: "fa-brands fa-java",
  },
  {
    id: 3,
    category: "Full Stack",
    title: "Full Stack Development in Next.js",
    description:
      "Learn to build modern web applications using Next.js and current frontend development technologies.",
    featuresTitle: "What You Will Learn:",
    features: [
      "Next.js App Router",
      "TypeScript",
      "Tailwind CSS and UI Libraries",
      "Prisma ORM and Database",
      "Vercel Deployment",
    ],
    hours: "200 Hours",
    link: "/next.js-training",
    icon: "fa-brands fa-react",
  },
  {
    id: 4,
    category: "Programming",
    title: "Python Programming",
    description:
      "Start learning programming with Python, from basic concepts to practical application development.",
    featuresTitle: "What You Will Learn:",
    features: [
      "Python Basics to Advanced",
      "Data Structures and Algorithms",
      "File Handling and Database",
      "GUI Development with Tkinter",
      "Mini Projects and Assignments",
    ],
    hours: "100 Hours",
    link: "/python-programming-training",
    icon: "fa-light fa-code",
  },
  {
    id: 5,
    category: "Programming",
    title: "Java Programming",
    description:
      "Build a strong programming foundation with Java. Understand object-oriented programming and learn to develop applications.",
    featuresTitle: "What You Will Learn:",
    features: [
      "Java Fundamentals",
      "Object-Oriented Programming",
      "Collections Framework",
      "Exception Handling",
      "JDBC and Database Connectivity",
    ],
    hours: "100 Hours",
    link: "/java-programming-training",
    icon: "fa-light fa-laptop-code",
  },
  {
    id: 6,
    category: "Marketing",
    title: "Digital Marketing",
    description:
      "Learn how businesses use digital platforms to improve online visibility, reach audiences and generate leads.",
    featuresTitle: "What You Will Learn:",
    features: [
      "SEO and Content Marketing",
      "Google Ads and Analytics",
      "Social Media Marketing",
      "Email Marketing Automation",
      "Live Campaign Projects",
    ],
    hours: "100 Hours",
    link: "/digital-marketing-training",
    icon: "fa-light fa-chart-line",
  },
];

const filters: ("All" | Category)[] = [
  "All",
  "Full Stack",
  "Programming",
  "Marketing",
];

/* =========================================================
   PAGE CONTENT DATA
========================================================= */

const stats = [
  {
    icon: "fa-light fa-book-open",
    value: "6",
    label: "IT Training Courses",
  },
  {
    icon: "fa-light fa-clock",
    value: "100–200",
    label: "Hours of Training",
  },
  {
    icon: "fa-light fa-laptop-code",
    value: "Live",
    label: "Project Experience",
  },
  {
    icon: "fa-light fa-certificate",
    value: "Certificate",
    label: "On Course Completion",
  },
];

const whyChoose = [
  {
    icon: "fa-light fa-pen-ruler",
    title: "Practical Learning Approach",
    text: "Understand technical concepts through practical exercises, assignments and project-based learning.",
  },
  {
    icon: "fa-light fa-code",
    title: "Industry-Relevant Course Content",
    text: "Learn technologies and tools used in modern software development and digital marketing.",
  },
  {
    icon: "fa-light fa-user-tie",
    title: "Expert Mentorship",
    text: "Get guidance from experienced mentors throughout your learning journey.",
  },
  {
    icon: "fa-light fa-diagram-project",
    title: "Live Project Experience",
    text: "Apply your knowledge by working on practical projects and understanding real-world requirements.",
  },
  {
    icon: "fa-light fa-bullseye",
    title: "Career-Focused Training",
    text: "Build technical knowledge, problem-solving skills and confidence to prepare for future career opportunities.",
  },
];

const learningApproach = [
  {
    title: "Understand Your Learning Goals",
    text: "We discuss your interests, current knowledge and career goals to help you select a suitable course.",
  },
  {
    title: "Learn the Fundamentals",
    text: "Start with essential concepts and gradually progress to advanced topics.",
  },
  {
    title: "Practice Through Projects",
    text: "Work on practical assignments and projects to improve your technical understanding.",
  },
  {
    title: "Build Your Skills",
    text: "Strengthen your knowledge through project work, mentor guidance and continuous practice.",
  },
];

const steps = [
  {
    icon: "fa-light fa-list-check",
    title: "Step 1 – Choose Your Course",
    text: "Select the course that matches your interests and career goals.",
  },
  {
    icon: "fa-light fa-file-pen",
    title: "Step 2 – Submit Your Enquiry",
    text: "Fill out the course enquiry form with your basic details.",
  },
  {
    icon: "fa-light fa-headset",
    title: "Step 3 – Get Free Counselling",
    text: "Our team will guide you about course details, batch timings and fee information.",
  },
  {
    icon: "fa-light fa-rocket",
    title: "Step 4 – Start Learning",
    text: "Complete the enrolment process and begin your training journey.",
  },
];

const faqs: FaqCategory[] = [
  {
    title: "Course Selection and Admission",
    items: [
      {
        question:
          "How can I choose the right IT training course for my career?",
        answer:
          "The right course depends on your interests, current knowledge and career goals. Contact our team for free counselling and guidance on selecting a suitable course.",
        linkText: "Contact our team",
      },
      {
        question: "What IT training courses are available at SBros Tech?",
        answer:
          "SBros Tech offers Python Full Stack Development, Java Full Stack Development, Next.js Full Stack Development, Python Programming, Java Programming and Digital Marketing courses.",
      },
      {
        question: "Can beginners join the programming courses?",
        answer:
          "Yes. The Python and Java Programming courses cover fundamental concepts and help beginners build their programming knowledge step by step.",
      },
    ],
  },
  {
    title: "Training and Learning Experience",
    items: [
      {
        question:
          "How can I get more details about the training method and course schedule?",
        answer:
          "You can contact our team to understand the course structure, training approach, batch timings and available learning options.",
        linkText: "contact our team",
      },
      {
        question: "Do the courses include practical project training?",
        answer:
          "Yes. The training programs include practical assignments and project-based learning to help students apply the concepts they learn.",
      },
      {
        question: "Will I receive a certificate after completing the course?",
        answer:
          "Yes. Students receive a certificate upon successful completion of the course.",
      },
    ],
  },
  {
    title: "Course Duration and Career Preparation",
    items: [
      {
        question: "How can I find out the course fees and available batches?",
        answer:
          "Contact our admission team for updated fee details, batch availability and course schedules.",
        linkText: "Contact our admission team",
      },
      {
        question: "How long do the training courses take to complete?",
        answer:
          "The listed programming and digital marketing courses range from 100 to 200 hours, depending on the selected course.",
      },
      {
        question: "Does SBros Tech provide weekday and weekend batches?",
        answer:
          "Yes. Weekday and weekend batch options are listed. Contact the admission team to confirm the currently available schedules.",
      },
    ],
  },
];

/* Small label shown above each section heading */
const SectionLabel = ({
  text,
  light = false,
  left = false,
}: {
  text: string;
  light?: boolean;
  left?: boolean;
}) => (
  <span
    className={`sbros-tr-label${light ? " sbros-tr-label--light" : ""}${
      left ? " sbros-tr-label--left" : ""
    }`}
  >
    {text}
  </span>
);

/* Shows the answer, turning linkText into a link to /contact-us */
const renderAnswer = (item: FaqItem): React.ReactNode => {
  if (!item.linkText || !item.answer.includes(item.linkText)) {
    return item.answer;
  }

  const [before, ...rest] = item.answer.split(item.linkText);

  return (
    <>
      {before}
      <Link href="/contact-us">{item.linkText}</Link>
      {rest.join(item.linkText)}
    </>
  );
};

/* FAQ structured data for search engines */
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.flatMap((category) =>
    category.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    }))
  ),
};

/* =========================================================
   COMPONENT
========================================================= */

const Training = () => {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);

  const [activeFilter, setActiveFilter] =
    useState<"All" | Category>("All");

  const [openFaq, setOpenFaq] = useState<string | null>(null);

  const [form, setForm] = useState<TrainingForm>({
    name: "",
    email: "",
    phone: "",
    course: [],
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const visibleCourses =
    activeFilter === "All"
      ? courses
      : courses.filter((course) => course.category === activeFilter);

  /* =========================================================
     TOGGLE COURSE CHECKBOX
  ========================================================= */

  const toggleCourse = (title: string) => {
    setForm((previous) => ({
      ...previous,
      course: previous.course.includes(title)
        ? previous.course.filter((item) => item !== title)
        : [...previous.course, title],
    }));

    setSubmitted(false);
    setErrorMessage("");
  };

  /* =========================================================
     SELECT COURSE AND SCROLL TO FORM
  ========================================================= */

  const handleApply = (title: string) => {
    setForm((previous) => ({
      ...previous,
      course: previous.course.includes(title)
        ? previous.course
        : [...previous.course, title],
    }));

    setSubmitted(false);
    setErrorMessage("");

    document.getElementById("apply-now")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* =========================================================
     FORM INPUT HANDLER
  ========================================================= */

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
    setErrorMessage("");
  };

  /* =========================================================
     EMAILJS FORM SUBMISSION
  ========================================================= */

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSending) return;

    if (form.course.length === 0) {
      setSubmitted(false);
      setErrorMessage("Please select at least one course.");
      return;
    }

    if (!captchaToken) {
      setSubmitted(false);
      setErrorMessage("Please complete the reCAPTCHA verification.");
      return;
    }

    setIsSending(true);
    setSubmitted(false);
    setErrorMessage("");

    try {
      const selectedCourses = form.course.join(", ");

      // Common variable names are sent so the EmailJS template
      // works whichever names it uses.
      const templateParams = {
        // Name
        name: form.name.trim(),
        from_name: form.name.trim(),
        user_name: form.name.trim(),

        // Email
        email: form.email.trim(),
        from_email: form.email.trim(),
        user_email: form.email.trim(),
        reply_to: form.email.trim(),

        // Phone
        phone: form.phone.trim(),
        user_phone: form.phone.trim(),

        // Service / Course / Subject
        service: selectedCourses,
        course: selectedCourses,
        subject: selectedCourses,

        // Message
        message: form.message.trim() || "No additional message",

        // Google reCAPTCHA response for EmailJS verification
        "g-recaptcha-response": captchaToken,
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        { publicKey: EMAILJS_PUBLIC_KEY }
      );

      setSubmitted(true);

      setForm({
        name: "",
        email: "",
        phone: "",
        course: [],
        message: "",
      });
    } catch (error) {
      console.error("EmailJS submission error:", error);

      setErrorMessage(
        "Sorry, your enquiry could not be sent. Please try again."
      );
    } finally {
      setIsSending(false);
      captchaRef.current?.reset();
      setCaptchaToken(null);
    }
  };

  return (
    <>
      {/* =====================================================
          INTRO
      ===================================================== */}

      <section className="sbros-tr-intro">
        <div className="container">
          <div className="sbros-tr-intro__box">
            <SectionLabel text="About Our Training" />

            <h1 className="sbros-tr-intro__title">
              IT Training Institute in Nagercoil for Career-Focused
              Learning
            </h1>

            <p>
              Build your technical skills and prepare for career
              opportunities with industry-relevant training at SBros
              Tech. We offer practical IT training courses designed to
              help students and aspiring professionals develop
              programming, web development and digital marketing
              skills.
            </p>

            <p>
              Our training approach combines structured learning,
              practical assignments and live project experience to help
              learners understand real-world applications.
            </p>

            <p>
              Whether you are starting your programming journey or
              looking to improve your existing skills, our courses are
              designed to support your learning goals.
            </p>

            <div className="sbros-tr-intro__actions">
              <a
                href="#apply-now"
                className="sbros-tr-btn sbros-tr-btn--fill"
              >
                Enquire Today
              </a>

              <a
                href="#courses"
                className="sbros-tr-btn sbros-tr-btn--outline"
              >
                View Courses
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          STATS
      ===================================================== */}

      <section className="sbros-tr-stats">
        <div className="container">
          <div className="sbros-tr-stats__box">
            <div className="row g-0">
              {stats.map((item) => (
                <div key={item.label} className="col-lg-3 col-6">
                  <div className="sbros-tr-stats__item">
                    <i className={item.icon}></i>

                    <div>
                      <h3>{item.value}</h3>
                      <span>{item.label}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          COURSES
      ===================================================== */}

      <section className="sbros-tr-courses" id="courses">
        <div className="container">
          <div className="sbros-tr-heading">
            <SectionLabel text="Our Courses" />

            <h2 className="sbros-tr-heading__title">
              Industry-Relevant IT Training Courses
            </h2>

            <p>
              Explore our professional training programs designed to
              build practical knowledge and technical confidence.
            </p>
          </div>

          <div
            className="sbros-tr-filters"
            role="group"
            aria-label="Filter courses"
          >
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={`sbros-tr-filters__btn ${
                  activeFilter === filter ? "active" : ""
                }`}
                aria-pressed={activeFilter === filter}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="row">
            {visibleCourses.map((course) => (
              <div key={course.id} className="col-xl-4 col-md-6">
                <div className="sbros-tr-card">
                  <div className="sbros-tr-card__icon">
                    <i className={course.icon}></i>
                  </div>

                  <h3 className="sbros-tr-card__title">
                    {course.title}
                  </h3>

                  <p className="sbros-tr-card__desc">
                    {course.description}
                  </p>

                  <p className="sbros-tr-card__subtitle">
                    {course.featuresTitle}
                  </p>

                  <ul className="sbros-tr-card__list">
                    {course.features.map((feature) => (
                      <li key={feature}>
                        <i className="fa-solid fa-circle-check"></i>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="sbros-tr-card__meta">
                    <span className="sbros-tr-card__hours">
                      <i className="fa-light fa-clock"></i>
                      Course Duration: {course.hours}
                    </span>
                  </div>

                  <div className="sbros-tr-card__actions">
                    <button
                      type="button"
                      className="sbros-tr-btn sbros-tr-btn--fill"
                      onClick={() => handleApply(course.title)}
                    >
                      Apply Now
                    </button>

                    <Link
                      href={course.link}
                      className="sbros-tr-card__link"
                    >
                      View Course Details
                      <i className="fa-light fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          WHY CHOOSE
      ===================================================== */}

      <section className="sbros-tr-why">
        <div className="container">
          <div className="sbros-tr-heading">
            <SectionLabel text="Why Choose Us" />

            <h2 className="sbros-tr-heading__title">
              Why Choose SBros Tech for IT Training?
            </h2>
          </div>

          <div className="sbros-tr-why__grid">
            {whyChoose.map((item) => (
              <div key={item.title} className="sbros-tr-why__cell">
                <div className="sbros-tr-why__item">
                  <div className="sbros-tr-why__icon">
                    <i className={item.icon}></i>
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          LEARNING APPROACH
      ===================================================== */}

      <section className="sbros-tr-approach">
        <div className="container">
          <div className="sbros-tr-heading">
            <SectionLabel text="Our Approach" />

            <h2 className="sbros-tr-heading__title">
              Our Training and Learning Approach
            </h2>

            <p>
              We follow a structured learning process to help students
              understand concepts and apply their knowledge
              effectively.
            </p>
          </div>

          <div className="row">
            {learningApproach.map((item, index) => (
              <div key={item.title} className="col-lg-3 col-md-6">
                <div className="sbros-tr-approach__item">
                  <span className="sbros-tr-approach__no">
                    {index + 1}
                  </span>

                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          HOW TO ENROLL
      ===================================================== */}

      <section className="sbros-tr-steps">
        <div className="container">
          <div className="sbros-tr-heading sbros-tr-heading--light">
            <SectionLabel text="How to Enroll" light />

            <h2 className="sbros-tr-heading__title">
              How to Enroll in Our Training Courses
            </h2>

            <p>Joining a course at SBros Tech is simple.</p>
          </div>

          <div className="row">
            {steps.map((step) => (
              <div key={step.title} className="col-lg-3 col-md-6">
                <div className="sbros-tr-step">
                  <div className="sbros-tr-step__icon">
                    <i className={step.icon}></i>
                  </div>

                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================
          LOCATION
      ===================================================== */}

      <section className="sbros-tr-location">
        <div className="container">
          <div className="sbros-tr-location__box">
            <SectionLabel text="Our Locations" />

            <h2 className="sbros-tr-heading__title">
              IT Training Courses in Nagercoil and Kanyakumari
            </h2>

            <p>
              Looking for an IT training institute in Nagercoil or
              Kanyakumari? SBros Tech provides career-focused training
              programs for students and aspiring professionals
              interested in programming, full stack development and
              digital marketing.
            </p>

            <p>
              Our courses focus on practical learning, project
              experience and technical skill development to help
              learners prepare for opportunities in the IT industry.
            </p>

            <p>
              Contact our team to learn more about available courses,
              batch schedules and admission details.
            </p>
          </div>
        </div>
      </section>

      {/* =====================================================
          FAQ
      ===================================================== */}

      <section className="sbros-tr-faq">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqSchema),
          }}
        />

        <div className="container">
          <div className="sbros-tr-heading">
            <SectionLabel text="FAQ" />

            <h2 className="sbros-tr-heading__title">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="row">
            {faqs.map((category, categoryIndex) => (
              <div key={category.title} className="col-lg-4">
                <div className="sbros-tr-faq__group">
                  <h3 className="sbros-tr-faq__group-title">
                    {category.title}
                  </h3>

                  {category.items.map((item, itemIndex) => {
                    const faqId = `faq-${categoryIndex}-${itemIndex}`;
                    const isOpen = openFaq === faqId;

                    return (
                      <div
                        key={faqId}
                        className={`sbros-tr-faq__item ${
                          isOpen ? "is-open" : ""
                        }`}
                      >
                        <h4>
                          <button
                            type="button"
                            className="sbros-tr-faq__question"
                            aria-expanded={isOpen}
                            aria-controls={`${faqId}-answer`}
                            onClick={() =>
                              setOpenFaq(isOpen ? null : faqId)
                            }
                          >
                            <span>{item.question}</span>
                            <i
                              className={`fa-light ${
                                isOpen ? "fa-minus" : "fa-plus"
                              }`}
                              aria-hidden="true"
                            ></i>
                          </button>
                        </h4>

                        <div
                          id={`${faqId}-answer`}
                          className="sbros-tr-faq__answer"
                          hidden={!isOpen}
                        >
                          <p>{renderAnswer(item)}</p>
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

      {/* =====================================================
          APPLY FORM
      ===================================================== */}

      <section className="sbros-tr-apply" id="apply-now">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-5">
              <div className="sbros-tr-apply__content">
                <SectionLabel text="Apply Now" left />

                <h2 className="sbros-tr-heading__title">
                  Reserve Your Seat Today
                </h2>

                <p>
                  Fill in the form and our admission team will contact
                  you with course details, batch timings and fee
                  information.
                </p>

                <ul className="sbros-tr-apply__points">
                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Free counselling
                  </li>

                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Weekday &amp; weekend batch options
                  </li>

                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Practical assignments and live projects
                  </li>

                  <li>
                    <i className="fa-solid fa-circle-check"></i>
                    Certificate on successful completion
                  </li>
                </ul>
              </div>
            </div>

            {/* EMAILJS ENQUIRY FORM */}

            <div className="col-lg-7" id="form1">
              <form className="sbros-tr-form" onSubmit={handleSubmit}>
                <h3>Course Enquiry Form</h3>

                <div className="row">
                  <div className="col-md-6">
                    <div className="sbros-tr-form__group">
                      <label htmlFor="name">Full Name</label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={form.name}
                        onChange={handleChange}
                        autoComplete="name"
                        maxLength={100}
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="sbros-tr-form__group">
                      <label htmlFor="phone">Phone Number</label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={form.phone}
                        onChange={handleChange}
                        autoComplete="tel"
                        maxLength={20}
                        pattern="[0-9+\s\-]{10,20}"
                        title="Enter a valid phone number (10 or more digits)"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="sbros-tr-form__group">
                      <label htmlFor="email">Email Address</label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter your email"
                        value={form.email}
                        onChange={handleChange}
                        autoComplete="email"
                        maxLength={254}
                        required
                      />
                    </div>
                  </div>

                  {/* COURSE PICKER (CHIPS) */}
                  <div className="col-12">
                    <div className="sbros-tr-form__group">
                      <span className="sbros-tr-form__label" id="course-label">
                        Choose Your Courses
                      </span>

                      <div
                        className="sbros-chip-wrap"
                        role="group"
                        aria-labelledby="course-label"
                      >
                        {courses.map((course) => {
                          const checked = form.course.includes(
                            course.title
                          );

                          return (
                            <label
                              key={course.id}
                              htmlFor={`course-${course.id}`}
                              className={`sbros-chip ${
                                checked ? "is-on" : ""
                              }`}
                            >
                              <input
                                id={`course-${course.id}`}
                                type="checkbox"
                                name="course"
                                value={course.title}
                                checked={checked}
                                onChange={() =>
                                  toggleCourse(course.title)
                                }
                              />

                              <i
                                className="fa-solid fa-check"
                                aria-hidden="true"
                              ></i>

                              {course.title}
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  <div className="col-12">
                    <div className="sbros-tr-form__group">
                      <label htmlFor="message">Message (Optional)</label>

                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us about your background or questions"
                        value={form.message}
                        onChange={handleChange}
                        maxLength={2000}
                      />
                    </div>
                  </div>

                  {/* GOOGLE RECAPTCHA */}
                  <div className="col-12">
                    <div
                      className="sbros-tr-form__group"
                      style={{ marginBottom: "20px" }}
                    >
                      <ReCAPTCHA
                        ref={captchaRef}
                        sitekey={CAPTCHA_SITE_KEY}
                        onChange={(token: string | null) => {
                          setCaptchaToken(token);
                          setErrorMessage("");
                        }}
                        onExpired={() => setCaptchaToken(null)}
                        onErrored={() => {
                          setCaptchaToken(null);
                          setSubmitted(false);
                          setErrorMessage(
                            "CAPTCHA loading failed. Please refresh and try again."
                          );
                        }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="sbros-tr-btn sbros-tr-btn--fill sbros-tr-btn--block"
                  disabled={isSending}
                  aria-busy={isSending}
                >
                  {isSending ? "Sending Enquiry..." : "Submit Enquiry"}
                </button>

                {submitted && (
                  <p className="sbros-tr-form__success" role="status">
                    <i className="fa-solid fa-circle-check"></i>
                    Thank you! Your enquiry has been sent successfully.
                    Our team will contact you shortly.
                  </p>
                )}

                {errorMessage && (
                  <p className="sbros-tr-form__error" role="alert">
                    <i className="fa-solid fa-circle-exclamation"></i>{" "}
                    {errorMessage}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================
          CTA
      ===================================================== */}

      <section className="sbros-tr-cta">
        <div className="container">
          <div className="sbros-tr-cta__box">
            <div className="sbros-tr-cta__text">
              <SectionLabel text="Enquire Today" light left />

              <h2>Start Building Your Career with SBros Tech</h2>

              <p>
                Take the next step towards your career goals with
                practical IT training and industry-relevant skills.
              </p>

              <p>
                Explore our training courses and find the right program
                to begin or strengthen your technical journey.
              </p>
            </div>

            <Link
              href="/contact-us"
              className="sbros-tr-btn sbros-tr-btn--white"
            >
              Enquire Today and Reserve Your Seat!
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Training;