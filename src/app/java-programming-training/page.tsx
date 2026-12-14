import Breadcrumb from "@/components/common/Breadcrumb";
import JavaCourse from "@/components/service/java-programming";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Full Stack Java Development Course in Nagercoil | SBros Tech",
  description:
    "Join SBros Tech's Java programming course in Nagercoil to learn Java fundamentals, develop practical coding skills, prepare for a career in software development.",
    alternates: {
    canonical: "https://sbrostech.com/java-programming-training",
  },
};

const JavaCoursePage = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Java Programming"
          subtitle="Java Programming Course"
        />

        <JavaCourse />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default JavaCoursePage;