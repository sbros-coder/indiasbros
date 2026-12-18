"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";

/* =========================================================
   CONTENT
========================================================= */

const heroChips = [
  "CCTV Cameras",
  "Access Control",
  "Smart Door Locks",
  "Gate Automation",
  "Intercom",
  "Network Installation",
];

const cameraTypes = [
  {
    title: "Analog HD Cameras",
    tag: "Wired",
    icon: "monitor",
    description:
      "Analog HD cameras provide video surveillance through a wired camera system. They are suitable for homes, shops and offices that require a traditional CCTV setup.",
  },
  {
    title: "IP Cameras",
    tag: "Network",
    icon: "globe",
    description:
      "IP cameras use network connectivity to transmit video and support remote monitoring through compatible devices.",
  },
  {
    title: "Wi-Fi Cameras",
    tag: "Wireless",
    icon: "wifi",
    description:
      "Wi-Fi cameras connect through a wireless network and are suitable for locations where wireless camera installation is preferred.",
  },
  {
    title: "Solar Cameras",
    tag: "Solar Powered",
    icon: "sun",
    description:
      "Solar cameras use solar power to support surveillance in suitable outdoor locations, including areas where regular power access may be limited.",
  },
  {
    title: "SIM-Based Cameras",
    tag: "Mobile Network",
    icon: "sim",
    description:
      "SIM-based cameras use mobile network connectivity to support monitoring in locations where a regular Wi-Fi connection is unavailable.",
  },
];

const cameraBrands = [
  "Hikvision",
  "EZVIZ",
  "CP Plus",
  "Tiandy",
  "Hi-Focus",
  "Dahua",
  "TP-Link",
  "Prama",
  "UNV",
  "Imou",
];

const accessItems = [
  {
    title: "Biometric Access Control",
    icon: "finger",
    description:
      "Biometric systems use authorised user identification methods to manage access to restricted areas.",
    chips: [
      "Authorised User Access",
      "Restricted Area Control",
      "Suitable for Offices",
      "Suitable for Commercial Buildings",
    ],
    steps: ["Enrol User", "Scan", "Verify", "Access"],
  },
  {
    title: "EM Lock Installation",
    icon: "magnet",
    description:
      "Electromagnetic (EM) locks provide electronically controlled door locking for offices, buildings and other access-controlled areas.",
  },
  {
    title: "Smart Door Locks",
    icon: "lock",
    description:
      "Smart door locks offer convenient locking and unlocking options through supported access methods, depending on the selected model.",
  },
  {
    title: "Video Door Phone",
    icon: "video",
    description:
      "A video door phone allows you to see and communicate with visitors before granting access to your property.",
  },
  {
    title: "Intercom Systems",
    icon: "intercom",
    description:
      "Intercom systems support communication between different rooms, floors or entry points in homes and commercial buildings.",
  },
  {
    title: "Door Lock Solutions",
    icon: "key",
    description:
      "We help select and install suitable door lock solutions based on the type of door, access requirements and property layout.",
  },
];

const gateTypes = [
  {
    type: "sliding",
    title: "Sliding Gate Automation",
    description:
      "Sliding gates move horizontally along a track and are suitable for properties with enough side space for gate movement.",
  },
  {
    type: "swing",
    title: "Swing Gate Automation",
    description:
      "Swing gates open inward or outward, depending on the property layout and installation requirements.",
  },
  {
    type: "folding",
    title: "Folding Gate Automation",
    description:
      "Folding gates use connected panels that fold during opening, making them suitable for selected entrance layouts.",
  },
];

const gateBrands = ["Autozone", "Silversteel"];

const networkServices = [
  {
    title: "Network Installation",
    icon: "network",
    description:
      "We help set up network infrastructure for offices, homes and commercial spaces.",
  },
  {
    title: "Router Configuration",
    icon: "router",
    description:
      "Router configuration helps establish network connectivity and manage the connection between devices.",
  },
  {
    title: "Internet and Network Configuration",
    icon: "globe",
    description:
      "We assist with internet connectivity setup and network configuration to support communication between connected devices.",
  },
  {
    title: "Intercom and Video Door Phone Setup",
    icon: "intercom",
    description:
      "We also support the installation and configuration of intercom and video door phone systems as part of your property communication setup.",
  },
];

