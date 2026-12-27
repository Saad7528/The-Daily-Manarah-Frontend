export type AgroCategoryId =
  | "silage"
  | "cattle-feed"
  | "grass-cutting"
  | "poultry-other";

export interface AgroCategory {
  id: AgroCategoryId;
  title: string;
  subtitle: string;
  badge: string;
}

export interface AgroProduct {
  id: string;
  categoryId: AgroCategoryId;
  name: string;
  description: string;
  packInfo: string;
  image: string;
  featured?: boolean;
  /** Optional direct WhatsApp Business catalog item URL (if provided, overrides wa.me message link) */
  catalogUrl?: string;
}

export const AGRO_WHATSAPP_NUMBER = "8801717351674";
export const AGRO_WHATSAPP_DISPLAY = "01717351674";

export function getAgroOrderUrl(product: AgroProduct): string {
  if (product.catalogUrl && product.catalogUrl.trim().length > 0) {
    return product.catalogUrl.trim();
  }
  const message = `আসসালামু আলাইকুম, আমি মানারাহ এগ্রো থেকে "${product.name}" (${product.packInfo}) অর্ডার করতে আগ্রহী। অনুগ্রহ করে দাম ও ডেলিভারি তথ্য জানাবেন।`;
  return `https://wa.me/${AGRO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getAgroGeneralWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    "আসসালামু আলাইকুম, আমি মানারাহ এগ্রো-এর পণ্য ও অর্ডার প্রক্রিয়া সম্পর্কে জানতে চাচ্ছি।";
  return `https://wa.me/${AGRO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const agroCategories: AgroCategory[] = [
  {
    id: "silage",
    title: "সাইলেজ",
    subtitle: "উন্নত মানের ভুট্টা ও নেপিয়ার ঘাসের সংরক্ষিত পুষ্টিকর সাইলেজ",
    badge: "Silage",
  },
  {
    id: "cattle-feed",
    title: "ক্যাটল ফিড ও সাপ্লিমেন্ট",
    subtitle: "গরুর দুধ ও মাংস বৃদ্ধির জন্য সুষম দানাদার খাদ্য এবং খনিজ সাপ্লিমেন্ট",
    badge: "Cattle Feed",
  },
  {
    id: "grass-cutting",
    title: "ঘাসের কাটিং",
    subtitle: "উচ্চফলনশীল ও দ্রুত বর্ধনশীল হাইব্রিড ঘাসের সতেজ কাটিং",
    badge: "Grass Cutting",
  },
  {
    id: "poultry-other",
    title: "পোল্ট্রি লিটার ও অন্যান্য",
    subtitle: "খামারের স্বাস্থ্যসম্মত ব্যবস্থাপনায় লিটার, জৈব সার ও প্রয়োজনীয় কৃষি উপকরণ",
    badge: "Poultry & Others",
  },
];

