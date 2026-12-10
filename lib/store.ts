import { Activity, AudioLines, Bandage, Cross, HeartPulse, Stethoscope, Thermometer, Wind } from 'lucide-react'

export const categories = [
  { id: 'pressure', name: 'Тонометри', icon: HeartPulse, sub: ['Автоматичні тонометри', 'Манжети та аксесуари'] },
  { id: 'nebulizers', name: 'Інгалятори', icon: Wind, sub: ['Компресорні інгалятори', 'Маски та аксесуари'] },
  { id: 'oximeters', name: 'Пульсоксиметри', icon: Activity, sub: ['Пальчикові пульсоксиметри', 'Домашній моніторинг'] },
  { id: 'stethoscopes', name: 'Стетоскопи', icon: Stethoscope, sub: ['Класичні стетоскопи', 'Професійні стетоскопи'] },
  { id: 'thermometers', name: 'Термометри', icon: Thermometer, sub: ['Безконтактні термометри', 'Електронні термометри'] },
  { id: 'orthopedics', name: 'Ортопедія', icon: Bandage, sub: ['Фіксатори суглобів', 'Компресійні вироби'] },
  { id: 'care', name: 'Догляд та реабілітація', icon: Cross, sub: ['Підтримка рухливості', 'Домашній догляд'] },
  { id: 'professional', name: 'Для професіоналів', icon: AudioLines, sub: ['Діагностичні інструменти', 'Оснащення кабінету'] },
]

export type Product = { id: string; name: string; brand: string; category: string; price: number; old?: number; image: number; badge?: string; feature: string; rating: string }
export const products: Product[] = [
  { id: 'omron-m3', name: 'Тонометр автоматичний Omron M3 Comfort', brand: 'OMRON', category: 'pressure', price: 2499, old: 2899, image: 0, badge: 'Хіт продажу', feature: 'Автоматичне вимірювання, манжета на плече', rating: '4.9' },
  { id: 'microlife-neb', name: 'Інгалятор компресорний Microlife NEB 200', brand: 'Microlife', category: 'nebulizers', price: 1799, image: 1, badge: 'Новинка', feature: 'Компресорний тип, маска в комплекті', rating: '4.8' },
  { id: 'beurer-po30', name: 'Пульсоксиметр Beurer PO 30', brand: 'beurer', category: 'oximeters', price: 1190, old: 1399, image: 2, badge: '−15%', feature: 'Пальчиковий датчик, кольоровий дисплей', rating: '4.9' },
  { id: 'littmann-classic', name: 'Стетоскоп 3M Littmann Classic III', brand: 'Littmann', category: 'stethoscopes', price: 4890, image: 3, feature: 'Двостороння головка, регульована мембрана', rating: '5.0' },
  { id: 'beurer-ft90', name: 'Термометр безконтактний Beurer FT 90', brand: 'beurer', category: 'thermometers', price: 1599, image: 4, badge: 'Новинка', feature: 'Інфрачервоний датчик, безконтактне вимірювання', rating: '4.7' },
  { id: 'orliman-knee', name: 'Ортез колінний еластичний Orliman', brand: 'Orliman', category: 'orthopedics', price: 899, old: 1090, image: 5, badge: 'Акція', feature: 'Еластична підтримка колінного суглоба', rating: '4.8' },
]
export const brands = ['OMRON', 'Microlife', 'beurer', 'Littmann', 'Orliman']
export const money = (amount: number) => `${new Intl.NumberFormat('uk-UA').format(amount)} ₴`
export const categoryUrl = (id: string) => `/catalog?category=${id}`
export const info: Record<string, { title: string; description: string }> = {
  about: { title: 'Про Med-e', description: 'Med-e — концепція магазину медтехніки для дому та професіоналів. Ми зібрали приклади товарів і зробили їх зручними для пошуку та порівняння.' },
  delivery: { title: 'Доставка та оплата', description: 'У демонстраційному оформленні можна переглянути варіанти доставки. Оплата та відправлення товарів у цій версії не здійснюються.' },
  returns: { title: 'Обмін та повернення', description: 'Умови обміну та повернення будуть опубліковані після запуску магазину. У цій версії покупки не здійснюються.' },
  contacts: { title: 'Контакти', description: 'med-e.com.ua — адреса проєкту. Підтверджені контакти служби підтримки будуть доступні після запуску магазину.' },
  clinics: { title: 'Для клінік', description: 'Ознайомтеся з добіркою діагностичних приладів для медичних кабінетів та клінік.' },
}
