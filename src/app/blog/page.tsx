

import Blog from '@/components/blog/Blog';
import Breadcrumb from '@/components/common/Breadcrumb';
import FooterOne from '@/layouts/footers/FooterOne';
import HeaderFour from '@/layouts/headers/HeaderFour';
import Wrapper from '@/layouts/Wrapper';
import React from 'react';

export const metadata = {
  title: "SBros Tech Blog | IT, SEO, Web Development & Digital Marketing",
  description: "SBros is a leading software development company offering web development, mobile app development, custom software solutions, and digital transformation services to help businesses grow.",
   alternates: {
    canonical: "https://sbrostech.com/blog",
   },
};


const index = () => {
  return (
    <Wrapper>
      <HeaderFour />
      <main>
        <Breadcrumb title="Blog" subtitle="Blog" />
        <Blog />
      </main>
      <FooterOne />
    </Wrapper>
  );
};

export default index;