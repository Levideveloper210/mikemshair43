export const WHATSAPP_NUMBER = '2348135079396'
export const PHONE_DISPLAY = '0813 507 9396'
export const PHONE_TEL = 'tel:+2348135079396'
export const EMAIL = 'mikemshair@gmail.com'
export const ADDRESS = 'Maris Junction, 273 Ikenegbu Layout, Owerri 460112, Imo State, Nigeria'
export const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=Maris+Junction+273+Ikenegbu+Layout+Owerri'
export const GENERAL_MESSAGE = "Hello Mikems Hair! I'm interested in your hair extensions. Please send me your available collections and prices."
export function waUrl(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}
export function productWaUrl(productName) {
  return waUrl(`Hello Mikems Hair! I'm interested in ${productName} hair. Please share available options and prices.`)
}
