
import Breadcrumb from "@/components/common/Breadcrumb";
import NextJsCourse from "@/components/service/Next.js";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Full Stack Java Development Course in Nagercoil | SBros Tech",
  description:
    "Learn full stack Java development at SBros Tech. Gain practical skills in Java, front-end and back-end development to build your career in IT.",
    alternates: {
    canonical: "https://sbrostech.com/next.js-training",
  },
};

const NextJsFullStackPage = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Full Stack Development in Next.js"
          subtitle="Full Stack Development in Next.js"
        />

        <NextJsCourse />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default NextJsFullStackPage;
