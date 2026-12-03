
import React from 'react';
import Wrapper from '@/layouts/Wrapper';
import Service from '@/components/service/Service';
import FooterOne from '@/layouts/footers/FooterOne';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Breadcrumb from '@/components/common/Breadcrumb';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "SBros | Digital Marketing | Graphic Design | Our Services",

  description:
    "Explore SBros Tech services, including digital marketing, SEO, social media marketing, graphic design, website development and software solutions.",

  alternates: {
    canonical: "https://sbrostech.com/services",
  },
};

const index = () => {
  return (
    <Wrapper>
      <HeaderFour />
      <main>
        <Breadcrumb title="Our Services" subtitle="Services" />
        <Service />
        {/* <CtaHomeOne style_2={true} /> */}
      </main>
      <FooterOne />
    </Wrapper>
  );
};

export default index;
