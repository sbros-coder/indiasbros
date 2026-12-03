
import Breadcrumb from "@/components/common/Breadcrumb";
import SoftwareDevelopment from "@/components/service/Software";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Software Development & Custom Solutions | SBros Tech",

  description:
    "Discover innovative software development solutions with SBros Tech. Explore reliable software services designed to simplify your digital processes and meet your technology needs.",

  alternates: {
    canonical: "https://sbrostech.com/software-development",
  },
};

export default function SoftwareDevelopmentPage() {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Software Development"
          subtitle="Software Development"
        />

        <SoftwareDevelopment />

        {/* <CtaHomeOne style_2={true} /> */}
      </main>

      <FooterOne />
    </Wrapper>
  );
}
