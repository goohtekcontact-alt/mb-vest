"use client";

import React from "react";
import { IconSparkles } from "../icons/Icons";
import { Button } from "../ui";

export const EditorialSection: React.FC = () => {
  return (
    <section 
      className="py-20 bg-cover bg-center overflow-hidden relative text-stone-900"
      style={{ backgroundImage: "url('/bacground_section/section_1.png')" }}
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Visual Composition with real photo */}
          <div className="lg:col-span-6 relative flex justify-center">
            <div className="relative z-10 w-full max-w-lg aspect-[3/4] rounded-lg overflow-hidden shadow-2xl border border-stone-200">
              <img
                src="/images/image_seciton.jpg"
                alt="Nghệ thuật may đo MB VEST"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Small floating badge (kept dark for contrast) */}
            <div className="absolute -bottom-6 -right-6 bg-stone-950 border border-stone-800 p-6 hidden sm:block shadow-xl max-w-xs z-20">
              <div className="flex items-center gap-3 mb-2">
                <IconSparkles className="w-5 h-5 text-amber-400" />
                <span className="text-xs uppercase tracking-[0.2em] font-bold text-white">
                  KỸ NGHỆ MAY ĐO THỦ CÔNG
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Từng đường kim mũi chỉ canh dựng và ráp phom đều được thợ may lành nghề trau chuốt tỉ mỉ.
              </p>
            </div>
          </div>

          {/* Right Text Story */}
          <div className="lg:col-span-6 space-y-6">
            <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-amber-600 block">
              TRIẾT LÝ MAY ĐO MB VEST
            </span>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-normal uppercase tracking-[0.08em] leading-snug font-heading text-stone-900">
              SỰ LỊCH LÃM & CHUẨN XÁC TỪNG ĐƯỜNG NÉT
            </h2>

            <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
              Tại <strong>Nhà may MB VEST</strong>, mỗi bộ suit không chỉ đơn thuần là trang phục, mà là biểu tượng của sự tự tin, phong thái và đẳng cấp quý ông.
            </p>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              MB VEST lựa chọn <strong className="text-stone-900">Linen và Linen pha cao cấp</strong> làm chất liệu chủ đạo. Mỗi tỷ lệ phối sợi mang lại độ thoáng, độ đứng phom và sắc thái bề mặt khác nhau, phù hợp từng nhu cầu sử dụng.
            </p>

            <div className="space-y-4 py-1">
              <h3 className="text-sm font-semibold text-stone-900">
                Linen nào phù hợp để may vest?
              </h3>
              <ul className="space-y-3.5 text-xs text-stone-700 sm:text-sm">
              {[
                {
                  name: "100% Linen",
                  detail: "mát, thoáng và nhẹ, lên dáng tự nhiên; nét đặc trưng là dễ tạo nếp nhăn khi mặc.",
                },
                {
                  name: "Linen + Wool",
                  detail: "đứng phom, sang hơn và ít nhăn hơn Linen thuần; phù hợp vest may đo lịch sự.",
                },
                {
                  name: "Linen + Silk",
                  detail: "bề mặt mềm, có độ bóng nhẹ và cảm giác cao cấp; cần kỹ thuật xử lý cẩn thận khi may.",
                },
                {
                  name: "Linen + Cotton",
                  detail: "mềm và thoải mái, phù hợp vest casual hoặc summer suit.",
                },
              ].map((fabric) => (
                <li key={fabric.name} className="flex items-start gap-2.5 leading-relaxed">
                  <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rotate-45 bg-amber-500" />
                  <span>
                    <strong className="font-semibold text-stone-900">{fabric.name}:</strong>{" "}
                    {fabric.detail}
                  </span>
                </li>
              ))}
              </ul>
            </div>

            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              <strong>Mr. Bình</strong> và đội ngũ MB VEST tư vấn định lượng vải, màu sắc và kiểu dệt phù hợp với nhu cầu sử dụng trước khi dựng phom thủ công theo vóc dáng từng khách hàng.
            </p>

            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <Button
                variant="primary"
                size="md"
                href="https://zalo.me/0904989326"
                className="shadow-lg"
              >
                ĐẶT HẸN VỚI MR. BÌNH
              </Button>
              <Button
                variant="outline"
                size="md"
                href="https://www.google.com/maps/place/Nhà+may+MB+VEST/@20.7240575,105.8827778,152m/data=!3m1!1e3!4m6!3m5!1s0x3135c91dd951f101:0x78221c9f5e6cb5be!8m2!3d20.7240734!4d105.8824261!16s%2Fg%2F11whfs0_cr"
                className="border-stone-900 text-stone-900 hover:bg-stone-900 hover:text-white"
              >
                XEM BẢN ĐỒ NHÀ MAY
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
