'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, CheckCircle2, Heart, Scale, ShoppingBag, Trash2, UserRound } from 'lucide-react'
import { money, products } from '@/lib/store'
import { CatalogImage, ProductGrid } from './store-products'
import { useStore } from './store-shell'

type Page = 'cart' | 'favorites' | 'compare' | 'checkout' | 'account'
export function PurchasePage({ page, title }: { page: Page; title: string }) {
  const { cart, favorites, comparison, count, toggle, clear } = useStore()
  const [done, setDone] = useState(false)
  const [delivery, setDelivery] = useState('branch')
  const entries = products.filter(p => cart[p.id])
  const total = entries.reduce((sum, p) => sum + p.price * cart[p.id], 0)
  const listed = products.filter(p => (page === 'favorites' ? favorites : comparison).includes(p.id))
  const empty = (heading: string, text: string, Icon: typeof Heart) => <div className="empty"><Icon size={30} strokeWidth={1.5} /><h2>{heading}</h2><p>{text}</p><Link href="/catalog" className="cta">До каталогу <ArrowRight size={16} /></Link></div>
  return <><div className="breadcrumbs"><Link href="/">Головна</Link><span>{title}</span></div><div className="page-heading"><span className="eyebrow section-kicker">MED–E / ПОКУПКИ</span><h1>{title}</h1></div>
  {page === 'account' && empty('Кабінет поки недоступний', 'Реєстрація та історія замовлень не підключені в демонстраційній версії.', UserRound)}
  {page === 'favorites' && (listed.length ? <ProductGrid items={listed} /> : empty('Тут будуть ваші обрані товари', 'Натисніть на сердечко в картці товару, щоб додати його до списку.', Heart))}
  {page === 'compare' && (listed.length ? <div className="comparison"><table><caption className="sr-only">Порівняння товарів</caption><thead><tr><th scope="col">Характеристика</th>{listed.map(item => <th scope="col" key={item.id}><Link href={`/product/${item.id}`}>{item.name}</Link></th>)}</tr></thead><tbody><tr><th scope="row">Виробник</th>{listed.map(item => <td key={item.id}>{item.brand}</td>)}</tr><tr><th scope="row">Ціна</th>{listed.map(item => <td key={item.id}>{money(item.price)}</td>)}</tr><tr><th scope="row">Особливості</th>{listed.map(item => <td key={item.id}>{item.feature}</td>)}</tr><tr><th scope="row">Дії</th>{listed.map(item => <td key={item.id}><button className="outline" onClick={() => toggle('comparison', item.id)}>Видалити</button></td>)}</tr></tbody></table></div> : empty('Список порівняння порожній', 'Додайте товари за допомогою іконки ваг у каталозі.', Scale))}
  {page === 'cart' && (entries.length ? <div className="cart-layout"><div className="cart-list">{entries.map(item => <article key={item.id} className="cart-row"><Link className="cart-thumb" aria-label={item.name} href={`/product/${item.id}`}><CatalogImage index={item.image} /></Link><div><small>{item.brand}</small><Link href={`/product/${item.id}`}>{item.name}</Link></div><div className="stepper"><button type="button" aria-label={`Зменшити кількість: ${item.name}`} disabled={cart[item.id] <= 1} onClick={() => count(item.id, -1)}>−</button><span>{cart[item.id]}</span><button type="button" aria-label={`Збільшити кількість: ${item.name}`} disabled={cart[item.id] >= 99} onClick={() => count(item.id, 1)}>+</button></div><strong>{money(item.price * cart[item.id])}</strong><button className="remove" aria-label={`Видалити: ${item.name}`} type="button" onClick={() => count(item.id, -cart[item.id])}><Trash2 size={18} /></button></article>)}</div><aside className="summary"><h2>Підсумок</h2><div><span>Разом</span><strong>{money(total)}</strong></div><Link className="cta" href="/checkout">Оформити замовлення <ArrowRight size={16} /></Link><small>Демонстраційні ціни. Оплата не здійснюється.</small></aside></div> : empty('Кошик порожній', 'Додайте товари з каталогу, щоб продовжити.', ShoppingBag))}
  {page === 'checkout' && (done ? empty('Демооформлення завершено', 'Замовлення не надіслано, кошти не списано.', CheckCircle2) : entries.length ? <div className="cart-layout"><form className="checkout-form" onSubmit={event => { event.preventDefault(); setDone(true); clear() }}><h2>Спосіб доставки</h2><p>Це демонстрація. Особисті дані не потрібні.</p><fieldset><legend className="sr-only">Спосіб доставки</legend><label><input type="radio" name="delivery" checked={delivery === 'branch'} onChange={() => setDelivery('branch')} /> До відділення</label><label><input type="radio" name="delivery" checked={delivery === 'courier'} onChange={() => setDelivery('courier')} /> Кур’єром</label></fieldset><button className="cta" type="submit">Завершити демо <ArrowRight size={16} /></button></form><aside className="summary"><h2>Ваше замовлення</h2>{entries.map(item => <div key={item.id}><span>{item.name} × {cart[item.id]}</span><strong>{money(item.price * cart[item.id])}</strong></div>)}<div><span>Разом</span><strong>{money(total)}</strong></div></aside></div> : empty('Немає товарів для оформлення', 'Спочатку додайте потрібні товари в кошик.', ShoppingBag))}
  </>
}
