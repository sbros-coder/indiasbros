import Breadcrumb from "@/components/common/Breadcrumb";
import PythonCourse from "@/components/service/python-programming";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Python Programming Training Course in Nagercoil | SBros Tech",
  description:
    "Learn Python programming at SBros Tech in Nagercoil. Develop practical coding skills,  Python fundamentals and build your career in software development.",
   alternates: {
    canonical: "https://sbrostech.com/python-programming-training",
  }, 
};

const PythonCoursePage = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Python Programming Course"
          subtitle="Python Programming Course"
        />

        <PythonCourse />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default PythonCoursePage;