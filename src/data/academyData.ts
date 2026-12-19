export interface AcademyNotice {
  id: string;
  date: string;
  category: "ভর্তি" | "পরীক্ষা" | "সাধারণ" | "ছুটি";
  title: string;
  summary: string;
  isNew?: boolean;
}

export interface AcademyBranch {
  id: string;
  name: string;
  type: "আবাসিক" | "অনাবাসিক";
  tagline: string;
  features: string[];
}

export const ACADEMY_PHONE_DISPLAY = "01717351674";
export const ACADEMY_WHATSAPP_NUMBER = "8801717351674";

export function getAcademyWhatsAppUrl(topic?: string): string {
  const message =
    topic ||
    "আসসালামু আলাইকুম, আমি মানারা ইসলামিক একাডেমির ভর্তি ও শাখা সম্পর্কে তথ্য জানতে চাচ্ছি।";
  return `https://wa.me/${ACADEMY_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const academyBranches: AcademyBranch[] = [
  {
    id: "residential",
    name: "আবাসিক শাখা (Residential)",
    type: "আবাসিক",
    tagline: "পূর্ণাঙ্গ দ্বীনি পরিবেশে ২৪ ঘণ্টা শিক্ষকদের নিবিড় তত্ত্বাবধানে পাঠদান ও চরিত্রগঠন।",
    features: [
      "নূরানী, নাযেরা ও আন্তর্জাতিক মানের হিফজুল কুরআন বিভাগ",
      "কুরআন শিক্ষার পাশাপাশি বাংলা, ইংরেজি ও গণিতের সমন্বিত পাঠক্রম",
      "পাঁচ ওয়াক্ত জামায়াতে সালাত ও মাসনূন আমলের নিয়মিত অনুশীলন",
      "স্বাস্থ্যসম্মত পুষ্টিকর খাবার, নিরাপদ আবাসন ও সার্বক্ষণিক মনিটরিং",
    ],
  },
  {
    id: "non-residential",
    name: "অনাবাসিক ও ডে-কেয়ার শাখা (Non-Residential)",
    type: "অনাবাসিক",
    tagline: "পরিবারের সান্নিধ্যে থেকেই সকাল থেকে বিকেল পর্যন্ত নৈতিক ও আধুনিক শিক্ষার সমন্বয়।",
    features: [
      "প্লে থেকে ৫ম শ্রেণি পর্যন্ত সাধারণ ও ইসলামিক শিক্ষার সমন্বিত সিলেবাস",
      "স্কুলগামী শিক্ষার্থীদের জন্য মক্তব ও বিশুদ্ধ কুরআন তিলাওয়াত ব্যাচ",
      "অভিভাবকদের সাথে নিয়মিত প্রগ্রেস রিপোর্ট ও মতবিনিময় সভা",
      "পরিমিত ক্লাস সাইজ ও প্রত্যেক শিক্ষার্থীর প্রতি ব্যক্তিগত যত্ন",
    ],
  },
];

export const admissionSteps = [
  {
    step: "০১",
    title: "আবেদন ও তথ্য সংগ্রহ",
    desc: "অফিস কার্যালয়ে এসে অথবা হোয়াটসঅ্যাপ (01717351674) নম্বরে যোগাযোগ করে ভর্তি ফরম ও প্রসপেক্টাস সংগ্রহ করুন।",
  },
