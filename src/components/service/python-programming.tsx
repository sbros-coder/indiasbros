import React from "react";
import Image from "next/image";
import Link from "next/link";

/* ------------------------------------------------------------------ */
/*  CONFIG – links / image inga mattum maathina podhum                 */
/* ------------------------------------------------------------------ */
const HERO_IMAGE = "/assets/images/girl.webp"; // <-- unga image path
const FORM_LINK = "/training-services#form1"; // enroll button link (same as old)
const ENROLL_LINK = "/contact-us"; // "Start a Project" link (same as old)

/* ------------------------------------------------------------------ */
/*  CONTENT                                                            */
/* ------------------------------------------------------------------ */
const highlights = [
  "100 Hours",
  "AI/ML Ready",
  "9 Modules",
  "Beginner Friendly",
  "Certified Course",
];

const whyLearn = [
  {
    title: "Easy to Learn",
    text: "Python has a simple and readable structure, making it a good choice for people who are new to programming.",
  },
  {
    title: "Versatile",
    text: "Python is used in different areas, including web development, Artificial Intelligence, data science and automation.",
  },
  {
    title: "High Demand",
    text: "Python skills are useful across many industries, making it a valuable programming language to learn.",
  },
  {
    title: "Fast Development",
    text: "Python provides useful libraries and frameworks that help developers write code with less effort.",
  },
  {
    title: "Future-Ready Skills",
    text: "Python is widely used in growing technology fields such as Machine Learning and robotics.",
  },
  {
    title: "Strong Community Support",
    text: "Python has a large global community, with plenty of learning resources and support available for developers.",
  },
];

const whoShouldTake = [
  "Anyone interested in Artificial Intelligence and Machine Learning.",
  "Higher secondary students, college students and graduates from any discipline.",
  "Software professionals who want to develop their Python programming skills.",
  "Non-IT professionals interested in moving into the technology field.",
];

const prerequisites = [
  "Basic computer knowledge and the ability to use a computer.",
  "School-level mathematics knowledge, such as logic and simple algebra, is helpful but not compulsory.",
  "An interest in learning programming and Artificial Intelligence.",
  "A personal laptop is required for practical coding sessions.",
];

const curriculum = [
  {
    title: "Introduction to Python",
    text: "Understand what Python is and how to get started. Learn Python installation, IDE configuration, basic syntax and how to write your first program.",
  },
  {
    title: "Python Basics",
    text: "Learn about variables, data types, operators, control flow and loops. These concepts help you understand how Python programs work.",
  },
  {
    title: "Data Structures",
    text: "Work with Python data structures such as lists, tuples, sets and dictionaries. You will also learn string manipulation.",
  },
  {
    title: "Functions & Modules",
    text: "Understand how to create and use functions, work with parameters, and organise code using modules, packages and libraries.",
  },
  {
    title: "Object-Oriented Programming",
    text: "Learn important OOP concepts, including classes, objects, inheritance, polymorphism and encapsulation.",
  },
  {
    title: "Error & File Handling",
    text: "Understand exception handling and file operations. Learn how to work with CSV and JSON data.",
  },
  {
    title: "Advanced Python Concepts",
    text: "Explore advanced Python topics such as decorators, generators, regular expressions and threading.",
  },
  {
    title: "Working with Databases",
    text: "Learn SQL basics, SQLite and MySQL connectivity. Understand how to perform database operations using CRUD concepts.",
  },
  {
    title: "Introduction to Django",
    text: "Get introduced to the Django web framework. Learn the basics of the MVT pattern and how to create a simple web application.",
  },
];

const journey = [
  { title: "Python Basics", text: "Start with the fundamentals of Python programming." },
  { title: "Data Handling", text: "Learn to work with different types of data." },
  { title: "OOP Concepts", text: "Understand classes, objects and object-oriented programming." },
  { title: "Database", text: "Learn database basics and how Python connects with databases." },
  { title: "Web Development", text: "Explore web application development using Django." },
  {
    title: "AI/ML Ready",
    text: "Build a foundation for learning advanced topics such as Artificial Intelligence and Machine Learning.",
  },
];

const achieve = [
  "Understand Python programming concepts and coding practices.",
  "Gain practical experience through coding exercises and projects.",
  "Learn to build applications related to web development, data analysis and automation.",
  "Improve logical thinking and problem-solving skills.",
  "Receive a Certificate of Completion from SBros Tech Pvt Ltd.",
  "Build a foundation for advanced topics such as AI, Machine Learning and Data Science.",
];

