"use client";

import Link from "next/link";
import React, { useRef } from "react";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation, Pagination } from "swiper/modules";

import type { Swiper as SwiperType } from "swiper";



const services = [
  {
    title: "Website Development",
    image: "/assets/images/Website Development.webp",
    alt: "Website development and web design Services",
    link: "/website-development",
  },
  {
    title: "Network & Security System",
    image: "/assets/images/security.webp",
    alt: "CCTV installation and security system services",
    link: "/network-security",
  },
  {
    title: "Graphic Design",
    image: "/assets/images/Graphic Design.webp",
    alt: "Graphic design and creative digital  services",
    link: "/graphic-design",
  },
  {
    title: "Software Development",
    image: "/assets/images/Software Developme.webp",
    alt: "software development solutions by SBros Tech",
    link: "/software-development",
  },
  {
    title: "Digital Marketing",
    image: "/assets/images/Digital Marketing.webp",
    alt: "Digital marketing services in Nagercoil",
    link: "/digital-marketing",
  },
  {
    title: "ERP Solutions",
    image: "/assets/images/SBros.webp",
    alt: "SBros Tech team and company in IT solution",
    link: "/erp-solutions",
  },
];

const ServiceHomeOne = ({ style_2 }: any) => {
  // Navigation button refs
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  return (
    <section className="it-service__area it-service__space fix theme-bg sbros-service-area">
      {/* Background shapes */}
      <div className="it-service__shape">
        <img src="/assets/img/service/service-shape-1-1.png" alt="" />
      </div>

      <div className="it-service__shape-2">
        <img src="/assets/img/service/service-shape-1-3.png" alt="" />
      </div>

      <div className="container">
        {/* Service header */}
        <div className="sbros-service-header">
          <div className="sbros-service-title-center">
            <span className="it-section-subtitle sbros-blog-subtitle">
              What We Have
            </span>

            <h4 className="it-section-title text-white sbros-service-heading">
              IT & Digital Services in Nagercoil
            </h4>

            <p className="sbros-service-description">
              SBros Tech offers a range of IT and digital services to help
              businesses establish their online presence, improve operations
              and adapt to changing technology needs. We provide solutions
              for businesses in Nagercoil, Kanyakumari and beyond.
            </p>
          </div>

          {/* Navigation buttons */}
          <div className="sbros-service-navigation">
            <button
              ref={prevRef}
              type="button"
              className="sbros-service-prev"
              aria-label="Previous service"
            >
              <span className="sbros-arrow sbros-arrow-left"></span>
            </button>

            <button
              ref={nextRef}
              type="button"
              className="sbros-service-next"
              aria-label="Next service"
            >
              <span className="sbros-arrow sbros-arrow-right"></span>
            </button>
          </div>
        </div>

        {/* Service slider */}
        <div className="sbros-service-slider">
          <Swiper
            modules={[Autoplay, Navigation, Pagination]}
            spaceBetween={25}
            slidesPerView={4}
            loop={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
            }}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            onBeforeInit={(swiper: SwiperType) => {
              if (
                typeof swiper.params.navigation !== "boolean" &&
                swiper.params.navigation
              ) {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            pagination={{
              el: ".sbros-service-pagination",
              clickable: true,
            }}
            breakpoints={{
              0: { slidesPerView: 1, spaceBetween: 20 },
              576: { slidesPerView: 2, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 25 },
              992: { slidesPerView: 3, spaceBetween: 25 },
              1200: { slidesPerView: 4, spaceBetween: 25 },
            }}
          >
            {services.map((service) => (
              <SwiperSlide key={service.link}>
                <div className="sbros-service-card">
                  <div className="sbros-service-image">
                    <img src={service.image} alt={service.alt} />

                    <div className="sbros-service-icon">
                      <Link href={service.link} aria-label={service.title}>
                        <i className="flaticon-up-right-arrow"></i>
                      </Link>
                    </div>
                  </div>

                  <Link href={service.link} className="sbros-service-content">
                    <h4 className="sbros-service-title">{service.title}</h4>
                  </Link>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Pagination */}
          <div className="sbros-service-pagination"></div>
        </div>
      </div>
    </section>
  );
};

export default ServiceHomeOne;