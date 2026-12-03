
import Breadcrumb from '@/components/common/Breadcrumb';
import WebsiteDevelopment from '@/components/service/Website';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SBros | Website and Portal Design | Ecommerce | Wordpress.",

  description:
    "Explore creative web design, modern website designs and UI UX design with SBros Tech. Discover professional web development services for a better user experience.",

  alternates: {
    canonical: "https://sbrostech.com/website-development",
  },
};

const index = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Website Development"
          subtitle="Website Development"
        />

        <WebsiteDevelopment />

        {/* <CtaHomeOne style_2={true} /> */}
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default index;
