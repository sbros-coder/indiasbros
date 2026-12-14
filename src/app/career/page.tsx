
import Breadcrumb from "@/components/common/Breadcrumb";
import Career from "@/components/service/Career";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "SBros | Digital Marketing Services | SEO | SMM| Job Opening",
  description:
    "Explore IT job opportunities at SBros Tech in Nagercoil. Join our team in software development, web development, digital marketing and graphic design .",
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
