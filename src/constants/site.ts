/**
 * SITE CONFIGURATION
 * ─────────────────────────────────────────────────────────────────
 * Ganti nilai di sini untuk mengkustomisasi branding per client.
 * Semua section mengambil data dari file ini — tidak ada hardcode.
 */

export const SITE_CONFIG = {
  /** Nama proyek / restoran */
  name: "Warung Leko Grand Wisata",

  /** Tagline singkat */
  tagline: "Spesialis Iga Penyet & Masakan Indonesia",

  /** Description untuk SEO */
  description:
    "Warung Leko Grand Wisata — nikmati kelezatan Sop Iga empuk, Iga Penyet dengan sambal khas, Asem-asem Iga, Gurame Sambal Bawang Merah, dan menu masakan Indonesia halal premium lainnya di Tambun Selatan, Bekasi.",

  /** URL canonical */
  url: "https://www.warunglekograndwisata.com",

  /** Path logo */
  logo: "/leko.png",

  /** Nomor WhatsApp (format internasional, tanpa +) */
  whatsapp: {
    number: "6285280561770",
    message:
      "Halo, saya ingin melakukan reservasi atau bertanya mengenai menu di Warung Leko Grand Wisata.",
  },

  /** Social media */
  social: {
    instagram: "https://www.instagram.com/warungleko/",
    youtube: "https://www.youtube.com/@warungleko",
    tiktok: "https://www.tiktok.com/@warungleko",
  },

  /** Google Maps Embed URL (Warung Leko Grand Wisata) */
  mapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15863.557809869804!2d107.02774643898012!3d-6.2782620839795715!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e698e317b264893%3A0x4475c73c08204586!2sLeko%20Grand%20Wisata!5e0!3m2!1sid!2sid!4v1782888016526!5m2!1sid!2sid",

  /** Tahun untuk copyright */
  year: new Date().getFullYear(),
} as const;

/** WhatsApp URL builder */
export const getWhatsAppUrl = (message?: string) => {
  const text = encodeURIComponent(message ?? SITE_CONFIG.whatsapp.message);
  return `https://wa.me/${SITE_CONFIG.whatsapp.number}?text=${text}`;
};
