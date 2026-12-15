import Breadcrumb from "@/components/common/Breadcrumb";
import ErpSolutions from "@/components/service/ERP-solution";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | ERP Solutions | ERP Software | Business Management",

  description:
    "Streamline your business operations with SBros Tech ERP solutions in Nagercoil. Get reliable ERP software to manage business processes, resources and improve operational efficiency.",
  alternates: {
    canonical: "https://sbrostech.com/erp-solutions",
  },
};

export default function ErpSolutionsPage() {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="ERP Solutions"
          subtitle="ERP Solutions"
        />

        <ErpSolutions />

        {/* <CtaHomeOne style_2={true} /> */}
      </main>

      <FooterOne />
    </Wrapper>
  );
}
