"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";

/* =========================================================
   DATA
========================================================= */

type Module = { code: string; title: string; text: string; points: string[] };

const modules: Module[] = [
  { code: "HR", title: "Human Resource Management", text: "Manage employee information, attendance, leave records and payroll activities efficiently. It helps organise employee-related information, simplify HR processes and support effective workforce management.", points: ["Employee information", "Attendance", "Leave records", "Payroll"] },
  { code: "CRM", title: "Customer Relationship Management", text: "Build stronger customer relationships. Track leads, maintain customer information, manage follow-ups and monitor sales activities to improve customer engagement and business opportunities.", points: ["Lead tracking", "Customer information", "Follow-ups", "Sales activity"] },
  { code: "FA", title: "Finance & Accounting", text: "Manage financial transactions, invoices, expenses, payments and accounting activities in an organised way. Maintain financial records, monitor expenses and keep track of your financial operations.", points: ["Transactions", "Invoices", "Expenses", "Payments"] },
  { code: "PO", title: "Procurement Management", text: "Simplify purchasing activities and supplier coordination. Manage suppliers, purchase orders and procurement workflows efficiently while keeping purchasing information organised.", points: ["Suppliers", "Purchase orders", "Procurement workflows"] },
  { code: "SL", title: "Sales Management", text: "Manage products, services, quotations, sales orders, customers and contracts through an organised sales management system. Streamline sales operations and improve coordination throughout the sales process.", points: ["Quotations", "Sales orders", "Customers", "Contracts"] },
  { code: "RC", title: "Recruitment Management", text: "Organise the hiring process. Manage job openings, candidate applications, interviews, candidate selection and onboarding activities to make recruitment more structured and efficient.", points: ["Job openings", "Applications", "Interviews", "Onboarding"] },
];

const benefits: [string, string][] = [
  ["Improved Operational Efficiency", "Simplify daily business activities by managing different operations through an integrated system."],
  ["Organised Business Information", "Maintain important business records in an organised manner and make information easier to access."],
  ["Better Department Coordination", "Connect business activities across HR, finance, sales, procurement and other departments."],
  ["Reduced Manual Work", "Simplify routine processes and reduce the need for maintaining separate records."],
  ["Better Business Visibility", "Get a clearer view of business activities and access organised information to support decision-making."],
];

const whyPoints: [string, string][] = [
  ["Integrated Business Management", "Manage important business functions through one platform."],
  ["Essential ERP Modules", "Access modules for HR, CRM, finance, procurement, sales and recruitment."],
  ["Organised Workflows", "Keep business activities and information structured."],
  ["Business-Focused Solutions", "Support different operational requirements through relevant ERP features."],
  ["Reliable Team Support", "Get guidance from the SBros Tech team regarding available ERP features and business requirements."],
];

const faqs: { group: string; items: [string, React.ReactNode][] }[] = [
  {
    group: "ERP Software Basics",
    items: [
      ["How can I find the right ERP solution for my business?", <>Discuss your business requirements with our team and understand which ERP features may suit your operations. <Link href="/contact-us" className="sbros-erp-faq-contact">Contact Us <span aria-hidden="true">→</span></Link></>],
      ["What is ERP Software?", "ERP Software, also known as Enterprise Resource Planning Software, is a business management system that connects different business functions, such as HR, sales, procurement, finance and recruitment, through an integrated platform."],
      ["Is ERP software suitable for small businesses?", "Yes. ERP Software for Small Businesses can help organise daily activities, maintain business records and manage operations more efficiently."],
    ],
  },
  {
    group: "ERP Features and Benefits",
    items: [
      ["What features should I look for in an ERP system?", <>Discuss the modules and functions that match your business requirements with our team. <Link href="/contact-us" className="sbros-erp-faq-contact">Contact Us <span aria-hidden="true">→</span></Link></>],
      ["Can ERP software manage sales and procurement?", "Yes. ERP software can help manage sales activities, quotations, sales orders, suppliers, purchase orders and procurement workflows."],
      ["How does ERP software improve business operations?", "ERP software connects important business activities, reduces separate record-keeping and helps teams access organised business information."],
    ],
  },
  {
    group: "ERP Implementation and Business Support",
    items: [
      ["How can I get started with ERP solutions from SBros Tech?", <>Share your business requirements with SBros Tech to learn about suitable ERP solutions and the next steps. <Link href="/contact-us" className="sbros-erp-faq-contact">Contact Us <span aria-hidden="true">→</span></Link></>],
      ["Can ERP software help manage multiple departments?", "Yes. ERP systems can bring information from different departments together, helping businesses coordinate their activities through an integrated platform."],
      ["Can ERP software support a growing business?", "ERP software can help growing businesses organise their operations and manage increasing business information through a structured system."],
    ],
  },
];

