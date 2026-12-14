"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

// =====================================================
// SBROS TECH - BRAND / CLIENT IMAGES
// =====================================================

import brand_img_1 from "@/assets/images/brand1.webp";
import brand_img_2 from "@/assets/images/brand2.webp";
import brand_img_3 from "@/assets/images/brand3.webp";
import brand_img_4 from "@/assets/images/brand4.webp";
import brand_img_5 from "@/assets/images/brand5.webp";
import brand_img_6 from "@/assets/images/brand6.webp";
import brand_img_7 from "@/assets/images/brand7.webp";
import brand_img_8 from "@/assets/images/brand8.webp";
import brand_img_9 from "@/assets/images/brand9.webp";
import brand_img_10 from "@/assets/images/brand10.webp";
import brand_img_11 from "@/assets/images/brand11.webp";
import brand_img_12 from "@/assets/images/brand12.webp";
import brand_img_13 from "@/assets/images/brand13.webp";
import brand_img_14 from "@/assets/images/brand14.webp";
import brand_img_15 from "@/assets/images/brand15.webp";
import brand_img_16 from "@/assets/images/brand16.webp";
import brand_img_17 from "@/assets/images/brand17.webp";
import brand_img_18 from "@/assets/images/brand18.webp";
import brand_img_19 from "@/assets/images/brand19.webp";
import brand_img_20 from "@/assets/images/brand20.webp";
import brand_img_21 from "@/assets/images/brand21.webp";
import brand_img_22 from "@/assets/images/brand22.webp";
import brand_img_23 from "@/assets/images/brand23.webp";
import brand_img_24 from "@/assets/images/brand24.webp";
import brand_img_25 from "@/assets/images/brand25.webp";
import brand_img_26 from "@/assets/images/brand26.webp";
import brand_img_27 from "@/assets/images/brand27.webp";
import brand_img_28 from "@/assets/images/brand28.webp";
import brand_img_29 from "@/assets/images/brand29.webp";
import brand_img_30 from "@/assets/images/brand30.webp";
import brand_img_31 from "@/assets/images/brand31.webp";
import brand_img_32 from "@/assets/images/brand32.webp";
import brand_img_33 from "@/assets/images/brand33.webp";
import brand_img_34 from "@/assets/images/brand34.webp";
import brand_img_35 from "@/assets/images/brand35.webp";
import brand_img_36 from "@/assets/images/brand36.webp";
import brand_img_37 from "@/assets/images/brand37.webp";
import brand_img_38 from "@/assets/images/brand38.webp";
import brand_img_39 from "@/assets/images/brand39.webp";
import brand_img_40 from "@/assets/images/brand40.webp";
import brand_img_41 from "@/assets/images/brand41.webp";
import brand_img_42 from "@/assets/images/brand42.webp";
import brand_img_43 from "@/assets/images/brand43.webp";
import brand_img_44 from "@/assets/images/brand44.webp";
import brand_img_45 from "@/assets/images/brand45.webp";
import brand_img_46 from "@/assets/images/brand46.webp";
import brand_img_47 from "@/assets/images/brand47.webp";
import brand_img_48 from "@/assets/images/brand48.webp";
import brand_img_49 from "@/assets/images/brand49.webp";

// =====================================================
// BRAND DATA - INDIVIDUAL ALT TEXTS
// =====================================================

