"use client";

import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
// import "./Career.scss";

/* =========================================================
   EMAILJS CONFIGURATION
========================================================= */

const EMAILJS_SERVICE_ID = "service_te4h95e";
const EMAILJS_TEMPLATE_ID = "template_za9t21s";
const EMAILJS_PUBLIC_KEY = "KyXcPc1wkkbjpjgIo";

// Env variable illaadha pothum crash aagaama irukka fallback key.
const CAPTCHA_SITE_KEY =
  process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY ||
  "6Ld4tBQuAAAAAP87Y3QFA3Aijr9_1Z9aOQcHzr10";

/* =========================================================
   TYPES
========================================================= */

interface CareerForm {
  name: string;
  email: string;
  phone: string;
  appointmentDate: string;
  message: string;
}

/* =========================================================
   CONTENT
========================================================= */

const brandTags = ["INNOVATION", "TEAMWORK", "GROWTH"];

const values = [
  {
    icon: "book",
    number: "01",
    title: "Continuous Learning",
    description:
      "Learn new skills, improve your knowledge and explore opportunities to develop your career.",
  },
  {
    icon: "users",
    number: "02",
    title: "Team Collaboration",
    description:
      "Work with team members, share ideas and achieve better results through teamwork.",
  },
  {
    icon: "trend",
    number: "03",
    title: "Career Development",
    description:
      "Take on new challenges, gain experience and move forward in your professional journey.",
  },
];

const jobPositions = [
  {
    number: "01",
    icon: "megaphone",
    title: "Marketing Manager",
    type: "Full Time",
    department: "Digital Marketing",
    description:
      "Plan and manage marketing strategies, lead marketing campaigns and improve brand visibility. Use your leadership and marketing skills to develop effective strategies and support business growth.",
    skills: ["Marketing Strategy", "Leadership", "Campaign Management"],
  },
  {
    number: "02",
    icon: "briefcase",
    title: "Business Development Executive",
    type: "Full Time",
    department: "Business Development",
    description:
      "Identify new business opportunities, connect with potential clients and build strong business relationships. Help the company grow by understanding customer requirements and promoting our services.",
    skills: ["Communication", "Sales", "Client Relationship"],
  },
  {
    number: "03",
    icon: "store",
    title: "Shop Keeper",
    type: "Full Time",
    department: "Retail Operations",
    description:
      "Manage daily shop activities, assist customers and maintain product displays. Handle sales, manage stock and ensure a smooth shopping experience for customers.",
    skills: ["Customer Service", "Stock Management", "Sales"],
  },
  {
    number: "04",
    icon: "network",
    title: "Networking Engineer",
    type: "Full Time",
    department: "Networking & IT Support",
    description:
      "Install, configure and maintain computer networks and networking equipment. Troubleshoot network issues, monitor connectivity and help ensure reliable network performance.",
    skills: ["Networking", "Troubleshooting", "Network Configuration"],
  },
];

const steps = [
  {
    number: "01",
    title: "Tell Us About Yourself",
    description:
      "Share your basic contact details and information about your skills and experience.",
  },
  {
    number: "02",
    title: "Choose Your Opportunity",
    description:
      "Select the job position that best matches your interests and qualifications.",
  },
  {
    number: "03",
    title: "Start the Conversation",
    description:
      "Submit your enquiry and connect with our team about the next steps in your career.",
  },
];

/* =========================================================
   ICONS
========================================================= */