const batches = [
  {
    title: "Weekday Batch",
    rows: ["Monday to Friday", "2 hours per day", "10 hours per week", "Total duration: 10 weeks"],
  },
  {
    title: "Weekend Batch",
    rows: ["Saturday and Sunday", "5 hours per day", "10 hours per week", "Total duration: 10 weeks"],
  },
];

const assessment = [
  "2-hour written assessment covering Python concepts.",
  "2-hour project execution to demonstrate your coding skills.",
  "Total assessment duration: 4 hours.",
  "A minimum of 75% attendance is required to qualify for certification.",
];

const courseInfo = [
  {
    title: "Course Materials",
    text: "Study materials, code examples and practice exercises will be provided during the training.",
  },
  {
    title: "Language of Instruction",
    text: "Classes are conducted in English. Tamil can also be used upon request.",
  },
  {
    title: "Attendance Policy",
    text: "Students must maintain a minimum of 75% attendance to qualify for certification.",
  },
];

/* ------------------------------------------------------------------ */
/*  Small reusable pieces                                              */
/* ------------------------------------------------------------------ */
const SectionHead = ({
  tag,
  title,
  sub,
}: {
  tag: string;
  title: string;
  sub?: string;
}) => (
  <div className={"sectionHead"} style={{ textAlign: "center" }}>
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

const CheckList = ({ items }: { items: string[] }) => (
  <ul className={"checkList"}>
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

/* ------------------------------------------------------------------ */
/*  Main component                                                     */
/* ------------------------------------------------------------------ */
const PythonCourse = () => {
  return (
    <div className={"page"}>
      {/* ============ HERO ============ */}
      <section className={"hero"}>
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <span className={"pill"}>Python Programming</span>
              <h1 className={"heroTitle"}>
                Python Programming Course in Nagercoil
              </h1>
              <p className={"heroSub"}>
                Start Your Journey into AI, Data Science, Web Development &amp;
                Automation
              </p>
              <p className={"heroText"}>
                Learn Python programming from the basics and develop practical
                coding skills with SBros Tech. This course is designed for
                beginners who want to understand Python, work with data, create
                web applications and explore areas such as Artificial
                Intelligence and Machine Learning.
              </p>
              <p className={"heroText"}>
                With 100 hours of training and 9 structured modules, you will
                learn important Python concepts through coding exercises and
                practical projects.
              </p>

              <div className={"badges"}>
                {highlights.map((h) => (
                  <span key={h}>{h}</span>
                ))}
              </div>

              <div className={"btnRow"}>
                <Link href={FORM_LINK} className={"btnPrimary"}>
                  Enroll Now - ₹12,000
                </Link>
              </div>
            </div>

            {/* ---- IMAGE + FLOATING CARDS ---- */}
            <div className="col-lg-6">
              <div className={"heroWrap"}>
                <div className={"floatCard floatTop"}>
                  <span className={"floatIcon"}>9</span>
                  <div>
                    <strong>9 Modules</strong>
                    <small>Step-by-step learning</small>
                  </div>
                </div>

                <div className={"heroImage"}>
                  <Image
                    src={HERO_IMAGE}
                    alt="Student learning Python programming at SBros Tech, Nagercoil"
                    width={640}
                    height={544}
                    priority
                  />
                </div>

               

                <div className={"floatCard floatBottom"}>
                  <span className={"floatIcon"}>100</span>
                  <div>
                    <strong>100 Hours</strong>
                    <small>Certified training</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ WHY LEARN ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead
            tag="Why Python"
            title="Why Learn Python?"
            sub="Python is a popular programming language used in web development, data science, Artificial Intelligence and automation. Its simple syntax makes it easier for beginners to start learning programming."
          />
          <div className="row g-4">
            {whyLearn.map((item, i) => (
              <div className="col-lg-4 col-md-6" key={item.title}>
                <div className={"card"}>
                  <span className={"cardIcon"}>{i + 1}</span>
                  <h4>{item.title}</h4>
                  <p>{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ WHO + PREREQUISITES ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <SectionHead
            tag="Eligibility"
            title="Is This Python Programming Course Right for You?"
            sub="This course is suitable for beginners, students and professionals who want to learn Python programming and improve their technical skills."
          />
          <div className="row g-4">
            <div className="col-lg-6">
              <div className={"panel"}>
                <h3>Who Should Take This Course?</h3>
                <CheckList items={whoShouldTake} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className={"panel"}>
                <h3>Prerequisites</h3>
                <CheckList items={prerequisites} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ CURRICULUM ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead
            tag="Curriculum"
            title="Python Programming Course Curriculum"
            sub="The course includes 9 structured modules that help you learn Python step by step, starting with the basics and moving towards advanced concepts."
          />
          <div className="row g-4">
            {curriculum.map((m, i) => (
              <div className="col-lg-4 col-md-6" key={m.title}>
                <div className={"module"}>
                  <span className={"moduleNo"}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{m.title}</h4>
                    <p>{m.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LEARNING JOURNEY ============ */}
      <section className={"section journeySection"}>
        <div className="container">
          <SectionHead
            tag="Roadmap"
            title="Your Python Learning Journey"
            sub="The course follows a step-by-step learning path to help you understand Python programming and its practical applications."
          />
          <div className={"journey"}>
            {journey.map((step, i) => (
              <div className={"step"} key={step.title}>
                <span className={"stepDot"}>{i + 1}</span>
                <h4>{step.title}</h4>
                <p>{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ ACHIEVE ============ */}
      <section className={"section"}>
        <div className="container">
          <SectionHead
            tag="Outcomes"
            title="What You'll Achieve After Learning Python"
            sub="By completing this Python Programming Course, you will develop a foundation in programming and understand how Python is used in different technical areas."
          />
          <div className={"panelWide"}>
            <div className={"twoCol"}>
              <CheckList items={achieve} />
            </div>
          </div>
        </div>
      </section>

      {/* ============ SCHEDULE ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <SectionHead
            tag="Schedule"
            title="Flexible Python Training Schedule"
            sub="Choose a training schedule that suits your availability. Both weekday and weekend batches include 10 hours of training per week."
          />
          <div className="row g-4 justify-content-center">
            {batches.map((b) => (
              <div className="col-lg-5 col-md-6" key={b.title}>
                <div className={"batch"}>
                  <h4>{b.title}</h4>
                  <ul>
                    {b.rows.map((r) => (
                      <li key={r}>{r}</li>
                    ))}
                  </ul>
                </div>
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
            title="Python Course Assessment & Certification"
            sub="The course includes a written assessment and a practical project evaluation to check your understanding of Python programming."
          />
          <div className="row g-4">
            <div className="col-lg-7">
              <div className={"panel"}>
                <h3>Assessment Structure</h3>
                <CheckList items={assessment} />
              </div>
            </div>
            <div className="col-lg-5">
              <div className={"panel certPanel"}>
                <h3>Certification</h3>
                <p>
                  Students who successfully complete the course and assessment
                  will receive a <strong>Python Programming Certificate</strong>{" "}
                  endorsed by SBros Tech Pvt Ltd.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ COURSE INFORMATION ============ */}
      <section className={"section altBg"}>
        <div className="container">
          <SectionHead tag="Details" title="Python Programming Course Information" />
          <div className="row g-4">
            {courseInfo.map((c) => (
              <div className="col-lg-4 col-md-6" key={c.title}>
                <div className={"infoCard"}>
                  <h4>{c.title}</h4>
                  <p>{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ LOCATION + ENROLL ============ */}
      <section className={"section"}>
        <div className="container">
          <div className={"location"}>
            <div className="row align-items-center g-4">
              <div className="col-lg-7">
                <h3>Training Location</h3>
                <address>
                  <strong>SBros Tech Pvt Ltd</strong>
                  <br />
                  No. 15/25, Madavilagam,
                  <br />
                  Kandanvilai Post,
                  <br />
                  Kanniyakumari District,
                  <br />
                  Tamil Nadu – PIN 629810.
                </address>
                <p className={"contactLine"}>
                  <a href="mailto:info@sbrostech.com">info@sbrostech.com</a>
                  <span>|</span>
                  <a
                    href="https://www.sbrostech.com"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    www.sbrostech.com
                  </a>
                </p>
              </div>
              <div className="col-lg-5 text-lg-end">
                <Link href={FORM_LINK} className={"btnPrimary"}>
                  Enroll Now - ₹12,000
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      
    </div>
  );
};

export default PythonCourse;