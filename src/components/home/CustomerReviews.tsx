"use client";

import React from "react";
import { IconCheck, IconStar } from "../icons/Icons";

const REVIEWS = [
  {
    name: "Nguyễn Hoàng Nam",
    location: "Hà Nội",
    product: "Bộ Suit Cưới Tuxedo Ve Lụa",
    comment: "Mr. Bình lấy số đo rất kỹ và tư vấn kiểu ve áo cực kỳ hợp dáng người mình. Ngày cưới mặc bộ vest ai cũng khen sang trọng và đứng phom.",
    rating: 5,
    verified: true,
  },
  {
    name: "Trần Minh Đức",
    location: "Cầu Giấy, Hà Nội",
    product: "Vest Doanh Nhân Wool Ý MB-01",
    comment: "Đã may 2 bộ tại MB VEST cho công việc tiếp khách doanh nghiệp. Vải Wool Ý nhẹ, thoáng, đường may thủ công sắc sảo từng chi tiết.",
    rating: 5,
    verified: true,
  },
  {
    name: "Lê Quang Hải",
    location: "Hoàn Kiếm, Hà Nội",
    product: "Áo Sơ Mi Cotton Ai Cập & Quần Gurkha",
    comment: "Phom quần Gurkha xếp ly lên dáng rất sartorial cổ điển. Dịch vụ chỉnh sửa phom dáng trọn đời khiến mình hoàn toàn yên tâm gắn bó lâu dài.",
    rating: 5,
    verified: true,
  },
];

export const CustomerReviews: React.FC = () => {
  return (
    <section className="py-16 md:py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-stone-500">
            TRẢI NGHIỆM KHÁCH HÀNG
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal uppercase tracking-[0.12em] text-stone-900 font-heading">
            ĐÁNH GIÁ TỪ QUÝ KHÁCH HÀNG
          </h2>
          <div className="flex items-center justify-center gap-1 text-amber-500 pt-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <IconStar key={i} className="w-4 h-4 text-amber-400" />
            ))}
            <span className="text-xs text-stone-700 font-bold ml-2">4.9/5 hài lòng tuyệt đối</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {REVIEWS.map((rev, idx) => (
            <div
              key={idx}
              className="bg-white p-6 sm:p-8 border border-stone-200/80 shadow-xs flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, i) => (
                    <IconStar key={i} className="w-3.5 h-3.5" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-stone-700 leading-relaxed italic">
                  &ldquo;{rev.comment}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-bold text-stone-900">{rev.name}</span>
                    {rev.verified && (
                      <span className="text-emerald-600 flex items-center" title="Khách hàng đã may đo">
                        <IconCheck className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-stone-400">{rev.location}</span>
                </div>
                <span className="text-[10px] bg-stone-100 text-stone-700 font-semibold px-2 py-1 rounded max-w-[150px] truncate">
                  {rev.product}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
