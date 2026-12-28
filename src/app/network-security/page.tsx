import Breadcrumb from "@/components/common/Breadcrumb";
import CctvSecurity from "@/components/service/network";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "SBros | Security System | CCTV | Bio-Metric | Automatic Gate",
  description:
    "Explore professional IT networking, security systems, CCTV installation, maintenance and technical support services with SBros Tech in Nagercoil.",
  alternates: {
    canonical: "https://sbrostech.com/network-security",
  },
};

const networkSecuritySchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": "https://sbrostech.com/network-security#webpage",
      url: "https://sbrostech.com/network-security",
      name: "Network & Security Solutions | SBros Tech",
      description:
        "SBros Tech provides CCTV installation, remote video monitoring, network design, cybersecurity, IT infrastructure management, cloud networking and security system installation.",
      isPartOf: {
        "@id": "https://sbrostech.com/#website",
      },
      breadcrumb: {
        "@id": "https://sbrostech.com/network-security#breadcrumb",
      },
      mainEntity: {
        "@id": "https://sbrostech.com/network-security#service",
      },
    },
    {
      "@type": "Service",
      "@id": "https://sbrostech.com/network-security#service",
      name: "Network & Security Solutions",
      serviceType: [
        "CCTV Camera Installation",
        "Remote Video Monitoring",
        "Smart Security Systems",
        "Network Design and Implementation",
        "Cybersecurity Solutions",
        "IT Infrastructure Management",
        "Cloud Networking Solutions",
        "Security System Installation",
        "Access Control Systems",
        "Gate Automation",
        "Home Automation",
        "Intercom and Video Door Phone",
      ],
      description:
        "SBros Tech provides networking, CCTV surveillance, cybersecurity, IT infrastructure and integrated security solutions for homes, offices and businesses.",
      provider: {
        "@type": "Organization",
        name: "SBros Tech",
        url: "https://sbrostech.com/",
      },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Network and Security Services",
        itemListElement: [
          {
            "@type": "OfferCatalog",
            name: "CCTV and Surveillance Solutions",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "CCTV Camera Installation",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Remote Video Monitoring",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "CCTV Maintenance and Support",
                },
              },
            ],
          },
          {
            "@type": "OfferCatalog",
            name: "Networking and Cybersecurity",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Network Design and Implementation",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Cybersecurity Solutions",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "IT Infrastructure Management",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Cloud Networking Solutions",
                },
              },
            ],
          },
          {
            "@type": "OfferCatalog",
            name: "Integrated Security Systems",
            itemListElement: [
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Access Control Systems",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Gate Automation",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Home Automation",
                },
              },
              {
                "@type": "Offer",
                itemOffered: {
                  "@type": "Service",
                  name: "Intercom and Video Door Phone",
                },
              },
            ],
          },
        ],
      },
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://sbrostech.com/network-security#breadcrumb",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://sbrostech.com/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Network & Security",
          item: "https://sbrostech.com/network-security",
        },
      ],
    },
    {
      "@type": "FAQPage",
      "@id": "https://sbrostech.com/network-security#faq",
      mainEntity: [
        {
          "@type": "Question",
          name: "What network and security services does SBros Tech provide?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides CCTV installation, remote video monitoring, network design, cybersecurity, IT infrastructure management, cloud networking and integrated security system installation.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide CCTV camera installation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides CCTV camera installation for homes, offices, shops and commercial properties based on security requirements.",
          },
        },
        {
          "@type": "Question",
          name: "Can I monitor my CCTV cameras remotely?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Compatible CCTV cameras can be configured for remote viewing through supported devices and mobile viewing applications.",
          },
        },
        {
          "@type": "Question",
          name: "What cybersecurity services does SBros Tech offer?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech offers vulnerability assessments, firewall installation and management, intrusion detection and prevention, endpoint security, and security audits and compliance services.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide network design and implementation?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Network services include network architecture design, LAN and WAN setup, wireless network solutions, network configuration and network upgrades.",
          },
        },
        {
          "@type": "Question",
          name: "What IT infrastructure management services are available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "IT infrastructure management services include network monitoring, performance optimization, troubleshooting and support, backup and disaster recovery, and IT asset management.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide cloud networking solutions?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. Cloud networking services include cloud network design, cloud security, virtual private networks (VPNs), hybrid cloud solutions and cloud migration services.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech install access control and gate automation systems?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "SBros Tech provides access control solutions using card, biometric or code-based access, along with automatic gate systems for controlled property entry.",
          },
        },
        {
          "@type": "Question",
          name: "Does SBros Tech provide security system maintenance and support?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. SBros Tech provides installation assistance, troubleshooting and maintenance support to help keep security systems working reliably.",
          },
        },
        {
          "@type": "Question",
          name: "What is the process for installing a security system?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The process includes security assessment, system planning, installation, testing and guidance on essential monitoring features.",
          },
        },
      ],
    },
  ],
};

export default function network() {
  return (
    <>
      <script
        id="network-security-schema"
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(networkSecuritySchema).replace(
            /</g,
            "\\u003c"
          ),
        }}
      />

      <Wrapper>
        <HeaderFour />

        <main>
          <Breadcrumb
            title="Network & Security System"
            subtitle="Network & Security System"
          />

          <CctvSecurity />

          {/* <CtaHomeOne style_2={true} /> */}
        </main>

        <FooterOne />
      </Wrapper>
    </>
  );
}