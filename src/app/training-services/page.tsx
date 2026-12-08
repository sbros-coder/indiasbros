import Breadcrumb from '@/components/common/Breadcrumb';
import Training from '@/components/service/Training';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';

export const metadata = {
  title: "IT Training Courses in Nagercoil|Python|Full Stack|Digital Marketing",
  description:
    "Learn Python, Java, Next.js, Full Stack Development and Digital Marketing at SBros Tech. Gain practical skills and build your career with expert IT training in Nagercoil.",
  alternates: {
    canonical: "https://sbrostech.com/training-services",
  },
};

const index = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Training"
          subtitle="Training"
        />

        <Training />

        {/* <CtaHomeOne style_2={true} /> */}
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default index;