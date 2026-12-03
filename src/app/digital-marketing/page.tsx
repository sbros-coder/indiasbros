
import Breadcrumb from '@/components/common/Breadcrumb';
import Digital from '@/components/service/Digital';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "SBros | Digital Marketing | SEO | SEM | SMO | SMM",

  description:
    "SBros Tech provides professional digital marketing services, including SEO, SEM, SMO, SMM and online brand promotion to help businesses grow their online presence.",

  alternates: {
    canonical: "https://sbrostech.com/digital",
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