const networkDesign = [
  "Network Architecture Design",
  "LAN/WAN Setup",
  "Wireless Network Solutions",
  "Network Configuration",
  "Network Upgrades",
];

const homeAutomation = [
  {
    title: "Home Automation Installation",
    icon: "bulb",
    description:
      "Explore automation options for controlling lighting, appliances and other compatible devices.",
  },
  {
    title: "Smart Security Integration",
    icon: "link",
    description:
      "Connect suitable security devices and automation features to support convenient property monitoring and control.",
  },
];

const itGroups = [
  {
    title: "Cybersecurity Solutions",
    icon: "shield",
    items: [
      "Vulnerability Assessments",
      "Firewall Installation and Management",
      "Intrusion Detection and Prevention",
      "Endpoint Security",
      "Security Audits and Compliance",
    ],
  },
  {
    title: "IT Infrastructure Management",
    icon: "server",
    items: [
      "Network Monitoring",
      "Performance Optimisation",
      "Troubleshooting and Support",
      "Backup and Disaster Recovery",
      "IT Asset Management",
    ],
  },
  {
    title: "Cloud Networking Solutions",
    icon: "cloud",
    items: [
      "Cloud Network Design",
      "Cloud Security",
      "Virtual Private Networks (VPNs)",
      "Hybrid Cloud Solutions",
      "Cloud Migration Services",
    ],
  },
];

const reasons = [
  {
    title: "Solutions Based on Your Requirements",
    description:
      "We help identify suitable camera, access control and networking options based on your property and business needs.",
  },
  {
    title: "Professional Installation",
    description:
      "Our installation process focuses on suitable equipment placement, neat cabling and proper configuration.",
  },
  {
    title: "Multiple Security Options",
    description:
      "Explore CCTV cameras, biometric systems, smart door locks, intercoms and gate automation solutions.",
  },
  {
    title: "Installation and Maintenance Support",
    description:
      "We provide assistance with system setup, troubleshooting and maintenance requirements.",
  },
  {
    title: "Support for Homes and Businesses",
    description:
      "Our solutions are planned for residential, office, shop and commercial environments.",
  },
];

const processSteps = [
  {
    title: "Requirement Assessment",
    description:
      "We understand your property, security concerns, network requirements and installation needs.",
  },
  {
    title: "Product and System Selection",
    description:
      "We help identify suitable cameras, access control devices, networking equipment and automation systems.",
  },
  {
    title: "Installation and Configuration",
    description:
      "Our team carries out the installation, equipment positioning, cabling and required configuration.",
  },
  {
    title: "Testing and Guidance",
    description:
      "We check the installed systems and guide you through their basic operation and monitoring features.",
  },
];

const locations = ["Nagercoil", "Kanyakumari District", "Nearby Areas"];

const faqGroups = [
  {
    category: "CCTV and Security Camera Systems",
    short: "CCTV & Cameras",
    questions: [
      {
        question: "How can I choose the right CCTV camera for my property?",
        answer:
          "The right camera depends on your location, coverage area, lighting conditions and monitoring requirements. Contact the SBros Tech team to discuss your property and explore suitable camera options.",
      },
      {
        question: "What types of CCTV cameras are available?",
        answer:
          "Common options include Analog HD, IP, Wi-Fi, Solar and SIM-based cameras. The suitable type depends on your installation location and connectivity requirements.",
      },
      {
        question: "Which CCTV camera brands do you support?",
        answer:
          "Camera options include brands such as Hikvision, EZVIZ, CP Plus, Tiandy, Dahua, Hi-Focus, Prama, UNV, Imou and TP-Link, subject to product availability and compatibility.",
      },
    ],
  },
  {
    category: "Access Control and Automation",
    short: "Access & Automation",
    questions: [
      {
        question: "How can I install a biometric or smart door lock system?",
        answer:
          "You can contact our team to discuss your door type, access requirements and preferred security features. We can help you explore suitable biometric and smart door lock options.",
      },
      {
        question: "What is the purpose of a video door phone?",
        answer:
          "A video door phone allows you to see and communicate with visitors before opening the door, helping you manage property entry.",
      },
      {
        question: "What types of gate automation systems are available?",
        answer:
          "Common gate automation options include sliding gates, swing gates and folding gates. The right option depends on the gate design and available space.",
      },
    ],
  },
  {
    category: "Network Installation and Support",
    short: "Network & Support",
    questions: [
      {
        question: "How can I set up a network for my office or business?",
        answer:
          "Contact the SBros Tech team to discuss your internet connection, number of devices and network requirements. We can help you plan a suitable network installation and configuration.",
      },
      {
        question: "Do you provide router and network configuration services?",
        answer:
          "Yes. Network support can include router configuration, internet connectivity setup, LAN/WAN setup and wireless network configuration.",
      },
      {
        question: "Do you provide maintenance and support for security systems?",
        answer:
          "Yes. We provide assistance with troubleshooting, system checks and maintenance requirements for installed security and networking systems.",
      },
    ],
  },
];

