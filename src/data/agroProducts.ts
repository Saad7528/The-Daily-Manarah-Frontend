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
  const message = `আসসালামু আলাইকুম, আমি মানারা এগ্রো থেকে "${product.name}" (${product.packInfo}) অর্ডার করতে আগ্রহী। অনুগ্রহ করে দাম ও ডেলিভারি তথ্য জানাবেন।`;
  return `https://wa.me/${AGRO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function getAgroGeneralWhatsAppUrl(customMessage?: string): string {
  const message =
    customMessage ||
    "আসসালামু আলাইকুম, আমি মানারা এগ্রো-এর পণ্য ও অর্ডার প্রক্রিয়া সম্পর্কে জানতে চাচ্ছি।";
  return `https://wa.me/${AGRO_WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const agroCategories: AgroCategory[] = [
  {
