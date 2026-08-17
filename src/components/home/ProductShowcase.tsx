"use client";

import React, { useState } from "react";
import { MOCK_PRODUCTS } from "../../data/mockData";
import { ProductCard, Button } from "../ui";

const TABS = ["TẤT CẢ", "VEST MAY ĐO", "SUIT CƯỚI", "ÁO SƠ MI", "QUẦN ÂU", "PHỤ KIỆN"];

export const ProductShowcase: React.FC = () => {
  const [activeTab, setActiveTab] = useState("TẤT CẢ");

  const filteredProducts =
    activeTab === "TẤT CẢ"
      ? MOCK_PRODUCTS
      : MOCK_PRODUCTS.filter((p) => p.category === activeTab);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-stone-500">
            BEST SELLER & BESPOKE TAILORING
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal uppercase tracking-[0.12em] text-stone-900 font-heading">
            SẢN PHẨM MAY ĐO NỔI BẬT
          </h2>
          <p className="text-xs sm:text-sm text-stone-500">
            Những thiết kế suit & vest được yêu thích nhất với chất liệu vải wool cao cấp và kỹ thuật may đo tinh xảo.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 md:gap-3 mb-12">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`text-xs uppercase tracking-[0.18em] font-bold px-4 py-2 transition-all border ${
                activeTab === tab
                  ? "bg-stone-950 text-white border-stone-950 shadow-xs"
                  : "bg-transparent text-stone-600 border-transparent hover:border-stone-300 hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Product Grid using shared ProductCard */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* View All CTA using shared Button */}
        <div className="text-center mt-14">
          <Button
            variant="outline"
            size="md"
            href="/collections/all"
          >
            XEM TẤT CẢ SẢN PHẨM ({MOCK_PRODUCTS.length}+)
          </Button>
        </div>
      </div>
    </section>
  );
};
