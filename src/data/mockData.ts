import { NavItem, Product } from "../types";

export const NAVIGATION_ITEMS: NavItem[] = [
  {
    title: "VEST MAY ĐO",
    href: "/collections/vest-may-do",
    badge: "Bespoke",
    children: [
      {
        categoryTitle: "DÒNG SUIT & VEST NAM",
        items: [
          { title: "Vest Doanh Nhân Classic Navy & Royal Blue", href: "/collections/vest-doanh-nhan", badge: "Bán chạy" },
          { title: "Suit 3 Mảnh Plum Burgundy Sartorial", href: "/collections/suit-3-manh", badge: "Mới" },
          { title: "Suit 2 Hàng Khuy Double-Breasted", href: "/collections/suit-double-breasted" },
          { title: "Vest Tuxedo Dự Tiệc & Sự Kiện", href: "/collections/vest-tuxedo", badge: "Luxury" },
          { title: "Dịch Vụ Đo May Tận Nơi", href: "/pages/dich-vu-may-do-tan-noi", badge: "VIP" },
        ],
      },
      {
        categoryTitle: "CHẤT LIỆU VẢI CAO CẤP",
        items: [
          { title: "Vải Wool Ý 100% (Super 130s-150s)", href: "/collections/vai-wool-y" },
          { title: "Vải Wool Anh Quốc Cao Cấp", href: "/collections/vai-wool-anh" },
          { title: "Vải Linen & Cotton Mùa Hè", href: "/collections/vai-linen" },
          { title: "Vải Cashmere Pha Wool Thu Đông", href: "/collections/vai-cashmere" },
        ],
      },
    ],
  },
  {
    title: "SUIT CƯỚI",
    href: "/collections/suit-cuoi",
    children: [
      {
        categoryTitle: "BỘ SƯU TẬP VEST CƯỚI",
        items: [
          { title: "Vest Cưới Chú Rể Hoàng Gia Tuxedo", href: "/collections/vest-cuoi-tuxedo", badge: "Trending" },
          { title: "Suit Cưới Tone Trắng / Be Sang Trọng", href: "/collections/suit-cuoi-trang" },
          { title: "Vest Cưới Tone Xanh Navy & Đen Classic", href: "/collections/vest-cuoi-classic" },
          { title: "Vest Đồng Phục Phù Rể / Bố Chú Rể", href: "/collections/vest-phu-re" },
        ],
      },
      {
        categoryTitle: "ƯU ĐÃI ĐẶT MAY CƯỚI",
        items: [
          { title: "Tặng Sơ Mi & Caravat Lụa Khi May Suit Cưới", href: "/pages/combo-cuoi", badge: "Quà tặng" },
          { title: "Chỉnh Sửa Phom Dáng Miễn Phí Trọn Đời", href: "/pages/bao-hanh-tron-doi" },
        ],
      },
    ],
  },
  {
    title: "ÁO SƠ MI",
    href: "/collections/ao-so-mi",
    children: [
      {
        categoryTitle: "ÁO SƠ MI MAY ĐO",
        items: [
          { title: "Sơ Mi Trắng Cotton Ai Cập 100%", href: "/collections/so-mi-trang", badge: "Khuyên dùng" },
          { title: "Sơ Mi Chống Nhăn Cao Cấp (Non-Iron)", href: "/collections/so-mi-non-iron" },
          { title: "Sơ Mi Cổ Cắt Rộng Cutaway / Spread", href: "/collections/so-mi-cutaway" },
          { title: "Sơ Mi Khuy Măng Sét French Cuff", href: "/collections/so-mi-french-cuff" },
        ],
      },
    ],
  },
  {
    title: "QUẦN ÂU",
    href: "/collections/quan-au",
    children: [
      {
        categoryTitle: "QUẦN ÂU NAM MAY ĐO",
        items: [
          { title: "Quần Âu Gurkha Cạp Cao Tinh Tế", href: "/collections/quan-gurkha", badge: "Hot" },
          { title: "Quần Âu Slim Fit Wool Ý Co Giãn", href: "/collections/quan-au-slim-fit" },
          { title: "Quần Âu 1 Ly / 2 Ly Cổ Điển", href: "/collections/quan-au-xep-ly" },
          { title: "Quần Âu Kẻ Sọc Sartorial", href: "/collections/quan-au-ke-soc" },
        ],
      },
    ],
  },
  {
    title: "PHỤ KIỆN",
    href: "/collections/phu-kien",
    children: [
      {
        categoryTitle: "PHỤ KIỆN QUÝ ÔNG",
        items: [
          { title: "Cà Vạt Lụa Tơ Tằm Tự Nhiên", href: "/collections/ca-vat-lua" },
          { title: "Nơ Đeo Cổ Tuxedo Dự Tiệc", href: "/collections/no-deo-co" },
          { title: "Khăn Cài Túi Áo Vest (Pocket Square)", href: "/collections/pocket-square" },
          { title: "Khuy Măng Sét Cao Cấp (Cufflinks)", href: "/collections/khuy-mang-set" },
          { title: "Kẹp Cà Vạt & Ghim Cài Áo Vest", href: "/collections/kep-ca-vat" },
        ],
      },
    ],
  },
  {
    title: "-50% OUTLET",
    href: "/collections/outlet-sale",
    isSale: true,
    badge: "Sale -50%",
  },
  {
    title: "VỀ NHÀ MAY",
    href: "/pages/about-us",
  },
];