// Highlight one keyword only in the first question of each FAQ group.
const renderFaqQuestion = (question: string, groupIndex: number, questionIndex: number) => {
  if (questionIndex !== 0) return question;

  const highlightedQuestions = [
    <>How can I find the right ERP solution for my business?</>,
    <>What features should I look for in an ERP system?</>,
    <>How can I get started with ERP solutions from SBros Tech?</>,
  ];

  return highlightedQuestions[groupIndex] ?? question;
};

const bars: [number, number, number][] = [
  [190, 300, 34], [216, 286, 48], [242, 270, 64], [268, 278, 56], [294, 256, 78],
];

/* =========================================================
   HERO ILLUSTRATION (inline SVG, no image file needed)
   - Module nodes orbit around the dashboard (rotation)
   - Graph: bars grow, line draws, dot pulses (loop)
========================================================= */

const CYCLE = "5s"; // graph animation loop
const ORBIT_TIME = "24s"; // one full rotation of the module orbit
const BAR_BOTTOM = 334; // baseline of the bars
const EASE = "0.2 0.8 0.2 1;0 0 1 1;0.4 0 1 1"; // grow, hold, reset

const CX = 320;
const CY = 240;
const ORBIT_R = 225; // circle size. Bigger number = bigger circle.

// viewBox fits the circle + nodes snugly (adjust together with ORBIT_R)
const VIEW_BOX = "0 -30 640 540";

const labels = ["HR", "CRM", "Finance", "Procure", "Sales", "Recruit"];

const pointOnOrbit = (deg: number) => {
  const a = (deg * Math.PI) / 180;
  return {
    x: Number((CX + ORBIT_R * Math.cos(a)).toFixed(2)),
    y: Number((CY + ORBIT_R * Math.sin(a)).toFixed(2)),
  };
};

// 6 module nodes, evenly spaced, starting at the top
const orbitNodes = labels.map((label, i) => ({
  label,
  dark: i % 2 === 0,
  ...pointOnOrbit(-90 + i * 60),
}));

// 6 small satellite dots between the nodes
const satellites = labels.map((_, i) => pointOnOrbit(-60 + i * 60));