function CareerIcon({ type }: { type: string }) {
  const common = {
    width: 28,
    height: 28,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "book":
      return (
        <svg {...common}>
          <path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2V5Z" />
          <path d="M4 19a2 2 0 0 1 2-2h13M9 8h6" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.2" />
          <path d="M3 20a6 6 0 0 1 12 0M16 4.8a3.2 3.2 0 0 1 0 6.4M18 14.5a6 6 0 0 1 3 5.5" />
        </svg>
      );
    case "trend":
      return (
        <svg {...common}>
          <path d="M3 17 9 11l4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );
    case "megaphone":
      return (
        <svg {...common}>
          <path d="M3 10v4a1 1 0 0 0 1 1h3l8 4V5L7 9H4a1 1 0 0 0-1 1Z" />
          <path d="M19 9a4 4 0 0 1 0 6M7 15l1 5h3l-1-4.5" />
        </svg>
      );
    case "briefcase":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="18" height="13" rx="2" />
          <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18" />
        </svg>
      );
    case "store":
      return (
        <svg {...common}>
          <path d="M4 9 5.5 4h13L20 9M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0A2.7 2.7 0 0 0 20 9M5 12v8h14v-8M10 20v-5h4v5" />
        </svg>
      );
    case "network":
      return (
        <svg {...common}>
          <circle cx="12" cy="5" r="2" />
          <circle cx="5" cy="19" r="2" />
          <circle cx="19" cy="19" r="2" />
          <path d="M12 7v5M12 12 6 17.5M12 12l6 5.5" />
        </svg>
      );
    case "spark":
      return (
        <svg {...common}>
          <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
        </svg>
      );
  }
}

/* =========================================================
   PAGE
========================================================= */

