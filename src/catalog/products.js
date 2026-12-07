export const products = [
  { id: 1, nameKey: 'products.earphones', price: 2999 },
  { id: 2, nameKey: 'products.smartwatch', price: 8999 },
  { id: 3, nameKey: 'products.powerbank', price: 1299 },
  { id: 4, nameKey: 'products.mouse', price: 899 },
  { id: 5, nameKey: 'products.keyboard', price: 3999 },
  { id: 6, nameKey: 'products.webcam', price: 2199 },
  { id: 7, nameKey: 'products.usb', price: 599 },
  { id: 8, nameKey: 'products.speaker', price: 1599 },
]

export function formatPrice(amount, locale) {
  const number = new Intl.NumberFormat(locale).format(amount)
  return `NT$ ${number}`
}