const HeroArt = () => {
  // Respect "reduce motion" setting: everything stays static
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduce(mq.matches);
    const onChange = () => setReduce(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <svg
      className="sbros-erp-hero-art sbros-erp-float"
      viewBox={VIEW_BOX}
      role="img"
      aria-label="ERP dashboard connecting HR, CRM, finance, procurement, sales and recruitment modules"
    >
      {/* ROTATING ORBIT: ring, connector lines, satellites, module nodes */}
      <g>
        {!reduce && (
          <animateTransform
            attributeName="transform"
            type="rotate"
            from={`0 ${CX} ${CY}`}
            to={`360 ${CX} ${CY}`}
            dur={ORBIT_TIME}
            repeatCount="indefinite"
          />
        )}

        <circle
          cx={CX}
          cy={CY}
          r={ORBIT_R}
          fill="none"
          stroke="#38b1ea"
          strokeOpacity=".35"
          strokeWidth="2"
          strokeDasharray="5 6"
        />

        <g stroke="#38b1ea" strokeOpacity=".5" strokeWidth="2" strokeDasharray="5 6">
          {orbitNodes.map((n) => (
            <line key={n.label} x1={CX} y1={CY} x2={n.x} y2={n.y} />
          ))}
        </g>

        {satellites.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r="5" fill="#38b1ea" opacity=".7" />
        ))}

        {orbitNodes.map((n) => (
          <g key={n.label} transform={`translate(${n.x} ${n.y})`}>
            {/* counter-rotation keeps the label upright */}
            <g>
              {!reduce && (
                <animateTransform
                  attributeName="transform"
                  type="rotate"
                  from="0 0 0"
                  to="-360 0 0"
                  dur={ORBIT_TIME}
                  repeatCount="indefinite"
                />
              )}
              <rect x="-50" y="-30" width="100" height="60" rx="14" fill={n.dark ? "#1a1f6e" : "#38b1ea"} />
              <text
                x="0"
                y="5"
                fill="#fff"
                fontFamily="inherit"
                fontSize="13"
                fontWeight="800"
                textAnchor="middle"
              >
                {n.label}
              </text>
            </g>
          </g>
        ))}
      </g>

      {/* DASHBOARD (sits on top of the orbit) */}
      <rect x="170" y="130" width="300" height="220" rx="16" fill="#fff" stroke="#dbe6f7" strokeWidth="2" />
      <path d="M170 146a16 16 0 0 1 16-16h268a16 16 0 0 1 16 16v18H170z" fill="#1a1f6e" />
      <circle cx="190" cy="147" r="4" fill="#fff" opacity=".8" />
      <circle cx="204" cy="147" r="4" fill="#fff" opacity=".6" />
      <circle cx="218" cy="147" r="4" fill="#fff" opacity=".4" />
      {[186, 278, 370].map((x, i) => (
        <g key={x}>
          <rect x={x} y="182" width="84" height="48" rx="8" fill="#eef6ff" />
          <rect x={x + 8} y="192" width="30" height="6" rx="3" fill="#38b1ea" opacity=".5" />
          <rect x={x + 8} y="206" width="50" height="10" rx="4" fill={i === 1 ? "#38b1ea" : "#1a1f6e"} />
        </g>
      ))}

      {/* ANIMATED BARS: grow from the baseline, hold, reset */}
      {bars.map(([x, y, h], i) => (
        <rect
          key={x}
          x={x}
          y={y}
          width="18"
          height={h}
          rx="3"
          fill={i % 2 ? "#38b1ea" : "#1a1f6e"}
          opacity={0.35 + i * 0.16}
        >
          {!reduce && (
            <>
              <animate
                attributeName="height"
                values={`0;${h};${h};0`}
                keyTimes="0;0.35;0.9;1"
                calcMode="spline"
                keySplines={EASE}
                dur={CYCLE}
                begin={`${i * 0.12}s`}
                repeatCount="indefinite"
              />
              <animate
                attributeName="y"
                values={`${BAR_BOTTOM};${y};${y};${BAR_BOTTOM}`}
                keyTimes="0;0.35;0.9;1"
                calcMode="spline"
                keySplines={EASE}
                dur={CYCLE}
                begin={`${i * 0.12}s`}
                repeatCount="indefinite"
              />
            </>
          )}
        </rect>
      ))}

      {/* ANIMATED LINE: draws from left to right */}
      <polyline
        points="340,320 370,300 400,308 430,274 456,262"
        fill="none"
        stroke="#38b1ea"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset="0"
      >
        {!reduce && (
          <animate
            attributeName="stroke-dashoffset"
            values="1;0;0;1"
            keyTimes="0;0.5;0.9;1"
            calcMode="spline"
            keySplines={EASE}
            dur={CYCLE}
            begin="0.3s"
            repeatCount="indefinite"
          />
        )}
      </polyline>

      {/* END DOT: appears when the line finishes, with a pulse ring */}
      <circle cx="456" cy="262" r="5" fill="#38b1ea">
        {!reduce && (
          <animate
            attributeName="opacity"
            values="0;0;1;1;0"
            keyTimes="0;0.48;0.55;0.9;1"
            dur={CYCLE}
            begin="0.3s"
            repeatCount="indefinite"
          />
        )}
      </circle>
      {!reduce && (
        <circle cx="456" cy="262" r="5" fill="none" stroke="#38b1ea" strokeWidth="2" opacity="0">
          <animate attributeName="r" values="5;18" dur="2.5s" begin="1.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.6;0" dur="2.5s" begin="1.8s" repeatCount="indefinite" />
        </circle>
      )}
    </svg>
  );
};

const SectionHead = ({
  eyebrow,
  title,
  accent,
  text,
  left,
}: {
  eyebrow: string;
  title: string;
  accent: string;
  text?: string;
  left?: boolean;
}) => (
  <div className={`sbros-erp-head ${left ? "sbros-erp-head-left" : ""}`}>
    <span className="sbros-erp-eyebrow">{eyebrow}</span>
    <h2>
      {title} <span className="sbros-erp-accent">{accent}</span>
    </h2>
    {text && <p className="sbros-erp-sub">{text}</p>}
  </div>
);

/* =========================================================
   COMPONENT
========================================================= */

