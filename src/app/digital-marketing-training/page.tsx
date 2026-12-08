
import Breadcrumb from "@/components/common/Breadcrumb";
import DigitalMarketing from "@/components/service/digital-marketing";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";
import React from "react";

export const metadata = {
  title: "Best Digital Marketing Course in Nagercoil | SBros Tech",
  description:
    "Start your digital marketing career with SBros Tech. Learn SEO, Google Ads, social media marketing and email marketing through practical training.",
    alternates: {
    canonical: "https://sbrostech.com/digital-marketing-training",
    },
};

const DigitalMarketingPage = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Digital Marketing"
          subtitle="Digital Marketing Services"
        />

        <DigitalMarketing />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default DigitalMarketingPage;