const brand_data = [
  { image: brand_img_1, alt: "Glen's Drum Shed company logo" },
  { image: brand_img_2, alt: "EBES company logo" },
  { image: brand_img_3, alt: "Educational and technology company logo" },
  { image: brand_img_4, alt: "First Choice Hub company logo" },
  { image: brand_img_5, alt: "FX Consultant company logo" },
  { image: brand_img_6, alt: "GC Trade and Engineering company logo" },
  { image: brand_img_7, alt: "Goldsea Asia company logo" },
  { image: brand_img_8, alt: "Goldsea Engineering company logo" },
  { image: brand_img_9, alt: "Saira Engineering company logo" },
  { image: brand_img_10, alt: "TMS company logo" },
  { image: brand_img_11, alt: "Al Saiea Foods company logo" },
  { image: brand_img_12, alt: "Jeyam Tiles Mart Floor Experts logo" },
  { image: brand_img_13, alt: "Karpaga Jewellers company logo" },
  { image: brand_img_14, alt: "Abhishekan company logo" },
  { image: brand_img_15, alt: "Alfa Foods company logo" },
  { image: brand_img_16, alt: "ANS Professional company logo" },
  { image: brand_img_17, alt: "Aspire Engineering company logo" },
  { image: brand_img_18, alt: "Arjuna Technology company logo" },
  { image: brand_img_19, alt: "BFC company logo" },
  { image: brand_img_20, alt: "St Xavier's Catholic College of Engineering logo" },
  { image: brand_img_21, alt: "Ideal company logo" },
  { image: brand_img_22, alt: "Jeyam Marbles company logo" },
  { image: brand_img_23, alt: "Jeyam Tiles Mart company logo" },
  { image: brand_img_24, alt: "JJ Honey company logo" },
  { image: brand_img_25, alt: " Karpaga Jewellers brand logo" },
  { image: brand_img_26, alt: "Kavithalaya Naatiyapalli  organisation logo" },
  { image: brand_img_27, alt: "LACTO Beauty Parlour logo" },
  { image: brand_img_28, alt: "Lawrence Tiles company logo" },
  { image: brand_img_29, alt: "LT company logo" },
  { image: brand_img_30, alt: "Oasis company logo" },
  { image: brand_img_31, alt: "Queen Paints company logo" },
  { image: brand_img_32, alt: "Queen Paints company logo" },
  { image: brand_img_33, alt: "Educational institution emblem" },
  { image: brand_img_34, alt: "Business brand logo" },
  { image: brand_img_35, alt: "Community organisation logo" },
  { image: brand_img_36, alt: "SJ Cosmetics company logo" },
  { image: brand_img_37, alt: "SPT Global Learning Solution logo" },
  { image: brand_img_38, alt: "Organisation emblem" },
  { image: brand_img_39, alt: "St Joseph Community College logo" },
  { image: brand_img_40, alt: "Sun Hearing Centre company logo" },
  { image: brand_img_41, alt: "Suresh Fashion Jewellery logo" },
  { image: brand_img_42, alt: "Business brand logo" },
  { image: brand_img_43, alt: "Aarathana Nighties company logo" },
  { image: brand_img_44, alt: "Ayush company logo" },
  { image: brand_img_45, alt: "Arjuna Technology company logo" },
  { image: brand_img_46, alt: "Arjuna Professional Consultancy company logo" },
  { image: brand_img_47, alt: "BFC company logo" },
  { image: brand_img_48, alt: "The AJS educational institution logo" },
  { image: brand_img_49, alt: "Marthandam institution logo" },
];

// =====================================================
// SETTINGS
// =====================================================

const SPEED_PX_PER_SEC = 120;

// =====================================================
// BRAND HOME ONE
// =====================================================