export default function ErpSolutions() {
  const [active, setActive] = useState(0);

  // Only one FAQ can be open at a time (id format: "groupIndex-questionIndex")
  const [activeFaq, setActiveFaq] = useState<string | null>(null);

  const toggleFaq = (id: string) => {
    setActiveFaq((current) => (current === id ? null : id));
  };

  const m = modules[active];

  return (
    <div className="sbros-erp-page">
      {/* HERO */}
      <section className="sbros-erp-section sbros-erp-hero">
        <div className="sbros-erp-container sbros-erp-hero-grid">
          <div>
            <span className="sbros-erp-eyebrow">ERP Software Solutions</span>
            <h1>
              Streamline Business Operations with{" "}
              <span className="sbros-erp-accent">ERP Software Solutions</span>
            </h1>
            <p className="sbros-erp-hero-text">
              ERP Software Solutions help businesses manage their daily operations through a unified platform. From human resource management and customer relationships to finance, procurement, sales and recruitment, ERP software simplifies business processes and improves coordination between departments.
            </p>
            <Link href="/contact-us" className="sbros-erp-btn">
              Contact SBros Tech
            </Link>
          </div>
          <HeroArt />
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="sbros-erp-section sbros-erp-alt">
        <div className="sbros-erp-container">
          <SectionHead
            eyebrow="About ERP"
            title="Integrated Business"
            accent="Management"
            text="SBros Tech offers ERP software solutions in India designed to help businesses organise their operations, manage information efficiently and improve productivity. With integrated business management software, businesses can handle essential activities in one place and make better business decisions."
          />
        </div>
      </section>

      {/* MODULES (tabs) */}
      <section className="sbros-erp-section" id="erp-modules">
        <div className="sbros-erp-container">
          <SectionHead eyebrow="ERP Modules" title="Our ERP" accent="Modules" />
          <div className="sbros-erp-tabs">
            <div className="sbros-erp-tab-list" role="tablist" aria-label="ERP modules">
              {modules.map((mod, i) => (
                <button
                  key={mod.code}
                  type="button"
                  role="tab"
                  aria-selected={i === active}
                  className={`sbros-erp-tab ${i === active ? "sbros-erp-tab-on" : ""}`}
                  onClick={() => setActive(i)}
                >
                  <span className="sbros-erp-tab-code">{mod.code}</span>
                  {mod.title}
                </button>
              ))}
            </div>
            <div className="sbros-erp-panel" role="tabpanel">
              <h3>{m.title}</h3>
              <p>{m.text}</p>
              <ul className="sbros-erp-pills">
                {m.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="sbros-erp-section sbros-erp-band">
        <div className="sbros-erp-container">
          <SectionHead
            eyebrow="Benefits"
            title="Benefits of Using"
            accent="ERP Software"
            text="ERP software helps businesses manage different operations in an organised and efficient way. By bringing important business functions together, it reduces manual work, improves coordination and supports better business management."
          />
          <div className="sbros-erp-benefits">
            {benefits.map(([t, d]) => (
              <div key={t} className="sbros-erp-benefit">
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SMALL BUSINESS */}
      <section className="sbros-erp-section sbros-erp-alt">
        <div className="sbros-erp-container sbros-erp-split">
          <SectionHead
            left
            eyebrow="Who It's For"
            title="ERP Software for Small Businesses and"
            accent="Growing Companies"
          />
          <div className="sbros-erp-split-text">
            <p>ERP Software for Small Businesses helps organise daily operations, manage business information and improve coordination between different functions.</p>
            <p>Whether managing employees, tracking sales activities, handling procurement or maintaining financial records, ERP software provides a structured way to manage essential business processes.</p>
            <p>Enterprise Resource Planning Software can also support growing companies by bringing important business functions together and making daily operations easier to manage.</p>
          </div>
        </div>
      </section>

      {/* WHY SBROS */}
      <section className="sbros-erp-section">
        <div className="sbros-erp-container">
          <SectionHead
            eyebrow="Why SBros Tech"
            title="Why Choose SBros Tech for"
            accent="ERP Solutions?"
            text="SBros Tech provides technology solutions that help businesses manage their operations and improve efficiency. ERP Software Solutions bring essential business functions together through an integrated platform."
          />
          <div className="sbros-erp-cards">
            {whyPoints.map(([t, d]) => (
              <article key={t} className="sbros-erp-card">
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (one open at a time) */}
      <section className="sbros-erp-section sbros-erp-alt sbros-erp-faq-section">
        <div className="sbros-erp-container sbros-erp-faq-wrap">
          <SectionHead
            eyebrow="FAQ"
            title="Frequently Asked"
            accent="Questions"
            text="Find answers to common questions about ERP software, its features and implementation."
          />

          <div className="sbros-erp-faq-grid">
            {faqs.map((g, gi) => (
              <article key={g.group} className="sbros-erp-faq-card">
                <div className="sbros-erp-faq-card-head">
                  <span className="sbros-erp-faq-number">0{gi + 1}</span>
                  <h3>{g.group}</h3>
                </div>

                <div className="sbros-erp-faq-list">
                  {g.items.map(([q, a], qi) => {
                    const faqId = `${gi}-${qi}`;
                    const isOpen = activeFaq === faqId;

                    return (
                      <details
                        key={faqId}
                        className={`sbros-erp-faq-item ${isOpen ? "is-open" : ""}`}
                        open={isOpen}
                      >
                        <summary
                          onClick={(e) => {
                            e.preventDefault();
                            toggleFaq(faqId);
                          }}
                        >
                          <span className="sbros-erp-faq-question">
                            {renderFaqQuestion(q, gi, qi)}
                          </span>
                          <span className="sbros-erp-faq-toggle" aria-hidden="true">
                            {isOpen ? "−" : "+"}
                          </span>
                        </summary>
                        <div className="sbros-erp-faq-answer">
                          <p>{a}</p>
                        </div>
                      </details>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

     
    </div>
  );
}