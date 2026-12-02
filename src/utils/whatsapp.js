export const WHATSAPP_NUMBER = '918072900924';

export function createWhatsAppUrl(product, size = 'Not selected', customSize = '') {
  const customLine = size === 'Custom Size' && customSize.trim()
    ? `\nCustom Size Details: ${customSize.trim()}`
    : '';
  const message = `Hello, I am interested in this God Jewellery.\n\nProduct: ${product.name}\nCategory: ${product.category}${customLine}\nSelected Size: ${size}\n\nPlease share the price and customization details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
