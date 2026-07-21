/**
 * CONTENT CONFIG
 * ─────────────────────────────────────────────────────────────────
 * Semua konten halaman dikelola di sini.
 * Ganti teks, data, dan gambar tanpa menyentuh komponen.
 */

import type {
  HeroContent,
  PromoContent,
  MenuContent,
  BranchContent,
  LocationContent,
  FacilityContent,
  AdvantageContent,
  AboutContent,
  FAQContent,
  CTAContent,
  FooterContent,
} from "@/types";

// ── HERO ─────────────────────────────────────────────────────────
export const HERO_CONTENT: HeroContent = {
  eyebrow:     "Restoran Spesialis Iga Penyet",
  headline:    "WARUNG LEKO",
  subheadline: "Grand Wisata, Bekasi",
  description: "Citarasa iga empuk legendaris · Sambal penyet ulek segar dadakan · 100% Halal & Higienis",
  badge:       "4.5 ⭐ (1.046+ Ulasan Google)",
  cta: {
    primary:   "Tanya via WhatsApp",
    secondary: "Lihat Menu Andalan",
  },
  totalFrames: 101,
  frameDir:    "/frame-leko-parallax",
  frameName:   "frame_",
  slides: [
    {
      id: "slide-iga-penyet",
      headline: "Iga Penyet Legendaris",
      description: "Daging iga premium pilihan yang digoreng gurih empuk, disajikan di atas cobek dengan sambal penyet ulek dadakan yang kaya rasa."
    },
    {
      id: "slide-sop-iga",
      headline: "Sop Iga Kaya Rempah",
      description: "Kuah sup hangat beraroma pala dan cengkeh yang pekat, dipadukan dengan potongan iga sapi tebal yang empuk lepas dari tulang."
    },
    {
      id: "slide-asem-asem",
      headline: "Asem-asem Iga Segar",
      description: "Paduan rasa asam, pedas, dan gurih berkat belimbing wuluh segar, tomat hijau, dan cabai rawit utuh. Sangat disukai oleh para reviewer."
    },
    {
      id: "slide-gurame-sambal",
      headline: "Gurame Sambal Bawang Merah",
      description: "Ikan gurame segar digoreng renyah garing, disajikan dengan lumuran sambal bawang merah iris khas yang wangi dan pedas segar."
    }
  ]
};

// ── PROMO ────────────────────────────────────────────────────────
export const PROMO_CONTENT: PromoContent = {
  eyebrow: "Penawaran Spesial",
  headline: "Promo Makan Hemat",
  subheadline: "Nikmati momen bersantap bersama keluarga dengan promo menarik khusus di cabang Grand Wisata.",
  note: "*Syarat & Ketentuan Berlaku. Berlaku khusus Dine-in & Takeaway.",
  groups: [
    {
      id:    "family",
      title: "Paket Keluarga Rame-Rame",
      items: [
        "Diskon 10% untuk pemesanan minimal Rp 350.000 (tidak termasuk pajak)",
        "Gratis Es Cendol Kopyor untuk minimal 4 orang dalam 1 meja",
        "Free refill lalapan segar & sambal sepuasnya",
      ],
    },
    {
      id:    "weekday",
      title: "Happy Hour Weekday (Senin - Jumat, 14.00 - 17.00)",
      items: [
        "Paket Nasi Goreng Iga + Es Lemon Tea hanya Rp 55.000 nett",
        "Beli 2 Menu Utama apa saja, dapatkan Free Es Teh Manis / Teh Hangat",
      ],
    },
    {
      id:    "vip-promo",
      title: "Reservasi Ruang VIP",
      items: [
        "Free penggunaan Ruang VIP AC (kapasitas hingga 20 orang) untuk minimum transaksi Rp 800.000",
        "Free fasilitas screen projector & sound system standar",
      ],
    },
  ],
};