/* =========================================================
   ICONS & ILLUSTRATIONS
========================================================= */

function ServiceIcon({ type }: { type: string }) {
  const common = {
    width: 30,
    height: 30,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (type) {
    case "camera":
      return (
        <svg {...common}>
          <path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v9H3V9a1 1 0 0 1 1-1Z" />
          <circle cx="12" cy="12.5" r="3.5" />
        </svg>
      );
    case "monitor":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="13" rx="2" />
          <path d="M8 21h8M12 17v4M7 8h10" />
        </svg>
      );
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
          <path d="m9 12 2 2 4-4" />
        </svg>
      );
    case "lock":
      return (
        <svg {...common}>
          <rect x="5" y="11" width="14" height="10" rx="2" />
          <path d="M8 11V8a4 4 0 0 1 8 0v3" />
          <path d="M12 15v2" />
        </svg>
      );
    case "intercom":
      return (
        <svg {...common}>
          <rect x="6" y="3" width="12" height="18" rx="2" />
          <circle cx="12" cy="9" r="2" />
          <path d="M10 15h4M10 18h4" />
        </svg>
      );
    case "video":
      return (
        <svg {...common}>
          <rect x="2" y="6" width="14" height="12" rx="2" />
          <path d="m16 10 6-3v10l-6-3" />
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
    case "server":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="6" rx="1.5" />
          <rect x="3" y="14" width="18" height="6" rx="1.5" />
          <path d="M7 7h.01M7 17h.01" />
        </svg>
      );
    case "cloud":
      return (
        <svg {...common}>
          <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17 9a4.5 4.5 0 0 1 .5 9H7Z" />
        </svg>
      );
    case "globe":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </svg>
      );
    case "wifi":
      return (
        <svg {...common}>
          <path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0" />
          <path d="M12 19.5h.01" />
        </svg>
      );
    case "sun":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      );
    case "sim":
      return (
        <svg {...common}>
          <path d="M7 3h7l4 4v14H7z" />
          <rect x="10" y="12" width="5" height="6" rx="1" />
        </svg>
      );
    case "finger":
      return (
        <svg {...common}>
          <path d="M6 11a6 6 0 0 1 12 0v2M9 21c-1-2-1-4-1-7a4 4 0 0 1 8 0v1M12 21c-1-2-1-4-1-6M15 20c1-2 1-4 1-6" />
        </svg>
      );
    case "magnet":
      return (
        <svg {...common}>
          <path d="M6 3v9a6 6 0 0 0 12 0V3h-4v9a2 2 0 0 1-4 0V3z" />
        </svg>
      );
    case "key":
      return (
        <svg {...common}>
          <circle cx="8" cy="15" r="4" />
          <path d="m11 12 9-9M16 7l3 3M14 9l2 2" />
        </svg>
      );
    case "bulb":
      return (
        <svg {...common}>
          <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3Z" />
        </svg>
      );
    case "link":
      return (
        <svg {...common}>
          <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
        </svg>
      );
    case "router":
      return (
        <svg {...common}>
          <rect x="3" y="13" width="18" height="7" rx="2" />
          <path d="M7 16.5h.01M11 16.5h.01M8 13V8M16 13V8M8 8 7 5M16 8l1-3" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12Z" />
          <circle cx="12" cy="9" r="2.5" />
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

function GateArt({ type }: { type: string }) {
  const common = {
    viewBox: "0 0 200 110",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (type === "sliding") {
    return (
      <svg {...common}>
        <path d="M8 98h184M16 18v80M184 18v80" />
        <g className="sbros-security__gate-move">
          <rect x="30" y="34" width="84" height="58" rx="3" />
          <path d="M48 34v58M66 34v58M84 34v58M102 34v58M30 56h84" />
        </g>
        <path d="M124 63h46m-9-9 9 9-9 9" />
      </svg>
    );
  }

  if (type === "swing") {
    return (
      <svg {...common}>
        <path d="M8 98h184M16 18v80M184 18v80" />
        <path d="M16 40 66 28v62l-50 6zM184 40 134 28v62l50 6z" />
        <path d="M66 34v54M134 34v54" />
        <path d="M84 104c8-10 24-10 32 0M92 12c6-6 10-6 16 0" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M8 98h184M16 18v80" />
      <path d="M24 32l28 10v48L24 80zM52 42l28-10v48L52 90zM80 32l28 10v48L80 80zM108 42l28-10v48l-28 10z" />
      <path d="M148 63h28m-9-9 9 9-9 9" />
    </svg>
  );
}

/* =========================================================
   PAGE
========================================================= */

export default function CctvSecurity() {
  const [itTab, setItTab] = useState(0);
  const [faqGroup, setFaqGroup] = useState(0);
  const [faqQuestion, setFaqQuestion] = useState(0);

  const activeIt = itGroups[itTab];
  const activeFaqGroup = faqGroups[faqGroup];
  const activeFaq = activeFaqGroup.questions[faqQuestion];

  return (
    <div className="sbros-security">
      {/* 1. HERO — control room */}
      <section className="sbros-security__hero">
        <div className="sbros-security__container sbros-security__hero-grid">
          <div className="sbros-security__hero-content">
            <span className="sbros-security__eyebrow">
              <span />
              NETWORK &amp; SECURITY
            </span>

            <h1>
              Network &amp; Security Solutions in Nagercoil
              <span> for Homes and Businesses</span>
            </h1>

            <p className="sbros-security__lead">
              Protect your property and stay connected with reliable network
              and security solutions from SBros Tech. We provide CCTV camera
              installation, access control systems, smart door locks, gate
              automation, intercom solutions and network installation for
              homes, offices, shops and commercial properties.
            </p>

            {/* <p>
              From selecting the right security equipment to installation and
              configuration, our team helps you choose solutions based on your
              property requirements.
            </p> */}

            <ul className="sbros-security__chips">
              {heroChips.map((chip) => (
                <li key={chip}>{chip}</li>
              ))}
            </ul>

            <Link href="/contact-us" className="sbros-security__button">
              Secure Your Property
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <div className="sbros-security__hero-visual">
            <div className="sbros-security__frame">
              <i className="sbros-security__corner sbros-security__corner--tl" />
              <i className="sbros-security__corner sbros-security__corner--tr" />
              <i className="sbros-security__corner sbros-security__corner--bl" />
              <i className="sbros-security__corner sbros-security__corner--br" />
              <span className="sbros-security__scan" />

              <div className="sbros-security__rec">
                <span /> REC · CCTV &amp; SECURITY SOLUTIONS
              </div>

              <Image
                src="/assets/images/cam.webp"
                alt="CCTV installation and security system in Nagercoil"
                width={720}
                height={600}
                priority
                sizes="(max-width: 991px) 100vw, 50vw"
                className="sbros-security__image"
              />

              <div className="sbros-security__caption">
                <span className="sbros-security__caption-icon">
                  <ServiceIcon type="shield" />
                </span>
                <div>
                  <strong>Security You Can Plan For</strong>
                  <p>Smart monitoring. Reliable protection.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CCTV — type columns + brand marquee */}
      <section className="sbros-security__sec sbros-security__cameras">
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              CCTV &amp; SECURITY CAMERAS
              <span />
            </span>
            <h2>
              Complete CCTV and
              <span> Security Camera Solutions</span>
            </h2>
            <p>
              Monitor your property with suitable CCTV camera systems designed
              for different environments. We help with camera selection,
              installation, configuration and maintenance.
            </p>
          </div>

          <h3 className="sbros-security__subheading">Types of Security Cameras</h3>

          <div className="sbros-security__camera-grid">
            {cameraTypes.map((camera, index) => (
              <article className="sbros-security__camera" key={camera.title}>
                <span className="sbros-security__camera-ghost">
                  {index + 1}
                </span>
                <span className="sbros-security__camera-icon">
                  <ServiceIcon type={camera.icon} />
                </span>
                <h4>{camera.title}</h4>
                <p>{camera.description}</p>
                <span className="sbros-security__camera-tag">{camera.tag}</span>
              </article>
            ))}
          </div>

          <div className="sbros-security__brands">
            <div className="sbros-security__brands-text">
              <h3>CCTV Camera Brands</h3>
              <p>
                We help customers explore suitable CCTV camera options based on
                their security needs, property layout and budget.
              </p>
            </div>

            <div
              className="sbros-security__marquee"
              aria-label="Supported CCTV camera brands"
            >
              <ul className="sbros-security__marquee-track">
                {[...cameraBrands, ...cameraBrands].map((brand, index) => (
                  <li
                    key={`${brand}-${index}`}
                    aria-hidden={index >= cameraBrands.length ? true : undefined}
                  >
                    {brand}
                  </li>
                ))}
              </ul>
            </div>

            <p className="sbros-security__note">
              Product availability and model compatibility may vary depending
              on the project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 3. ACCESS CONTROL — bento */}
      <section className="sbros-security__sec sbros-security__sec--dark sbros-security__access">
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              ACCESS CONTROL
              <span />
            </span>
            <h2>
              Access Control and
              <span> Smart Door Security</span>
            </h2>
            <p>
              Manage entry to your property with access control and smart door
              security solutions. These systems help control who can enter your
              home, office or commercial premises.
            </p>
          </div>

          <div className="sbros-security__bento">
            {accessItems.map((item, index) => (
              <article className="sbros-security__tile" key={item.title}>
                <span className="sbros-security__tile-icon">
                  <ServiceIcon type={item.icon} />
                </span>

                {index === 0 && (
                  <span className="sbros-security__tile-label">
                    FEATURED · 01
                  </span>
                )}

                <h3>{item.title}</h3>
                <p>{item.description}</p>

                {item.chips && (
                  <ul className="sbros-security__bio-chips">
                    {item.chips.map((chip) => (
                      <li key={chip}>{chip}</li>
                    ))}
                  </ul>
                )}

                {item.steps && (
                  <ol className="sbros-security__bio-steps">
                    {item.steps.map((step, stepIndex) => (
                      <li key={step}>
                        <b>{stepIndex + 1}</b>
                        {step}
                      </li>
                    ))}
                  </ol>
                )}

                {index === 0 && (
                  <span
                    className="sbros-security__bio-visual"
                    aria-hidden="true"
                  />
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. GATE AUTOMATION — illustrated panels */}
      <section className="sbros-security__sec sbros-security__gates">
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              GATE AUTOMATION
              <span />
            </span>
            <h2>
              Gate Automation
              <span> Solutions</span>
            </h2>
            <p>
              Make property access more convenient with automated gate systems.
              We provide gate automation options for residential and commercial
              properties.
            </p>
          </div>

          <h3 className="sbros-security__subheading">Types of Automated Gates</h3>

          <div className="sbros-security__gate-grid">
            {gateTypes.map((gate, index) => (
              <article className="sbros-security__gate" key={gate.title}>
                <div className="sbros-security__gate-art">
                  <GateArt type={gate.type} />
                </div>
                <div className="sbros-security__gate-body">
                  <span>TYPE 0{index + 1}</span>
                  <h4>{gate.title}</h4>
                  <p>{gate.description}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="sbros-security__ribbon">
            <div>
              <h3>Gate Automation Brands</h3>
              <p>We work with automation options such as:</p>
            </div>
            <ul>
              {gateBrands.map((brand) => (
                <li key={brand}>{brand}</li>
              ))}
            </ul>
            <p className="sbros-security__ribbon-note">
              The suitable brand and automation system depend on the gate
              design and project requirements.
            </p>
          </div>
        </div>
      </section>

      {/* 5. NETWORK — rack + topology */}
      <section className="sbros-security__sec sbros-security__network">
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              NETWORK SERVICES
              <span />
            </span>
            <h2>
              Network Installation and
              <span> Configuration Services</span>
            </h2>
            <p>
              A reliable network helps businesses and homes maintain stable
              connectivity between devices. SBros Tech provides network
              installation and configuration support based on your
              requirements.
            </p>
          </div>

          <div className="sbros-security__network-grid">
            <div className="sbros-security__rack">
              {networkServices.map((service, index) => (
                <article className="sbros-security__rack-row" key={service.title}>
                  <span className="sbros-security__leds" aria-hidden="true">
                    <i />
                    <i />
                    <i />
                  </span>
                  <span className="sbros-security__rack-icon">
                    <ServiceIcon type={service.icon} />
                  </span>
                  <div>
                    <small>UNIT 0{index + 1}</small>
                    <h3>{service.title}</h3>
                    <p>{service.description}</p>
                  </div>
                </article>
              ))}
            </div>

            <aside className="sbros-security__topology">
              <h3>Network Design and Implementation</h3>
              <p>Our network services can include:</p>
              <ol>
                {networkDesign.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </aside>
          </div>
        </div>
      </section>

      {/* 6. HOME AUTOMATION — split band */}
      <section className="sbros-security__home">
        <div className="sbros-security__container sbros-security__home-grid">
          <div className="sbros-security__home-copy">
            <span className="sbros-security__eyebrow">
              <span />
              HOME AUTOMATION
            </span>
            <h2>
              Home Automation
              <span> Solutions</span>
            </h2>
            <p>
              Make everyday activities more convenient with suitable home
              automation systems. Control compatible devices and selected
              functions through supported automation solutions.
            </p>
          </div>

          <div className="sbros-security__home-cards">
            {homeAutomation.map((item) => (
              <article className="sbros-security__home-card" key={item.title}>
                <span className="sbros-security__home-icon">
                  <ServiceIcon type={item.icon} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CYBERSECURITY & IT — tabs */}
      <section className="sbros-security__sec sbros-security__sec--dark sbros-security__it">
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              IT &amp; CYBERSECURITY
              <span />
            </span>
            <h2>
              Cybersecurity and
              <span> IT Infrastructure Support</span>
            </h2>
            <p>
              Protect your business network and maintain reliable IT operations
              with suitable security and infrastructure solutions.
            </p>
          </div>

          <div className="sbros-security__it-grid">
            <div className="sbros-security__it-tabs">
              {itGroups.map((group, index) => (
                <button
                  type="button"
                  key={group.title}
                  className={itTab === index ? "is-active" : ""}
                  aria-pressed={itTab === index}
                  onClick={() => setItTab(index)}
                >
                  <span className="sbros-security__it-tab-icon">
                    <ServiceIcon type={group.icon} />
                  </span>
                  <span>{group.title}</span>
                  <em aria-hidden="true">→</em>
                </button>
              ))}
            </div>

            <div className="sbros-security__it-panel" key={activeIt.title}>
              <h3>{activeIt.title}</h3>
              <ul>
                {activeIt.items.map((item, index) => (
                  <li key={item}>
                    <b>0{index + 1}</b>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 8. WHY CHOOSE US — editorial list */}
      <section className="sbros-security__sec sbros-security__why">
        <div className="sbros-security__container sbros-security__why-grid">
          <div className="sbros-security__why-heading">
            <span className="sbros-security__eyebrow">
              <span />
              WHY SBROS TECH
            </span>
            <h2>
              Why Choose SBros Tech for
              <span> Network and Security Solutions?</span>
            </h2>
          </div>

          <ol className="sbros-security__why-list">
            {reasons.map((reason, index) => (
              <li key={reason.title}>
                <span className="sbros-security__why-number">
                  0{index + 1}
                </span>
                <div>
                  <h3>{reason.title}</h3>
                  <p>{reason.description}</p>
                </div>
                <span className="sbros-security__why-arrow" aria-hidden="true">
                  ↗
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 9. PROCESS — stepper */}
      <section className="sbros-security__sec sbros-security__process">
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              HOW WE WORK
              <span />
            </span>
            <h2>
              Our Installation
              <span> Process</span>
            </h2>
          </div>

          <ol className="sbros-security__stepper">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="sbros-security__node">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 10. LOCAL — radar banner */}
      <section className="sbros-security__local">
        <div className="sbros-security__container">
          <div className="sbros-security__local-card">
            <div className="sbros-security__local-copy">
              <span className="sbros-security__eyebrow">
                <span />
                LOCAL SECURITY PARTNER
              </span>
              <h2>
                Network and Security
                <span> Services in Nagercoil</span>
              </h2>
              <p>
                SBros Tech provides network installation, CCTV camera
                installation, access control, gate automation and security
                system solutions for customers in Nagercoil, Kanyakumari
                district and nearby areas.
              </p>
              <p>
                Whether you need CCTV cameras for your home, biometric access
                for your office, automated gates for your property or network
                configuration for your business, our team can help you explore
                suitable options.
              </p>
              <p className="sbros-security__local-cta-text">
                Contact SBros Tech to discuss your network and security
                requirements.
              </p>
              <Link
                href="/contact-us"
                className="sbros-security__button sbros-security__button--light"
              >
                Contact SBros Tech
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="sbros-security__radar" aria-hidden="false">
              <ul>
                {locations.map((place) => (
                  <li key={place}>
                    <ServiceIcon type="pin" />
                    {place}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 11. FAQ — monitor wall */}
      <section
        className="sbros-security__sec sbros-security__sec--dark sbros-security__faq"
        id="security-faq"
      >
        <div className="sbros-security__container">
          <div className="sbros-security__heading">
            <span className="sbros-security__eyebrow">
              <span />
              FAQ
              <span />
            </span>
            <h2>
              Frequently Asked
              <span> Questions</span>
            </h2>
            <p>Choose a channel, then select a question to view the answer.</p>
          </div>

          <div className="sbros-security__channels">
            {faqGroups.map((group, index) => (
              <button
                type="button"
                key={group.category}
                className={faqGroup === index ? "is-active" : ""}
                aria-pressed={faqGroup === index}
                onClick={() => {
                  setFaqGroup(index);
                  setFaqQuestion(0);
                }}
              >
                <small>
                  <i /> CH 0{index + 1}
                  {faqGroup === index && <b>LIVE</b>}
                </small>
                <strong>{group.category}</strong>
              </button>
            ))}
          </div>

          <div className="sbros-security__faq-body">
            <ul className="sbros-security__q-list">
              {activeFaqGroup.questions.map((item, index) => (
                <li key={item.question}>
                  <button
                    type="button"
                    className={faqQuestion === index ? "is-active" : ""}
                    aria-pressed={faqQuestion === index}
                    onClick={() => setFaqQuestion(index)}
                  >
                    <span>Q{index + 1}</span>
                    {item.question}
                  </button>
                </li>
              ))}
            </ul>

            <div
              className="sbros-security__screen"
              key={`${faqGroup}-${faqQuestion}`}
              aria-live="polite"
            >
              <i className="sbros-security__corner sbros-security__corner--tl" />
              <i className="sbros-security__corner sbros-security__corner--tr" />
              <i className="sbros-security__corner sbros-security__corner--bl" />
              <i className="sbros-security__corner sbros-security__corner--br" />

              <div className="sbros-security__screen-bar">
                <span>
                  <i /> CH 0{faqGroup + 1} · Q{faqQuestion + 1}
                </span>
                <span>{activeFaqGroup.short}</span>
              </div>

              <h3>{activeFaq.question}</h3>
              <p>{activeFaq.answer}</p>

              {faqQuestion === 0 && (
                <Link
                  href="/contact-us"
                  className="sbros-security__button"
                >
                  Contact Us
                  <span aria-hidden="true">↗</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}