const Career = () => {
  const captchaRef = useRef<ReCAPTCHA>(null);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState("");

  const [form, setForm] = useState<CareerForm>({
    name: "",
    email: "",
    phone: "",
    appointmentDate: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleApply = (jobTitle: string) => {
    setSelectedJob(jobTitle);
    setSubmitted(false);
    setErrorMessage("");

    document.getElementById("career-appointment")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  /* ---------- Form input handler ---------- */

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setSubmitted(false);
    setErrorMessage("");
  };

  /* ---------- EmailJS submission ---------- */

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSending) return;

    if (!captchaToken) {
      setSubmitted(false);
      setErrorMessage("Please complete the reCAPTCHA verification.");
      return;
    }

    setIsSending(true);
    setSubmitted(false);
    setErrorMessage("");

    try {
      // Appointment date-a message-oda serthu anuppurom,
      // so existing template-laye theriyum
      const fullMessage = [
        form.appointmentDate
          ? `Preferred Appointment Date: ${form.appointmentDate}`
          : "",
        form.message.trim() || "No additional message",
      ]
        .filter(Boolean)
        .join("\n");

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

        // Position (service / subject-kum use aagum)
        service: `Career - ${selectedJob}`,
        course: `Career - ${selectedJob}`,
        position: selectedJob,
        subject: `Career Enquiry - ${selectedJob}`,

        // Date
        appointment_date: form.appointmentDate || "Not specified",

        // Message
        message: fullMessage,

        // Google reCAPTCHA verification token for EmailJS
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
        appointmentDate: "",
        message: "",
      });
      setSelectedJob("");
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
    <div className="sbros-career">
      {/* 1. HERO / INTRODUCTION */}
      <section className="sbros-career__hero">
        <div className="sbros-career__container sbros-career__hero-grid">
          <div className="sbros-career__hero-content">
            <span className="sbros-career__eyebrow">
              <span />
              BUILD YOUR FUTURE WITH US
            </span>

            <h1>
              Join Our Team at
              <span> SBros Tech Pvt Ltd!</span>
            </h1>

            <p className="sbros-career__lead">
              Turn your passion into a career with SBros Tech. Learn new
              skills, work on meaningful projects and grow with a team that
              values innovation and teamwork.
            </p>

            <p>
              At SBros Tech Pvt Ltd, we focus on Digital Marketing, Software
              Development, Graphic Design, Web Design and Development, CCTV
              Installation and Security Systems.
            </p>

            <p>
              We are looking for talented and motivated people who are ready
              to learn, take on new challenges and contribute to our
              projects. If you are looking for a new career opportunity, we
              would love to hear from you.
            </p>

            <a href="#career-openings" className="sbros-career__button">
              Explore Open Positions
              <span aria-hidden="true">→</span>
            </a>
          </div>

          <div className="sbros-career__hero-visual">
            <span className="sbros-career__orbit sbros-career__orbit--one" aria-hidden="true" />
            <span className="sbros-career__orbit sbros-career__orbit--two" aria-hidden="true" />

            <span className="sbros-career__float sbros-career__float--one" aria-hidden="true">
              <CareerIcon type="users" />
            </span>
            <span className="sbros-career__float sbros-career__float--two" aria-hidden="true">
              <CareerIcon type="trend" />
            </span>
            <span className="sbros-career__float sbros-career__float--three" aria-hidden="true">
              <CareerIcon type="book" />
            </span>

            <div className="sbros-career__card">
              <span className="sbros-career__card-icon">
                <CareerIcon type="spark" />
              </span>

              <span className="sbros-career__card-label">
                YOUR NEXT CHAPTER STARTS HERE
              </span>

              <h2>
                Grow Your Talent.
                <span> Shape Your Future.</span>
              </h2>

              <p>
                Bring your ideas, improve your skills and build your career
                with SBros Tech. We believe in creating opportunities where
                people can learn, work together and develop their
                professional skills.
              </p>

              <ul className="sbros-career__card-tags">
                {brandTags.map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. VALUES */}
      <section className="sbros-career__values">
        <div className="sbros-career__container">
          <div className="sbros-career__values-grid">
            {values.map((item) => (
              <article className="sbros-career__value" key={item.title}>
                <span className="sbros-career__value-icon">
                  <CareerIcon type={item.icon} />
                </span>
                <div>
                  <small>{item.number}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OPEN POSITIONS */}
      <section className="sbros-career__openings" id="career-openings">
        <div className="sbros-career__container">
          <div className="sbros-career__heading">
            <span className="sbros-career__eyebrow">
              <span />
              CAREER OPPORTUNITIES
              <span />
            </span>
            <h2>
              Find Your
              <span> Place With Us</span>
            </h2>
            <p>
              Explore our current job openings at SBros Tech. Find a position
              that matches your skills, experience and interests, and take
              the next step in your career.
            </p>
          </div>

          <div className="sbros-career__jobs">
            {jobPositions.map((job) => (
              <article className="sbros-career__job" key={job.number}>
                <span className="sbros-career__job-ghost" aria-hidden="true">
                  {job.number}
                </span>

                <div className="sbros-career__job-top">
                  <span className="sbros-career__job-icon">
                    <CareerIcon type={job.icon} />
                  </span>
                  <span className="sbros-career__job-type">
                    Job Type: {job.type}
                  </span>
                </div>

                <span className="sbros-career__job-dept">
                  Department: {job.department}
                </span>
                <h3>{job.title}</h3>
                <p className="sbros-career__job-desc">{job.description}</p>

                <div className="sbros-career__job-skills">
                  <small>Skills</small>
                  <ul>
                    {job.skills.map((skill) => (
                      <li key={skill}>{skill}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="sbros-career__apply"
                  onClick={() => handleApply(job.title)}
                >
                  Apply for This Role
                  <span aria-hidden="true">↗</span>
                </button>
              </article>
            ))}
          </div>

          <div className="sbros-career__note">
            <div>
              <h3>Don&apos;t See the Right Role?</h3>
              <p>
                We are always interested in hearing from talented people.
                Tell us about your skills, experience and career interests.
                Our team would be happy to hear from you.
              </p>
            </div>

            <a href="#career-appointment" className="sbros-career__button sbros-career__button--light">
              Contact Our Team
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* 4. APPLICATION FORM */}
      <section className="sbros-career__apply-section" id="career-appointment">
        <div className="sbros-career__container sbros-career__form-layout">
          <div className="sbros-career__form-info">
            <span className="sbros-career__eyebrow">
              <span />
              TAKE THE NEXT STEP
            </span>

            <h2>
              Let&apos;s Talk About
              <span> Your Future.</span>
            </h2>

            <p>
              Interested in starting your career with SBros Tech? Share your
              details and let us know which position you are interested in.
              Our team can review your application and get in touch with you.
            </p>

            <ol className="sbros-career__steps">
              {steps.map((step) => (
                <li key={step.number}>
                  <span className="sbros-career__step-number">
                    {step.number}
                  </span>
                  <div>
                    <h3>{step.title}</h3>
                    <p>{step.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <div className="sbros-career__form-card">
            <div className="sbros-career__form-heading">
              <span>CAREER ENQUIRY</span>
              <h3>Make an Appointment</h3>
              <p>Fill in the details below to express your interest.</p>
            </div>

            <form className="sbros-career__form" onSubmit={handleSubmit}>
              <div className="sbros-career__field">
                <label htmlFor="career-name">Full Name *</label>
                <input
                  type="text"
                  id="career-name"
                  name="name"
                  placeholder="Enter your full name"
                  autoComplete="name"
                  value={form.name}
                  onChange={handleChange}
                  maxLength={100}
                  required
                />
              </div>

              <div className="sbros-career__row">
                <div className="sbros-career__field">
                  <label htmlFor="career-email">Email Address *</label>
                  <input
                    type="email"
                    id="career-email"
                    name="email"
                    placeholder="Enter your email address"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    maxLength={254}
                    required
                  />
                </div>

                <div className="sbros-career__field">
                  <label htmlFor="career-phone">Phone Number *</label>
                  <input
                    type="tel"
                    id="career-phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    autoComplete="tel"
                    value={form.phone}
                    onChange={handleChange}
                    maxLength={20}
                    required
                  />
                </div>
              </div>

              <div className="sbros-career__row">
                <div className="sbros-career__field">
                  <label htmlFor="career-position">
                    Position Applying For *
                  </label>
                  <select
                    id="career-position"
                    name="position"
                    value={selectedJob}
                    onChange={(event) => {
                      setSelectedJob(event.target.value);
                      setSubmitted(false);
                      setErrorMessage("");
                    }}
                    required
                  >
                    <option value="">Select a position</option>
                    {jobPositions.map((job) => (
                      <option key={job.number} value={job.title}>
                        {job.title}
                      </option>
                    ))}
                    <option value="Other / General Application">
                      Other / General Application
                    </option>
                  </select>
                </div>

                <div className="sbros-career__field">
                  <label htmlFor="career-date">
                    Preferred Appointment Date
                  </label>
                  <input
                    type="date"
                    id="career-date"
                    name="appointmentDate"
                    value={form.appointmentDate}
                    onChange={handleChange}
                  />
                </div>
              </div>

              <div className="sbros-career__field">
                <label htmlFor="career-message">Additional Information</label>
                <textarea
                  id="career-message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your skills, experience, or availability..."
                  value={form.message}
                  onChange={handleChange}
                  maxLength={2000}
                />
              </div>

              {/* GOOGLE RECAPTCHA */}
              <div className="sbros-career__recaptcha">
                <ReCAPTCHA
                  ref={captchaRef}
                  sitekey={CAPTCHA_SITE_KEY}
                  onChange={(token) => {
                    setCaptchaToken(token);
                    setErrorMessage("");
                  }}
                  onExpired={() => {
                    setCaptchaToken(null);
                  }}
                  onErrored={() => {
                    setCaptchaToken(null);
                    setSubmitted(false);
                    setErrorMessage(
                      "CAPTCHA loading failed. Please refresh and try again."
                    );
                  }}
                />
              </div>

              <button
                type="submit"
                className="sbros-career__submit"
                disabled={isSending}
                aria-busy={isSending}
              >
                {isSending ? "Sending Application..." : "Submit Your Application"}
                <span aria-hidden="true">→</span>
              </button>

              {submitted && (
                <p
                  role="status"
                  className="sbros-career__message sbros-career__message--success"
                >
                  Thank you! Your enquiry has been sent successfully. Our
                  team will contact you shortly.
                </p>
              )}

              {errorMessage && (
                <p
                  role="alert"
                  className="sbros-career__message sbros-career__message--error"
                >
                  {errorMessage}
                </p>
              )}

              <p className="sbros-career__disclaimer">
                Please ensure your contact details are correct before
                submitting.
              </p>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Career;