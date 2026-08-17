"use client";

import React from "react";
import Link from "next/link";

const CATEGORIES = [
  {
    title: "VEST NAM MAY ĐO",
    subtitle: "Bespoke & Sartorial Luxury",
    image: "/images/image_product.jpg",
    href: "/collections/vest-may-do",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-4",
    aspect: "aspect-[4/5]",
  },
  {
    title: "SUIT CƯỚI CHÚ RỂ",
    subtitle: "Tuxedo & Royal Wedding Suits",
    image: "/images/image_product_1.jpg",
    href: "/collections/suit-cuoi",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-4",
    aspect: "aspect-[4/5]",
  },
  {
    title: "ÁO SƠ MI MAY ĐO",
    subtitle: "100% Cotton Ai Cập Chống Nhăn",
    image: "/images/lookbook_1.jpg",
    href: "/collections/ao-so-mi",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-4",
    aspect: "aspect-[4/5]",
  },
  {
    title: "QUẦN ÂU NAM SARTORIAL",
    subtitle: "Cạp Gurkha & Xếp Ly Co Giãn",
    image: "/images/lookbook_2.jpg",
    href: "/collections/quan-au",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-6",
    aspect: "aspect-[16/9] md:aspect-[16/8]",
  },
  {
    title: "PHỤ KIỆN QUÝ ÔNG",
    subtitle: "Cà Vạt Lụa, Nơ & Khuy Măng Sét",
    image: "/images/lookbook_3.jpg",
    href: "/collections/phu-kien",
    colSpan: "col-span-12 md:col-span-12 lg:col-span-6",
    aspect: "aspect-[16/9] md:aspect-[16/8]",
  },
];

export const CategoryGrid: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal uppercase tracking-[0.12em] text-stone-900 font-heading">
            DANH MỤC MAY ĐO MB VEST
          </h2>
          <div className="w-12 h-0.5 bg-stone-900 mx-auto mt-3" />
        </div>

        {/* Grid of Categories */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {CATEGORIES.map((cat, idx) => (
            <div key={idx} className={`${cat.colSpan} relative group overflow-hidden bg-stone-200`}>
              <Link href={cat.href} className="block w-full h-full relative overflow-hidden">
                <div className={`${cat.aspect} w-full overflow-hidden`}>
                  <img
                    src={cat.image}
                    alt={cat.title}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300" />
                </div>

                {/* Content Overlay */}
                <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-8 text-white">
                  <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-amber-300 font-semibold mb-1">
                    {cat.subtitle}
                  </span>
                  <h3 className="text-lg md:text-xl font-normal uppercase tracking-wider text-white font-heading">
                    {cat.title}
                  </h3>
                  <div className="mt-3 flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-white/90 group-hover:text-amber-300 transition-colors">
                    <span>Xem dịch vụ</span>
                    <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
