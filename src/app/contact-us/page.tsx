

import Breadcrumb from '@/components/common/Breadcrumb';
import ContactForm from '@/components/form/ContactForm';
import Contact from '@/components/contact/Contact';
// import CtaHomeOne from '@/components/cta/CtaHomeOne';
// import ContactForm from '@/components/form/ContactForm';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';


export const metadata = {
  title: "SBros | Digital Marketing Services | SMM | Contact Us",
  description:
    "Contact SBros Tech in Nagercoil for web development, software development, ERP, digital marketing, graphic design and IT solutions. Get in touch today.",
  
  alternates: {
    canonical: "https://sbrostech.com/contact-us",
  },
};


const index = () => {
  return (
    <Wrapper>
      <HeaderFour />
      <main>
        <Breadcrumb title="Contact Us" subtitle="Contact Us" />
        <ContactForm />
        <Contact />
        {/* <ContactForm /> */}
        {/* <CtaHomeOne style_2={true} /> */}
      </main>
      <FooterOne />      
    </Wrapper>
  );
};

export default index;