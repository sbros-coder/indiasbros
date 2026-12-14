
import React from 'react';
import Wrapper from '@/layouts/Wrapper';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Breadcrumb from '@/components/common/Breadcrumb';
import AboutHomeOne from '@/components/about/AboutHomeOne';
import ProjectHomeOne from '@/components/project/ProjectHomeOne';
import FunfactHomeOne from '@/components/funfact/FunfactHomeOne';
// import AboutFaqCta from '@/components/about/AboutFaqCta';

// import VideoHomeOne from '@/components/video/VideoHomeOne';
// import ServiceHomeOne from '@/components/service/ServiceHomeOne';
// import BusinessAbout from '@/components/business/BusinessAbout';

export const metadata = {
  title: "SBros | Software Development | Grow Your Business | About Us",
  description:
    "Explore SBros Tech blogs for expert tips, insights and updates on web development, software development, SEO, ERP,digital marketing and technology.",
  alternates: {
    canonical: "https://sbrostech.com/about-us",
  },
};

const index = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        {/* BREADCRUMB */}
        <Breadcrumb title="About Us" subtitle="About Us" />

        {/* EXISTING ABOUT SECTION */}
        <AboutHomeOne style_2={true} />

        {/* EXISTING PROJECT SECTION */}
        <ProjectHomeOne />

        {/* EXISTING ACHIEVEMENTS SECTION */}
        <FunfactHomeOne style_2={true} />

        {/* NEW FAQ AND FINAL CTA SECTIONS */}
        {/* <AboutFaqCta /> */}

        {/* EXISTING OPTIONAL SECTIONS */}
        {/* <VideoHomeOne /> */}

        {/* <ServiceHomeOne style_2={true} />
        <BusinessAbout /> */}

        {/* <CtaHomeOne style_2={true} /> */}

        {/* FOOTER */}
        <FooterOne />
      </main>
    </Wrapper>
  );
};

export default index;
