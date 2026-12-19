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
