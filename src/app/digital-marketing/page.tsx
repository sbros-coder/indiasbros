
import Breadcrumb from '@/components/common/Breadcrumb';
import Digital from '@/components/service/Digital';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Digital Marketing|Google Ads|SEO|SM|Email Marketing",

  description:
    "Grow your business with SBros Tech’s digital marketing services, including SEO, Google Ads, social media and email marketing in Nagercoil.",

  alternates: {
    canonical: "https://sbrostech.com/digital-marketing",
  },
};

const index = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Digital Marketing"
          subtitle="Digital Marketing"
        />

        <Digital />

        {/* <CtaHomeOne style_2={true} /> */}
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default index;
