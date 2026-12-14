
import Breadcrumb from "@/components/common/Breadcrumb";
import Graphic from "@/components/service/Graphic";
import FooterOne from "@/layouts/footers/FooterOne";
import HeaderFour from "@/layouts/headers/HeaderFour";
import Wrapper from "@/layouts/Wrapper";

export const metadata = {
  title: "SBros | Graphic Design | Illustration | Pamphlet Design",
  description:
    "SBros Tech’s professional graphic design services in kaniyakumari. Get creative graphic designs,logo design, and branding solutions to make your business stand out.",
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