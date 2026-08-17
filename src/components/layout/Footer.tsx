"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  IconPhone,
  IconMail,
  IconMapPin,
  IconShieldCheck,
  IconTruck,
  IconRefreshCw,
  IconArrowUp,
  IconCheck,
  IconChat,
} from "../icons/Icons";
import { Button, Input } from "../ui";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail("");
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="site-footer bg-stone-950 text-white pt-14 pb-12 border-t border-stone-800">
      {/* Brand Value Propositions Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 border-b border-stone-800">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          <div className="flex items-center gap-3.5 text-left justify-start p-3.5 sm:p-0 rounded-lg bg-stone-900/50 sm:bg-transparent border border-stone-800/80 sm:border-0">
            <div className="w-11 h-11 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 flex-shrink-0">
              <IconShieldCheck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                MAY ĐO CHUẨN PHOM
              </h4>
              <p className="text-[11px] sm:text-xs text-stone-400 mt-0.5 leading-snug">Tôn dáng & che khuyết điểm hoàn hảo</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-left justify-start p-3.5 sm:p-0 rounded-lg bg-stone-900/50 sm:bg-transparent border border-stone-800/80 sm:border-0">
            <div className="w-11 h-11 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 flex-shrink-0">
              <IconRefreshCw className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                BẢO HÀNH TRỌN ĐỜI
              </h4>
              <p className="text-[11px] sm:text-xs text-stone-400 mt-0.5 leading-snug">Chỉnh sửa phom dáng miễn phí trọn đời</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-left justify-start p-3.5 sm:p-0 rounded-lg bg-stone-900/50 sm:bg-transparent border border-stone-800/80 sm:border-0">
            <div className="w-11 h-11 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 flex-shrink-0">
              <IconTruck className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                GIAO HÀNG TẬN NƠI
              </h4>
              <p className="text-[11px] sm:text-xs text-stone-400 mt-0.5 leading-snug">Miễn phí giao hàng toàn quốc</p>
            </div>
          </div>

          <div className="flex items-center gap-3.5 text-left justify-start p-3.5 sm:p-0 rounded-lg bg-stone-900/50 sm:bg-transparent border border-stone-800/80 sm:border-0">
            <div className="w-11 h-11 rounded-full bg-stone-900 border border-stone-800 flex items-center justify-center text-amber-400 flex-shrink-0">
              <IconPhone className="w-5 h-5" />
            </div>
            <div className="text-left">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">
                MR. BÌNH: 0904 989 326
              </h4>
              <p className="text-[11px] sm:text-xs text-stone-400 mt-0.5 leading-snug">Tư vấn chọn vải & may đo tận tình</p>
            </div>
          </div>
        </div>
      </div>

      {/* Newsletter / Booking Consultation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-stone-800">
        <div className="max-w-2xl mx-auto text-center space-y-4">
          <span className="text-[11px] uppercase tracking-[0.25em] font-bold text-amber-400">
            ĐẶT LỊCH HẸN MAY ĐO
          </span>
          <h3 className="text-xl md:text-2xl font-normal tracking-[0.12em] uppercase text-white font-heading">
            ĐĂNG KÝ TƯ VẤN MAY ĐO MB VEST
          </h3>
          <p className="text-xs md:text-sm text-stone-400">
            Để lại email hoặc số điện thoại để nhận Voucher ưu đãi và tư vấn mẫu vải may suit phù hợp nhất.
          </p>

          {isSubscribed ? (
            <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 text-xs font-semibold rounded flex items-center justify-center gap-2">
              <IconCheck className="w-4 h-4 text-emerald-400" />
              <span>Cảm ơn bạn! Mr. Bình (MB VEST) sẽ liên hệ tư vấn trong thời gian sớm nhất.</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex max-w-md mx-auto gap-2 pt-2 items-center">
              <div className="flex-1">
                <Input
                  type="text"
                  required
                  placeholder="Nhập email hoặc SĐT của bạn..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-stone-900 border-stone-700 text-white placeholder-stone-500 focus:border-white"
                />
              </div>
              <Button
                type="submit"
                variant="secondary"
                size="md"
                className="h-[46px] bg-white hover:bg-stone-200 text-black flex-shrink-0"
              >
                GỬI YÊU CẦU
              </Button>
            </form>
          )}
        </div>
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Col 1: About MB VEST */}
          <div className="space-y-4">
            <div className="flex flex-col">
              <span className="text-xl font-normal tracking-[0.25em] uppercase text-white font-heading">
                NHÀ MAY MB VEST
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-stone-400 font-medium">
                BESPOKE TAILORING • HÀ NỘI
              </span>
            </div>
            <p className="text-xs text-stone-400 leading-relaxed">
              Nhà may MB VEST chuyên may đo các dòng Vest cưới, Suit doanh nhân, Áo sơ mi và Quần âu cao cấp. Với kỹ thuật cắt may thủ công tỉ mỉ, chúng tôi cam kết mang lại sự tự tin, lịch lãm và chuẩn mực cho phái mạnh.
            </p>
            <div className="pt-2 text-xs text-stone-400 space-y-1">
              <p>Phụ trách may đo: <strong>Mr. Bình</strong></p>
              <p>Dịch vụ may đo tận nơi theo yêu cầu của quý khách</p>
            </div>
          </div>

          {/* Col 2: Customer Support & Tailoring Services */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white border-b border-stone-800 pb-2">
              DỊCH VỤ MAY ĐO
            </h4>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link href="/collections/vest-may-do" className="hover:text-white transition-colors">
                  May đo Suit & Vest nam cao cấp
                </Link>
              </li>
              <li>
                <Link href="/collections/suit-cuoi" className="hover:text-white transition-colors">
                  May đo Vest cưới chú rể Tuxedo
                </Link>
              </li>
              <li>
                <Link href="/collections/ao-so-mi" className="hover:text-white transition-colors">
                  May đo áo sơ mi vải Cotton Ai Cập
                </Link>
              </li>
              <li>
                <Link href="/collections/quan-au" className="hover:text-white transition-colors">
                  May đo quần âu cạp Gurkha, xếp ly
                </Link>
              </li>
              <li>
                <Link href="/pages/bao-hanh-tron-doi" className="hover:text-white transition-colors">
                  Chính sách chỉnh sửa miễn phí trọn đời
                </Link>
              </li>
              <li>
                <Link href="/pages/huong-dan-lay-so-do" className="hover:text-white transition-colors">
                  Hướng dẫn tự lấy số đo online
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Address & Google Maps Location */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white border-b border-stone-800 pb-2">
              ĐỊA CHỈ NHÀ MAY
            </h4>
            <div className="space-y-3 text-xs text-stone-400">
              <div className="space-y-1.5">
                <span className="font-semibold text-stone-200 block">Nhà may MB VEST:</span>
                <p className="text-[11px] text-stone-300">
                  Nhà may MB VEST, Hà Nội, Việt Nam
                </p>
                <div className="w-full aspect-[4/3] rounded overflow-hidden border border-stone-800 mt-2 shadow-md">
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d807.7973294685968!2d105.8827778!3d20.7240575!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135c91dd951f101%3A0x78221c9f5e6cb5be!2sNh%C3%A0%20may%20MB%20VEST!5e1!3m2!1sen!2s!4v1786956301611!5m2!1sen!2s"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    title="Bản đồ vị trí Nhà may MB VEST"
                    className="w-full h-full"
                  />
                </div>
                <a
                  href="https://www.google.com/maps/place/Nhà+may+MB+VEST/@20.7240575,105.8827778,152m/data=!3m1!1e3!4m6!3m5!1s0x3135c91dd951f101:0x78221c9f5e6cb5be!8m2!3d20.7240734!4d105.8824261!16s%2Fg%2F11whfs0_cr"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-amber-400 hover:text-amber-300 font-semibold underline underline-offset-2 pt-1"
                >
                  <IconMapPin className="w-3.5 h-3.5" />
                  <span>Xem chi tiết trên Google Maps →</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Contact Mr. Binh & Zalo */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase tracking-[0.2em] font-bold text-white border-b border-stone-800 pb-2">
              LIÊN HỆ TRỰC TIẾP
            </h4>
            <div className="space-y-3 text-xs text-stone-400">
              <div className="flex items-center gap-2.5">
                <IconPhone className="w-4 h-4 text-stone-300 flex-shrink-0" />
                <span>SĐT mua hàng: <a href="tel:0904989326" className="text-white font-medium hover:underline">0904 989 326 (Mr. Bình)</a></span>
              </div>
              <div className="flex items-center gap-2.5">
                <IconPhone className="w-4 h-4 text-stone-300 flex-shrink-0" />
                <span>Góp ý - Ý kiến: <a href="tel:0904989326" className="text-white font-medium hover:underline">0904 989 326 (Mr. Bình)</a></span>
              </div>
              <div className="flex items-center gap-2.5">
                <IconChat className="w-4 h-4 text-stone-300 flex-shrink-0" />
                <span>Zalo tư vấn: <a href="https://zalo.me/0904989326" target="_blank" rel="noreferrer" className="text-white font-medium hover:underline">0904 989 326 (Mr. Bình)</a></span>
              </div>
              <div className="flex items-center gap-2.5">
                <IconMail className="w-4 h-4 text-stone-300 flex-shrink-0" />
                <span>Email: mbvest.tailor@gmail.com</span>
              </div>
            </div>

            {/* Quick Zalo Chat Button */}
            <div className="pt-2">
              <a
                href="https://zalo.me/0904989326"
                target="_blank"
                rel="noreferrer"
                className="w-full bg-stone-900 hover:bg-white hover:text-stone-950 text-white border border-stone-700 text-xs font-medium uppercase tracking-[0.14em] py-2.5 px-4 rounded transition-all duration-200 flex items-center justify-center gap-2"
              >
                <IconChat className="w-4 h-4" />
                <span>Nhắn tin tư vấn với Mr. Bình</span>
              </a>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 border-t border-stone-900 flex flex-col md:flex-row items-center justify-between text-xs text-stone-400 gap-4">
        <p>© 2026 NHÀ MAY MB VEST. TẤT CẢ CÁC QUYỀN ĐƯỢC BẢO LƯU.</p>
        <div className="flex items-center space-x-6 text-[11px]">
          <a
            href="https://www.google.com/maps/place/Nhà+may+MB+VEST/@20.7240575,105.8827778,152m/data=!3m1!1e3!4m6!3m5!1s0x3135c91dd951f101:0x78221c9f5e6cb5be!8m2!3d20.7240734!4d105.8824261!16s%2Fg%2F11whfs0_cr"
            target="_blank"
            rel="noreferrer"
            className="hover:text-amber-300 transition-colors"
          >
            Google Maps MB VEST
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="flex items-center gap-1.5 text-stone-300 hover:text-white transition-colors"
          >
            <span>Lên đầu trang</span>
            <IconArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Mobile Sticky Quick Action Float Bar (Minimalist Icon Bar) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-stone-950/95 backdrop-blur-md border-t border-stone-800/80 py-3.5 px-3 flex items-center justify-around text-white shadow-2xl divide-x divide-stone-800/80">
        <a
          href="tel:0904989326"
          aria-label="Gọi Mr. Bình: 0904 989 326"
          className="group flex-1 flex items-center justify-center py-1 text-stone-300 hover:text-white transition-colors"
        >
          <IconPhone className="w-6 h-6 text-white group-hover:scale-115 transition-transform" />
        </a>
        <a
          href="https://zalo.me/0904989326"
          target="_blank"
          rel="noreferrer"
          aria-label="Nhắn tin Zalo với Mr. Bình"
          className="group flex-1 flex items-center justify-center py-1 text-stone-300 hover:text-white transition-colors"
        >
          <IconChat className="w-6 h-6 text-white group-hover:scale-115 transition-transform" />
        </a>
        <a
          href="https://www.google.com/maps/place/Nhà+may+MB+VEST/@20.7240575,105.8827778,152m/data=!3m1!1e3!4m6!3m5!1s0x3135c91dd951f101:0x78221c9f5e6cb5be!8m2!3d20.7240734!4d105.8824261!16s%2Fg%2F11whfs0_cr"
          target="_blank"
          rel="noreferrer"
          aria-label="Chỉ đường đến Nhà may MB VEST"
          className="group flex-1 flex items-center justify-center py-1 text-stone-300 hover:text-white transition-colors"
        >
          <IconMapPin className="w-6 h-6 text-white group-hover:scale-115 transition-transform" />
        </a>
      </div>
    </footer>
  );
};
