"use client";

import React, { useState, useEffect } from "react";
import { ANNOUNCEMENT_MESSAGES } from "../../data/mockData";
import {
  IconPhone,
  IconStore,
  IconMegaphone,
  IconGlobe,
} from "../icons/Icons";

export const AnnouncementBar: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="announcement-bar bg-stone-950 text-white text-xs tracking-wider uppercase py-2 px-4 relative overflow-hidden select-none border-b border-white/10">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Left contact info on desktop */}
        <div className="hidden lg:flex items-center space-x-5 text-[11px] text-stone-300 font-medium">
          <a
            href="tel:0904989326"
            className="flex items-center gap-1.5 hover:text-amber-300 transition-colors font-semibold"
          >
            <IconPhone className="w-3.5 h-3.5 text-amber-400" />
            <span>HOTLINE: 0904 989 326 (MR. BÌNH)</span>
          </a>
          <span className="opacity-30">•</span>
          <a
            href="https://www.google.com/maps/place/Nhà+may+MB+VEST/@20.7240575,105.8827778,152m/data=!3m1!1e3!4m6!3m5!1s0x3135c91dd951f101:0x78221c9f5e6cb5be!8m2!3d20.7240734!4d105.8824261!16s%2Fg%2F11whfs0_cr"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 hover:text-amber-300 transition-colors"
          >
            <IconStore className="w-3.5 h-3.5 text-amber-400" />
            <span>NHÀ MAY MB VEST (XEM BẢN ĐỒ)</span>
          </a>
        </div>

        {/* Central rotating announcement message */}
        <div className="flex-1 text-center transition-all duration-500 font-medium text-[11px] md:text-xs flex items-center justify-center gap-2">
          <IconMegaphone className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 animate-pulse hidden sm:inline" />
          <span key={currentIndex} className="inline-block animate-fade-in text-stone-200">
            {ANNOUNCEMENT_MESSAGES[currentIndex]}
          </span>
        </div>

        {/* Right currency & language selectors on desktop */}
        <div className="hidden lg:flex items-center space-x-4 text-[11px] text-stone-300 font-medium">
          <a
            href="https://zalo.me/0904989326"
            target="_blank"
            rel="noreferrer"
            className="text-amber-300 hover:text-white font-bold transition-colors"
          >
            ZALO: 0904 989 326
          </a>
          <span className="opacity-30">|</span>
          <div className="flex items-center gap-1.5 cursor-pointer hover:text-white transition-colors">
            <IconGlobe className="w-3.5 h-3.5 text-stone-400" />
            <span>VIETNAMESE</span>
          </div>
        </div>

      </div>
    </div>
  );
};