export const MOCK_PRODUCTS: Product[] = [
  {
    id: "mb-01",
    name: "Bộ Vest Doanh Nhân Royal Blue May Đo MB VEST",
    category: "VEST MAY ĐO",
    price: 4350000,
    originalPrice: 5300000,
    image: "/images/image_product_3.jpg",
    hoverImage: "/images/image_product_4.jpg",
    colors: ["#1d4ed8", "#1e3a8a", "#1c1c1c"],
    tag: "ROYAL BLUE BESPOKE",
    isNew: true,
    rating: 5.0,
    reviewCount: 184,
  },
  {
    id: "mb-02",
    name: "Bộ Suit 3 Mảnh Plum Burgundy Sartorial Luxury MB VEST",
    category: "VEST MAY ĐO",
    price: 4650000,
    originalPrice: 5600000,
    image: "/images/image_product_4.jpg",
    hoverImage: "/images/image_product_3.jpg",
    colors: ["#6b3a52", "#4a2838"],
    tag: "SUIT 3 MẢNH VIP",
    isNew: true,
    rating: 5.0,
    reviewCount: 142,
  },
  {
    id: "mb-03",
    name: "Bộ Suit Cưới Tuxedo Ve Lụa Sang Trọng MB VEST (Black & Navy)",
    category: "SUIT CƯỚI",
    price: 4500000,
    originalPrice: 5500000,
    image: "/images/image_product_1.jpg",
    hoverImage: "/images/image_product_2.jpg",
    colors: ["#0a0a0a", "#0f1e36"],
    tag: "SUIT CƯỚI HOT",
    rating: 5.0,
    reviewCount: 245,
  },
  {
    id: "mb-04",
    name: "Bộ Vest Nâu Cổ Điển 6 Khuy Double-Breasted MB VEST",
    category: "VEST MAY ĐO",
    price: 4250000,
    originalPrice: 5200000,
    image: "/images/image_product_2.jpg",
    hoverImage: "/images/image_product_1.jpg",
    colors: ["#3e2723", "#1a202c"],
    tag: "DOUBLE BREASTED",
    rating: 5.0,
    reviewCount: 96,
  },
  {
    id: "mb-05",
    name: "Áo Sơ Mi Nam May Đo Cotton Ai Cập 100% Chống Nhăn MB VEST",
    category: "ÁO SƠ MI",
    price: 650000,
    originalPrice: 850000,
    image: "/images/lookbook_1.jpg",
    hoverImage: "/images/lookbook_2.jpg",
    colors: ["#ffffff", "#e2e8f0", "#ebf8ff"],
    tag: "BEST SELLER",
    rating: 4.9,
    reviewCount: 312,
  },
  {
    id: "mb-06",
    name: "Quần Âu Nam Cạp Gurkha Xếp Ly Wool Co Giãn MB VEST",
    category: "QUẦN ÂU",
    price: 850000,
    originalPrice: 1100000,
    image: "/images/lookbook_2.jpg",
    hoverImage: "/images/lookbook_3.jpg",
    colors: ["#1a1a1a", "#4a5568", "#718096"],
    tag: "-23%",
    isSale: true,
    rating: 4.8,
    reviewCount: 124,
  },
  {
    id: "mb-07",
    name: "Set Cà Vạt Lụa Tơ Tằm & Khăn Cài Túi Cao Cấp MB VEST",
    category: "PHỤ KIỆN",
    price: 350000,
    originalPrice: 450000,
    image: "/images/lookbook_3.jpg",
    hoverImage: "/images/lookbook_4.jpg",
    colors: ["#9b2c2c", "#2c5282", "#1a202c"],
    tag: "GIFT SET",
    rating: 4.9,
    reviewCount: 78,
  },
  {
    id: "mb-08",
    name: "Khuy Măng Sét Khắc Vân Kim Cương Mạ Vàng MB VEST",
    category: "PHỤ KIỆN",
    price: 490000,
    originalPrice: 650000,
    image: "/images/lookbook_4.jpg",
    hoverImage: "/images/image_product.jpg",
    colors: ["#ecc94b", "#e2e8f0"],
    tag: "LUXURY",
    rating: 5.0,
    reviewCount: 54,
  },
];

export const ANNOUNCEMENT_MESSAGES = [
  "NHÀ MAY MB VEST - MAY ĐO SUIT & VEST NAM CAO CẤP TẠI HÀ NỘI",
  "HOTLINE / ZALO: 0904 989 326 (MR. BÌNH) - TƯ VẤN MAY ĐO TẬN TÂM",
  "BẢO HÀNH & CHỈNH SỬA PHOM DÁNG MIỄN PHÍ TRỌN ĐỜI TRANG PHỤC",
  "ĐẶT LỊCH MAY ĐO ONLINE - TẶNG NGAY SƠ MI & CÀ VẠT LỤA CAO CẤP",
];

export const STORE_LOCATIONS = [
  {
    city: "Hà Nội",
    stores: [
      {
        name: "Nhà may MB VEST",
        address: "Nhà may MB VEST, Hà Nội",
        phone: "0904 989 326 (Mr. Bình)",
        mapUrl: "https://www.google.com/maps/place/Nhà+may+MB+VEST/@20.7240575,105.8827778,152m/data=!3m1!1e3!4m6!3m5!1s0x3135c91dd951f101:0x78221c9f5e6cb5be!8m2!3d20.7240734!4d105.8824261!16s%2Fg%2F11whfs0_cr",
      },
    ],
  },
];
