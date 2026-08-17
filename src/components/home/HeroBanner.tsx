"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";

const HERO_SLIDES = [
  {
    id: 1,
    imageDesktop: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1920&q=85",
    link: "/collections/vest-may-do",
    alt: "MB VEST - May đo Suit & Vest nam cao cấp tại Hà Nội",
  },
  {
    id: 2,
    imageDesktop: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1920&q=85",
    link: "/collections/suit-cuoi",
    alt: "MB VEST - Tuxedo & Suit Cưới Chú Rể Hoàng Gia",
  },
  {
    id: 3,
    imageDesktop: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&w=1920&q=85",
    link: "/collections/vest-doanh-nhan",
    alt: "MB VEST - Bộ Sưu Tập Vest Doanh Nhân & Sartorial VIP",
  },
];

export const HeroBanner: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Enforce autoplay on mobile (iOS Safari & Chrome Mobile require programmatic muted play)
  useEffect(() => {
    const video = videoRef.current;
    if (video) {
      video.defaultMuted = true;
      video.muted = true;
      video.playsInline = true;
      video.setAttribute("playsinline", "true");
      video.setAttribute("webkit-playsinline", "true");

      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay policy prevented playback (e.g. Low Power Mode)
        });
      }
    }
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="hero-banner relative w-full overflow-hidden bg-stone-950">
      
      {/* ================================================================= */}
      {/* 1. MOBILE VIEW: FULL-BLEED AUTOPLAY BACKGROUND VIDEO              */}
      {/* ================================================================= */}
      <div className="block sm:hidden relative w-full aspect-[9/16] min-h-[500px] max-h-[85vh] overflow-hidden">
        <Link href="/collections/vest-may-do" className="block w-full h-full relative">
          <video
            ref={videoRef}
            src="/videos/video_background_hero_mobile.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/image_product_3.jpg"
            className="w-full h-full object-cover"
          >
            <source src="/videos/video_background_hero_mobile.mp4" type="video/mp4" />
            Trình duyệt của bạn không hỗ trợ thẻ video.
          </video>
        </Link>
      </div>

      {/* ================================================================= */}
      {/* 2. DESKTOP & TABLET VIEW: FULL-WIDTH SLIDESHOW BANNER             */}
      {/* ================================================================= */}
      <div className="hidden sm:block relative w-full aspect-[16/9] md:aspect-[21/9] lg:aspect-[24/9] min-h-[360px] max-h-[750px]">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === currentSlide;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Link href={slide.link} className="block w-full h-full">
                <img
                  src={slide.imageDesktop}
                  alt={slide.alt}
                  className="w-full h-full object-cover object-center"
                />
              </Link>
            </div>
          );
        })}

        {/* Minimalist Slider Indicator Dots for Desktop */}
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 z-20 flex items-center gap-2">
          {HERO_SLIDES.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition-all duration-300 h-1.5 rounded-full ${
                idx === currentSlide
                  ? "w-7 bg-white shadow-md"
                  : "w-2 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      </div>

    </section>
  );
};