// ── MENU (sebelumnya CLUSTER) ────────────────────────────────────
export const MENU_CONTENT: MenuContent = {
  eyebrow:     "Daftar Hidangan",
  headline:    "Menu Andalan Kami",
  subheadline: "Setiap menu dirancang dengan bahan segar berkualitas tinggi dan bumbu racikan tradisional khas Warung Leko untuk memastikan cita rasa terbaik.",
  categories: [
    {
      id:    "iga-daging",
      name:  "Iga & Daging Sapi",
      items: [
        {
          id:        "iga-penyet",
          name:      "Iga Penyet",
          price:     "Rp 65.000",
          description: "Iga sapi premium digoreng gurih lembut, disajikan dengan sambal penyet khas Leko yang legendaris di atas cobek batu hangat. Level pedas bisa dipesan sesuai selera.",
          image:     "/menu/iga_penyet.png",
          tag:       "Best Seller",
          isSpicy:   true,
        },
        {
          id:        "sop-iga",
          name:      "Sop Iga",
          price:     "Rp 68.000",
          description: "Sup iga sapi kuah bening kaya rempah tradisional Indonesia, disajikan hangat dengan potongan wortel, kentang, daun bawang, dan taburan bawang goreng harum.",
          image:     "/menu/sop_iga.png",
          tag:       "Favorit Reviewer",
        },
        {
          id:        "asem-asem-iga",
          name:      "Asem-asem Iga",
          price:     "Rp 68.000",
          description: "Sup iga berkuah asam pedas segar khas Jawa Tengah dengan belimbing sayur, tomat hijau, cabai rawit utuh, dan kecap manis premium. Sangat segar menggugah selera.",
          image:     "/menu/asem_asem_iga.png",
          tag:       "Rekomendasi",
          isSpicy:   true,
        },
        {
          id:        "nasi-goreng-iga",
          name:      "Nasi Goreng Iga",
          price:     "Rp 55.000",
          description: "Nasi goreng bumbu rempah nusantara gurih, disajikan dengan telor mata sapi, acar segar, kerupuk, dan topping potongan daging iga goreng empuk.",
          image:     "/menu/nasi_goreng_iga.png",
        },
        {
          id:        "iga-hotplate",
          name:      "Iga Hotplate Saus Madu",
          price:     "Rp 75.000",
          description: "Menu premium daging iga wagyu super empuk yang disajikan di atas piring hotplate panas membara, disiram saus madu kecap gurih yang berdesis wangi.",
          image:     "/menu/iga_hotplate.png",
          tag:       "Premium",
        }
      ],
    },
    {
      id:    "seafood",
      name:  "Gurame & Seafood",
      items: [
        {
          id:        "gurame-sambal-bawang",
          name:      "Gurame Sambal Bawang Merah",
          price:     "Rp 85.000",
          description: "Ikan gurame hidup segar digoreng bentuk kipas yang renyah hingga ke tulang, disiram sambal bawang iris kasar yang harum minyak kelapa asli.",
          image:     "/menu/gurame_sambal.png",
          tag:       "Terpopuler",
          isSpicy:   true,
        },
        {
          id:        "gurame-bakar-madu",
          name:      "Gurame Bakar Saus Madu",
          price:     "Rp 85.000",
          description: "Gurame bakar arang dengan baluran bumbu kecap madu manis gurih meresap, disajikan dengan sambal kecap pedas manis.",
          image:     "/menu/gurame_bakar.png",
        },
      ],
    },
    {
      id:    "lauk-sayur",
      name:  "Lauk & Sayuran",
      items: [
        {
          id:        "terong-penyet",
          name:      "Terong Penyet",
          price:     "Rp 22.000",
          description: "Terong ungu goreng lembut yang dipenyet di atas cobek dengan sambal terasi khas Leko yang pedas gurih mantap.",
          image:     "/menu/terong_penyet.png",
          isSpicy:   true,
        },
        {
          id:        "cah-kangkung",
          name:      "Cah Kangkung Terasi",
          price:     "Rp 20.000",
          description: "Sayur kangkung hijau segar ditumis cepat dengan api besar agar tetap renyah, dibumbui bawang merah, bawang putih, dan terasi udang premium.",
          image:     "/menu/cah_kangkung.png",
        },
      ],
    },
    {
      id:    "minuman",
      name:  "Minuman Segar",
      items: [
        {
          id:        "cendol-kopyor",
          name:      "Cendol Kopyor",
          price:     "Rp 28.000",
          description: "Minuman penutup manis es cendol pandan wangi berpadu dengan kelapa kopyor lembut, santan gurih, dan gula merah cair asli.",
          image:     "/menu/cendol_kopyor.png",
          tag:       "Favorit Manis",
        },
        {
          id:        "es-carica",
          name:      "Es Carica Segar",
          price:     "Rp 22.000",
          description: "Es buah carica khas dataran tinggi Dieng yang kenyal manis asam segar dengan kuah sirup carica harum dingin.",
          image:     "/menu/es_carica.png",
        },
        {
          id:        "es-kopyor-duren",
          name:      "Es Kopyor Durian",
          price:     "Rp 32.000",
          description: "Es serut kelapa kopyor sintetis lembut yang dipadukan dengan daging durian asli yang creamy, manis, dan sangat harum.",
          image:     "/menu/es_kopyor_duren.png",
        },
      ],
    },
  ],
};

