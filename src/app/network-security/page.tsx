
import Breadcrumb from "@/components/common/Breadcrumb";
import CctvSecurity from "@/components/service/network";
// import CtaHomeOne from "@/components/cta/CtaHomeOne";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "SBros | Security System | CCTV | Bio-Metric | Automatic Gate",
  description:
    "Explore professional IT networking, security systems, CCTV installation, maintenance and technical support services with SBros Tech in Nagercoil.",
  alternates: {
    canonical: "https://sbrostech.com/network-security",
  },
};

export default function network() {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Network & Security System"
          subtitle="Network & Security System"
        />

        <CctvSecurity />

        {/* <CtaHomeOne style_2={true} /> */}
      </main>

      <FooterOne />
    </Wrapper>
  );
}
