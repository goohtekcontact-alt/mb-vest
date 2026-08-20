"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";

export const HeroBanner: React.FC = () => {
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const desktopVideoRef = useRef<HTMLVideoElement>(null);

  // Enforce autoplay (iOS Safari & Chrome Mobile/Desktop require programmatic muted play)
  useEffect(() => {
    [mobileVideoRef.current, desktopVideoRef.current].forEach((video) => {
      if (video) {
        video.defaultMuted = true;
        video.muted = true;
        video.playsInline = true;
        video.setAttribute("playsinline", "true");
        video.setAttribute("webkit-playsinline", "true");

        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Autoplay policy prevented playback
          });
        }
      }
    });
  }, []);

  return (
    <section className="hero-banner relative w-full overflow-hidden bg-stone-950">
      {/* 1. Mobile View: Full Bleed 9:16 Video (Phù hợp hoàn hảo màn hình di động) */}
      <div className="block sm:hidden relative w-full aspect-[9/16] min-h-[500px] max-h-[85vh] overflow-hidden">
        <Link href="/collections/dich-vu" className="block w-full h-full relative">
          <video
            ref={mobileVideoRef}
            src="/videos/video_background_hero_mobile.mp4"
            autoPlay
            loop
            muted
            playsInline
            preload="auto"
            poster="/images/pruducts/den.jpg"
            className="w-full h-full object-cover"
          >
            <source src="/videos/video_background_hero_mobile.mp4" type="video/mp4" />
            Trình duyệt của bạn không hỗ trợ thẻ video.
          </video>
        </Link>
      </div>

      {/* 2. Desktop View: Centered Video (Hiển thị đầy đủ video không bị cắt) */}
      <div className="hidden sm:flex justify-center items-center py-8 min-h-[600px] w-full">
        <div className="relative max-w-7xl mx-auto px-4 flex justify-center items-center w-full">
          <Link 
            href="/collections/dich-vu" 
            className="relative block overflow-hidden rounded-lg shadow-2xl group max-h-[75vh]"
          >
            <video
              ref={desktopVideoRef}
              src="/videos/video_background_hero_mobile.mp4"
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              poster="/images/pruducts/den.jpg"
              className="w-auto h-[75vh] max-h-[700px] object-contain mx-auto rounded-lg transition-transform duration-500 group-hover:scale-[1.01]"
            >
              <source src="/videos/video_background_hero_mobile.mp4" type="video/mp4" />
              Trình duyệt của bạn không hỗ trợ thẻ video.
            </video>
          </Link>
        </div>
      </div>
    </section>
  );
};