// ── BRANCHES (sebelumnya LANDMARK) ───────────────────────────────
export const BRANCHES_CONTENT: BranchContent = {
  eyebrow:     "Jaringan Cabang",
  headline:    "Cabang Lain Warung Leko",
  subheadline: "Kami hadir di berbagai lokasi strategis di Kabupaten Bekasi dan sekitarnya untuk melayani Anda.",
  branches: [
    {
      id: "branch-deltamas",
      name: "Warung Leko DeltaMas",
      address: "Ruko Cluster Palaris deParis A16, DeltaMas, Cikarang Pusat",
      phone: "+62 812-3456-7890",
    },
    {
      id: "branch-lippo",
      name: "Warung Leko Citywalk Lippo",
      address: "Citywalk Lippo, Jl. MH Thamrin, Cikarang Selatan",
      phone: "+62 812-3456-7891",
    },
    {
      id: "branch-pakuwon",
      name: "Warung Leko Pakuwon Mall Bekasi",
      address: "Pakuwon Mall Bekasi (LG-08), Jl. Pekayon Jaya, Bekasi Selatan",
      phone: "+62 812-3456-7892",
      hours: "10.00 - 22.00",
    },
    {
      id: "branch-summarecon",
      name: "Warung Leko Summarecon Mall Bekasi",
      address: "Summarecon Mall Bekasi, Lt. 2, Jl. Ahmad Yani, Bekasi Utara",
    },
    {
      id: "branch-cikarang-barat",
      name: "Warung Leko Cikarang Barat",
      address: "Jl. K.H. Asmawi No.97, Kalijaya, Cikarang Barat",
    },
    {
      id: "branch-tambun-selatan",
      name: "Warung Leko Setiadarma",
      address: "Jl. KH. Abu Bakar No.46, Setiadarma, Tambun Selatan",
    },
  ],
};

// ── LOCATION ─────────────────────────────────────────────────────
export const LOCATION_CONTENT: LocationContent = {
  eyebrow:     "Lokasi Restoran",
  headline:    "Kunjungi Kami di Grand Wisata",
  subheadline: "Kawasan kuliner Festival Boulevard Lot 6A, Tambun, Bekasi",
  description: "Terletak strategis di pusat kuliner Festival Boulevard Grand Wisata, restoran kami sangat mudah diakses dari gerbang tol Tambun Selatan (Tol Jakarta-Cikampek KM 21). Sangat cocok untuk bersantap siang bersama keluarga atau makan malam sepulang kerja.",
  address: "Perumahan Grand Wisata, Jl. Festival Boulevard Lot 6A, Tambun, Lambangsari, Kec. Tambun Sel., Kabupaten Bekasi, Jawa Barat 17510, Indonesia",
  phone: "+62 812-3456-7890",
  hours: {
    "Senin - Minggu": "10.00 – 22.00 (Setiap Hari)",
  }
};

// ── FACILITY ─────────────────────────────────────────────────────
export const FACILITY_CONTENT: FacilityContent = {
  eyebrow:     "Fasilitas Restoran",
  headline:    "Kenyamanan Anda Prioritas Kami",
  subheadline: "Warung Leko Grand Wisata menyediakan fasilitas lengkap untuk memastikan pengalaman makan Anda nyaman dan berkesan.",
  items: [
    { id: "vip",      label: "Ruang VIP AC",       description: "Ruangan privat ber-AC kapasitas hingga 20 orang untuk rapat/acara keluarga", icon: "users" },
    { id: "halal",    label: "100% Halal",         description: "Semua hidangan dijamin halal, bersih, menggunakan bahan baku segar bersertifikat", icon: "award" },
    { id: "parking",  label: "Parkir Luas",        description: "Area parkir kawasan Festival Boulevard sangat luas dan aman untuk mobil & motor", icon: "parking" },
    { id: "wifi",     label: "Akses WiFi Gratis",  description: "Internet nirkabel berkecepatan tinggi siap menemani waktu bersantap Anda", icon: "wifi" },
    { id: "seating",  label: "Outdoor Seating",    description: "Tersedia pilihan meja di luar ruangan untuk suasana yang lebih santai dan terbuka", icon: "utensils" },
    { id: "reservasi",label: "Bisa Reservasi",     description: "Pemesanan tempat untuk rombongan besar, arisan, ulang tahun, atau katering", icon: "key" },
  ],
};

