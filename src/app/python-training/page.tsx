import Breadcrumb from '@/components/common/Breadcrumb';
import PythonCourse from '@/components/service/Python';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';

export const metadata = {
  title: "Python Full Stack Development Course in Nagercoil | SBros Tech",
  description:
    "Learn full stack development with Python at SBros Tech. Gain practical skills in Python, front-end and back-end development to build your IT career.",
    alternates: {
    canonical: "https://sbrostech.com/python-training",
  },
};

const index = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Full Stack Development in Python"
          subtitle="Full Stack Development in Python"
        />

        <PythonCourse />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default index;