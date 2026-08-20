"use client";

import React from "react";
import Link from "next/link";
import { NavItem } from "../../types";
import { IconScissors, IconChevronRight } from "../icons/Icons";

interface MegaMenuProps {
  item: NavItem;
  isOpen: boolean;
  onClose: () => void;
}

export const MegaMenu: React.FC<MegaMenuProps> = ({ item, isOpen, onClose }) => {
  if (!isOpen || !item.children || item.children.length === 0) return null;

  return (
    <div
      className="mega-menu-dropdown absolute top-full left-0 w-full bg-white text-stone-900 border-b border-stone-200 shadow-xl transition-all duration-300 z-40 animate-slide-down"
      onMouseLeave={onClose}
    >
      <div className="max-w-7xl mx-auto px-8 py-10">
        <div className="grid grid-cols-12 gap-8">
          {/* Subcategory columns */}
          <div className="col-span-8 grid grid-cols-2 gap-8 border-r border-stone-100 pr-8">
            {item.children.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-stone-400">
                  {section.categoryTitle}
                </h4>
                <ul className="space-y-2.5">
                  {section.items.map((subItem, sIdx) => (
                    <li key={sIdx}>
                      <Link
                        href={subItem.href}
                        onClick={onClose}
                        className="group flex items-center justify-between text-sm text-stone-700 hover:text-black font-medium transition-colors py-1"
                      >
                        <span className="group-hover:translate-x-1.5 transition-transform duration-200">
                          {subItem.title}
                        </span>
                        {subItem.badge && (
                          <span
                            className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-stone-900 text-white"
                          >
                            {subItem.badge}
                          </span>
                        )}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Featured Visual Spotlight in Mega Menu */}
          <div className="col-span-4 pl-4 flex flex-col justify-between">
            <Link href={item.href} onClick={onClose} className="group relative overflow-hidden rounded bg-stone-100 aspect-[16/10] cursor-pointer block">
              <img
                src={
                  item.title.includes("VEST") || item.title.includes("SUIT") || item.title.includes("DỊCH VỤ")
                    ? "/images/pruducts/xanh_navy.jpg"
                    : "/images/pruducts/ke_soc_xam.png"
                }
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6 text-white">
                <span className="text-[10px] tracking-[0.25em] uppercase text-amber-300 font-semibold mb-1">
                  MB VEST BESPOKE
                </span>
                <h5 className="text-base font-bold tracking-wider uppercase mb-2">
                  {item.title} CAO CẤP
                </h5>
                <span className="text-xs uppercase tracking-widest underline underline-offset-4 font-semibold group-hover:text-amber-300 transition-colors flex items-center gap-1">
                  <span>Khám phá dịch vụ</span>
                  <IconChevronRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>

            <div className="mt-4 p-3 bg-stone-50 border border-stone-200/60 rounded flex items-center justify-between text-xs text-stone-700">
              <div className="flex items-center gap-2">
                <IconScissors className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <span className="font-medium">Chỉnh sửa phom dáng miễn phí trọn đời</span>
              </div>
              <Link href="/pages/bao-hanh-tron-doi" onClick={onClose} className="text-[11px] font-semibold text-black underline cursor-pointer">
                Chi tiết
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
