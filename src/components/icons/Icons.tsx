"use client";

import React from "react";
import {
  FiSearch,
  FiShoppingBag,
  FiUser,
  FiHeart,
  FiMenu,
  FiX,
  FiChevronDown,
  FiChevronRight,
  FiChevronUp,
  FiTruck,
  FiShield,
  FiRefreshCw,
  FiPhone,
  FiMapPin,
  FiMail,
  FiMinus,
  FiPlus,
  FiTrash2,
  FiArrowUp,
  FiCheck,
  FiGlobe,
  FiGift,
  FiScissors,
} from "react-icons/fi";
import {
  HiOutlineSparkles,
  HiOutlineMegaphone,
} from "react-icons/hi2";
import {
  RiStore2Line,
  RiStarFill,
  RiChat3Line,
} from "react-icons/ri";
import {
  SiZalo,
} from "react-icons/si";

export const IconSearch = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiSearch className={className} />
);

export const IconCart = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiShoppingBag className={className} />
);

export const IconUser = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiUser className={className} />
);

export const IconHeart = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiHeart className={className} />
);

export const IconMenu = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiMenu className={className} />
);

export const IconClose = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiX className={className} />
);

export const IconChevronDown = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiChevronDown className={className} />
);

export const IconChevronRight = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiChevronRight className={className} />
);

export const IconChevronUp = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiChevronUp className={className} />
);

export const IconTruck = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiTruck className={className} />
);

export const IconShieldCheck = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiShield className={className} />
);

export const IconRefreshCw = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiRefreshCw className={className} />
);

export const IconSparkles = ({ className = "w-5 h-5" }: { className?: string }) => (
  <HiOutlineSparkles className={className} />
);

export const IconMegaphone = ({ className = "w-4 h-4" }: { className?: string }) => (
  <HiOutlineMegaphone className={className} />
);

export const IconPhone = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiPhone className={className} />
);

export const IconMapPin = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiMapPin className={className} />
);

export const IconStore = ({ className = "w-4 h-4" }: { className?: string }) => (
  <RiStore2Line className={className} />
);

export const IconGlobe = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiGlobe className={className} />
);

export const IconMail = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiMail className={className} />
);

export const IconMinus = ({ className = "w-3 h-3" }: { className?: string }) => (
  <FiMinus className={className} />
);

export const IconPlus = ({ className = "w-3 h-3" }: { className?: string }) => (
  <FiPlus className={className} />
);

export const IconTrash = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiTrash2 className={className} />
);

export const IconArrowUp = ({ className = "w-5 h-5" }: { className?: string }) => (
  <FiArrowUp className={className} />
);

export const IconCheck = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiCheck className={className} />
);

export const IconStar = ({ className = "w-4 h-4" }: { className?: string }) => (
  <RiStarFill className={className} />
);

export const IconGift = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiGift className={className} />
);

export const IconScissors = ({ className = "w-4 h-4" }: { className?: string }) => (
  <FiScissors className={className} />
);

export const IconZalo = ({ className = "w-4 h-4" }: { className?: string }) => (
  <SiZalo className={className} />
);

export const IconChat = ({ className = "w-4 h-4" }: { className?: string }) => (
  <RiChat3Line className={className} />
);