const BrandHomeOne = ({ style_2 }: any) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const offsetRef = useRef<number>(0);
  const halfWidthRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const lastXRef = useRef<number>(0);

  // -----------------------------------------------------
  // WIDTH MEASURE
  // -----------------------------------------------------

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      halfWidthRef.current = track.scrollWidth / 2;
    };

    measure();

    const observer = new ResizeObserver(measure);
    observer.observe(track);

    return () => observer.disconnect();
  }, []);

  // -----------------------------------------------------
  // AUTO MOVE LOOP
  // -----------------------------------------------------

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const half = halfWidthRef.current;

      if (half > 0) {
        if (!draggingRef.current && !reduceMotion) {
          offsetRef.current += SPEED_PX_PER_SEC * dt;
        }

        offsetRef.current =
          ((offsetRef.current % half) + half) % half;

        track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, []);

  // -----------------------------------------------------
  // PRESS / DRAG / RELEASE
  // -----------------------------------------------------

  const endDrag = (e?: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;

    draggingRef.current = false;
    wrapperRef.current?.classList.remove("is-dragging");

    if (e && wrapperRef.current?.hasPointerCapture(e.pointerId)) {
      wrapperRef.current.releasePointerCapture(e.pointerId);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;

    draggingRef.current = true;
    lastXRef.current = e.clientX;

    wrapperRef.current?.classList.add("is-dragging");

    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;

    const dx = e.clientX - lastXRef.current;
    lastXRef.current = e.clientX;

    offsetRef.current -= dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    endDrag(e);
  };

  useEffect(() => {
    const stop = () => {
      draggingRef.current = false;
      wrapperRef.current?.classList.remove("is-dragging");
    };

    window.addEventListener("blur", stop);

    return () => window.removeEventListener("blur", stop);
  }, []);

  // -----------------------------------------------------
  // RENDER ITEM
  // -----------------------------------------------------

  const renderItem = (item: any, index: number, copy: number) => (
    <div className="sbros-brand-item" key={`${copy}-${index}`}>
      <div className="sbros-brand-card">
        <div className="sbros-brand-logo-wrapper">
          <Image
            src={item.image}
            alt={copy === 0 ? item.alt : ""}
            width={210}
            height={100}
            className="sbros-brand-logo"
            sizes="(max-width: 575px) 140px, (max-width: 991px) 170px, 210px"
            priority={copy === 0 && index < 5}
            draggable={false}
          />
        </div>
      </div>
    </div>
  );

  // -----------------------------------------------------
  // RETURN
  // -----------------------------------------------------

  return (
    <>
      <section
        className={`sbros-brand-section ${
          style_2 ? "sbros-brand-section-style-2" : ""
        }`}
      >
        <div className="container">

          {/* SECTION HEADER */}

          <div className="sbros-brand-header">

            <div className="sbros-brand-subtitle-wrap">
              <span className="sbros-brand-line"></span>
              <span className="sbros-brand-subtitle">TRUSTED BY</span>
              <span className="sbros-brand-line"></span>
            </div>

            {/* TITLE - TWO LINES */}

            <h2 className="sbros-brand-title">
              Supporting Businesses in
              <br />
              Nagercoil and Beyond
            </h2>

            {/* DESCRIPTION - BLACK COLOR */}

            <div
              style={{
                maxWidth: "1050px",
                margin: "20px auto 0",
                textAlign: "center",
                color: "#000000",
                fontSize: "18px",
                lineHeight: "1.8",
                fontWeight: 400,
              }}
            >
              <p style={{ marginBottom: "10px", color: "#000000" }}>
                We value the relationships we build with our clients. Our
                projects and collaborations reflect our commitment to
                understanding different business requirements and providing
                suitable technology solutions.
              </p>

              <p style={{ marginBottom: "0", color: "#000000" }}>
                Explore some of the businesses and organisations associated
                with our work.
              </p>
            </div>

          </div>

          {/* BRAND SLIDER */}

          <div
            className="sbros-brand-slider-wrapper"
            ref={wrapperRef}
            style={{
              touchAction: "pan-y",
              userSelect: "none",
              WebkitUserSelect: "none",
            }}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDragStart={(e) => e.preventDefault()}
            onContextMenu={(e) => e.preventDefault()}
          >
            <div className="sbros-brand-track" ref={trackRef}>

              {/* Copy 1 */}

              {brand_data.map((item, index) =>
                renderItem(item, index, 0)
              )}

              {/* Copy 2 - Seamless Loop */}

              {brand_data.map((item, index) =>
                renderItem(item, index, 1)
              )}

            </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default BrandHomeOne;