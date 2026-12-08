
import Breadcrumb from "@/components/common/Breadcrumb";
import JavaCourse from "@/components/service/Java";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Full Stack Java Development Course in Nagercoil | SBros Tech",
  description:
    "Learn full stack Java development at SBros Tech. Gain practical skills in Java, front-end and back-end development to build your career in IT.",
     alternates: {
    canonical: "https://sbrostech.com/java-training",
  },
}; 

const JavaFullStackPage = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Full Stack Development in Java"
          subtitle="Full Stack Development in Java"
        />

        <JavaCourse />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default JavaFullStackPage;
