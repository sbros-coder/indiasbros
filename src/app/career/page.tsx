
import Breadcrumb from "@/components/common/Breadcrumb";
import Career from "@/components/service/Career";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "IT Solutions Company in Nagercoil | Contact SBros Tech",
  description:
    "Contact SBros Tech in Nagercoil for web development, software development, ERP, digital marketing, graphic design and IT solutions. Get in touch today.",
    alternates: {
    canonical: "https://sbrostech.com/career",
  },
};

const CareerPage = () => {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Career"
          subtitle="Join Our Team"
        />

        <Career />
      </main>

      <FooterOne />
    </Wrapper>
  );
};

export default CareerPage;