// ── ADVANTAGE ────────────────────────────────────────────────────
export const ADVANTAGE_CONTENT: AdvantageContent = {
  eyebrow:     "Mengapa Leko?",
  headline:    "Citarasa Penyet Terbaik",
  subheadline: "Kami berkomitmen menyajikan kelezatan masakan iga penyet otentik yang tidak akan Anda temukan di tempat lain.",
  items: [
    {
      id:          "ribs",
      number:      "01",
      title:       "Iga Sapi Pilihan Empuk",
      description: "Menggunakan iga sapi pilihan berukuran tebal yang direbus perlahan dengan bumbu rahasia hingga dagingnya empuk lepas dari tulang.",
    },
    {
      id:          "sambal",
      number:      "02",
      title:       "Sambal Ulek Dadakan",
      description: "Sambal penyet kami dibuat segar dadakan langsung di atas cobek begitu Anda memesan. Level kepedasan disesuaikan selera Anda.",
    },
    {
      id:          "service",
      number:      "03",
      title:       "Pelayanan Hangat",
      description: "Staf dan pramusaji kami siap menyambut Anda dengan senyuman ramah dan sigap melayani segala kebutuhan bersantap Anda.",
    },
    {
      id:          "hygiene",
      number:      "04",
      title:       "Kebersihan Terjamin",
      description: "Dapur kami beroperasi dengan standar higienis tinggi, memastikan semua bahan dicuci bersih dan diolah secara aman.",
    },
  ],
};

// ── ABOUT ────────────────────────────────────────────────────────
export const ABOUT_CONTENT: AboutContent = {
  eyebrow: "Tentang Kami",
  headline: "Warung Leko",
  subheadline: "Spesialis Iga Penyet Sejak Tahun 2000-an",
  description:
    "Warung Leko merupakan salah satu pionir penyebaran kuliner Iga Penyet di Indonesia. Kami mendedikasikan diri untuk melestarikan rasa otentik penyetan khas Jawa Timur dengan mengemasnya dalam atmosfer restoran keluarga modern yang bersih dan nyaman. Cabang Grand Wisata, Bekasi bangga dapat menyajikan hidangan lezat penuh kehangatan ini bagi masyarakat Tambun dan sekitarnya.",
  stats: [
    { id: "years", value: "15+", label: "Tahun Cita Rasa" },
    { id: "reviews", value: "1K+", label: "Ulasan Google Bintang 5" },
    { id: "menu", value: "40+", label: "Varian Hidangan Halal" },
    { id: "cabang", value: "12+", label: "Cabang Aktif" },
  ],
};

// ── FAQ ──────────────────────────────────────────────────────────
export const FAQ_CONTENT: FAQContent = {
  eyebrow:  "FAQ",
  headline: "Pertanyaan yang Sering Diajukan",
  items: [
    {
      id:       "halal-status",
      question: "Apakah makanan di Warung Leko dijamin Halal?",
      answer:   "Ya, seluruh menu makanan dan minuman di Warung Leko 100% Halal. Kami menggunakan bahan-bahan berstandar halal dan diproses sesuai syariat islam.",
    },
    {
      id:       "reservation",
      question: "Bagaimana cara melakukan reservasi meja atau ruang VIP?",
      answer:   "Anda dapat menghubungi kami langsung melalui tombol chat WhatsApp yang tersedia di website ini (+62 812-3456-7890) untuk memesan ruang VIP atau meja rombongan minimal H-1.",
    },
    {
      id:       "delivery-order",
      question: "Apakah Warung Leko melayani pesan antar (delivery)?",
      answer:   "Kami melayani delivery order melalui GoFood, GrabFood, dan ShopeeFood. Anda juga bisa memesan takeaway langsung di restoran kami.",
    },
    {
      id:       "level-pedas",
      question: "Apakah level pedas sambal penyet bisa disesuaikan?",
      answer:   "Tentu saja. Anda bisa meminta tingkat kepedasan dari level tidak pedas sama sekali, sedang, pedas, hingga ekstra pedas sesuai selera Anda.",
    },
    {
      id:       "payment",
      question: "Metode pembayaran apa saja yang diterima?",
      answer:   "Kami menerima pembayaran tunai (cash), kartu debit/kredit, serta pembayaran digital via QRIS (OVO, GoPay, Dana, LinkAja, BCA Mobile, dll).",
    },
  ],
};

// ── CTA ──────────────────────────────────────────────────────────
export const CTA_CONTENT: CTAContent = {
  eyebrow: "Kunjungi Warung Leko",
  headline: "Iga Empuk & Sambal Penyet Segar",
  subheadline: "Reservasi VIP, arisan, ulang tahun, & pesanan besar tersedia.",
  cta: {
    primary: "Chat WhatsApp",
    secondary: "Lihat Lokasi",
  },
};

// ── FOOTER ───────────────────────────────────────────────────────
export const FOOTER_CONTENT: FooterContent = {
  tagline:   "Spesialis Iga Penyet legendaris dengan kelezatan iga sapi empuk premium dan sambal ulek segar dadakan di Bekasi.",
  copyright: `© ${new Date().getFullYear()} Warung Leko Grand Wisata. All rights reserved.`,
  links: [
    { label: "Menu Andalan", href: "#menu" },
    { label: "Promo",        href: "#promo" },
    { label: "Fasilitas",    href: "#facility" },
    { label: "Cabang Lain",  href: "#branches" },
    { label: "FAQ",          href: "#faq" },
  ],
};
