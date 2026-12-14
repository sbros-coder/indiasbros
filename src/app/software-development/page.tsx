
import Breadcrumb from "@/components/common/Breadcrumb";
import SoftwareDevelopment from "@/components/service/Software";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | Software Development | Python | Java | Dot Net | iOS",

  description:
    "Grow your business with SBros Tech’s IT solutions in Nagercoil. Get expert software, ERP, CRM, web development and erp software services.",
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