export const agroProducts: AgroProduct[] = [
  // 1. Silage
  {
    id: "corn-silage-50",
    categoryId: "silage",
    name: "প্রিমিয়াম ভুট্টা সাইলেজ (Corn Silage)",
    description:
      "দুধাল গাভী ও মোটাতাজাকরণ গরুর জন্য শতভাগ দানাদার ভুট্টা গাছ থেকে প্রস্তুত এয়ারটাইট প্যাক সাইলেজ।",
    packInfo: "৫০ কেজি এয়ারটাইট বস্তা",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=700&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "napier-silage-40",
    categoryId: "silage",
    name: "হাই-প্রোটিন নেপিয়ার ঘাস সাইলেজ",
    description:
      "সারা বছর সবুজ ঘাসের ঘাটতি মেটাতে বৈজ্ঞানিক উপায়ে প্রক্রিয়াজাত সুগন্ধি ও হজমযোগ্য নেপিয়ার সাইলেজ।",
    packInfo: "৪০ কেজি সিলড প্যাক",
    image:
      "https://images.unsplash.com/photo-1500595046743-cd271d694d30?w=700&auto=format&fit=crop",
  },

  // 2. Cattle Feed & Supplements
  {
    id: "dairy-pro-feed",
    categoryId: "cattle-feed",
    name: "মানারাহ ডেইরি গোল্ড ক্যাটল ফিড",
    description:
      "ভুট্টা ভাঙা, গমের ভুসি, খৈল ও সুষম প্রোটিন সমৃদ্ধ দানাদার ফিড—যা গাভীর দুধ উৎপাদন ও স্বাস্থ্য উন্নত করে।",
    packInfo: "২৫ কেজি / ৫০ কেজি বস্তা",
    image:
      "https://images.unsplash.com/photo-1516467508483-a7212febe31a?w=700&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "beef-fattening-feed",
    categoryId: "cattle-feed",
    name: "বিফ ফ্যাটেনিং স্পেশাল ফিড",
    description:
      "হরমোন ও ক্ষতিকর কেমিক্যালমুক্ত প্রাকৃতিক উপাদানে তৈরি গরু মোটাতাজাকরণের সুষম দানাদার খাদ্য।",
    packInfo: "২৫ কেজি বস্তা",
    image:
      "https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?w=700&auto=format&fit=crop",
  },
  {
    id: "mineral-vitamin-mix",
    categoryId: "cattle-feed",
    name: "ক্যালসিয়াম ও মিনারেল প্রিমিক্স সাপ্লিমেন্ট",
    description:
      "গবাদিপশুর হাড়ের গঠন, রুচি বৃদ্ধি এবং রোগ প্রতিরোধ ক্ষমতা বাড়াতে প্রয়োজনীয় ভিটামিন-মিনারেল মিক্স।",
    packInfo: "১ কেজি / ৫ কেজি জার",
    image:
      "https://images.unsplash.com/photo-1589923188900-85dae523342b?w=700&auto=format&fit=crop",
  },

  // 3. Grass Cuttings
  {
    id: "pakchong-1-cutting",
    categoryId: "grass-cutting",
    name: "থাই পাকচং-১ ঘাসের কাটিং",
    description:
      "উচ্চ প্রোটিনসমৃদ্ধ ও দ্রুত বর্ধনশীল থাই পাকচং-১ জাতের পরিপক্ব কাটিং, যা বছরে ৬-৭ বার কাটা যায়।",
    packInfo: "৫০০ পিস / ১,০০০ পিস বান্ডিল",
    image:
      "https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=700&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "zara-1-cutting",
    categoryId: "grass-cutting",
    name: "জারা-১ হাইব্রিড ঘাসের কাটিং",
    description:
      "নরম কাণ্ড ও মিষ্টি স্বাদযুক্ত জারা-১ ঘাসের কাটিং—ছাগল, ভেড়া ও গরুর জন্য অত্যন্ত উপযোগী।",
    packInfo: "৫০০ পিস / ১,০০০ পিস বান্ডিল",
    image:
      "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=700&auto=format&fit=crop",
  },
  {
    id: "red-napier-cutting",
    categoryId: "grass-cutting",
    name: "রেড নেপিয়ার (লাল ঘাস) কাটিং",
    description:
      "পুষ্টিগুণ ও খনিজ সমৃদ্ধ উচ্চফলনশীল রেড নেপিয়ার ঘাসের সতেজ কাটিং, যেকোনো উঁচু জমিতে সহজেই চাষযোগ্য।",
    packInfo: "৫০০ পিস বান্ডিল",
    image:
      "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=700&auto=format&fit=crop",
  },

  // 4. Poultry Litter & Others
  {
    id: "poultry-litter-dry",
    categoryId: "poultry-other",
    name: "শুকনো ও শোধিত পোল্ট্রি লিটার",
    description:
      "মাছের খামার ও ফসলি জমির উর্বরতা বাড়াতে প্রক্রিয়াজাত, জীবাণুমুক্ত এবং ঝরঝরে শুকনো পোল্ট্রি লিটার।",
    packInfo: "৪০ কেজি বস্তা",
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=700&auto=format&fit=crop",
    featured: true,
  },
  {
    id: "vermicompost-organic",
    categoryId: "poultry-other",
    name: "মানারাহ জৈব সার (ভার্মি কম্পোস্ট)",
    description:
      "সবজি বাগান, ঘাসের জমি ও ছাদবাগানের জন্য শতভাগ প্রাকৃতিক কেঁচো সার—মাটির স্বাস্থ্য রক্ষা করে।",
    packInfo: "১০ কেজি / ২৫ কেজি প্যাক",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&auto=format&fit=crop",
  },
];
