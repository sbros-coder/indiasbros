
import Breadcrumb from "@/components/common/Breadcrumb";
import Graphic from "@/components/service/Graphic";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "Graphic Design Services & Logo Creators | SBros Tech",
  description:
    "Discover creative graphic design services with SBros Tech. Explore professional graphics and design, expert graphic designers and unique logo designs..",

     alternates: {
    canonical: "https://sbrostech.com/graphic-design",
  },
};

export default function GraphicDesignPage() {
  return (
    <Wrapper>
      <HeaderFour />

      <main>
        <Breadcrumb
          title="Graphic Design"
          subtitle="Graphic Design"
        />

        <Graphic />
      </main>

      <FooterOne />
    </Wrapper>
  );
}