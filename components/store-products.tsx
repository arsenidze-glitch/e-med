'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { ArrowRight, Check, Heart, Scale, ShoppingBag, Star } from 'lucide-react'
import { categories, categoryUrl, money, products, type Product } from '@/lib/store'
import { useStore } from './store-shell'

export function CatalogImage({ index }: { index: number }) { return <div aria-hidden="true" className="catalog-image" style={{ backgroundPosition: `${(index % 3) * 50}% ${index >= 3 ? 100 : 0}%` }} /> }

export function ProductCard({ item }: { item: Product }) {
  const { favorites, comparison, toggle, count } = useStore()
  return <article className="product-card">
    <div className="product-media"><Link href={`/product/${item.id}`} aria-label={item.name}><CatalogImage index={item.image} /></Link>{item.badge && <span className={`product-badge ${item.old && item.badge !== 'Хіт продажу' ? 'discount' : ''}`}>{item.badge}</span>}<div className="product-actions"><button type="button" aria-label={`Обране: ${item.name}`} aria-pressed={favorites.includes(item.id)} onClick={() => toggle('favorites', item.id)}><Heart size={18} /></button><button type="button" aria-label={`Порівняти: ${item.name}`} aria-pressed={comparison.includes(item.id)} onClick={() => toggle('comparison', item.id)}><Scale size={18} /></button></div></div>
    <div className="product-body"><div className="product-meta"><span>{item.brand}</span><span><Star size={13} /> {item.rating}</span></div><h3><Link href={`/product/${item.id}`}>{item.name}</Link></h3><div className="product-stock"><Check size={14} /> У наявності</div><div className="product-bottom"><div><strong>{money(item.price)}</strong>{item.old && <del>{money(item.old)}</del>}</div><button type="button" className="buy-icon" aria-label={`Додати до кошика: ${item.name}`} onClick={() => count(item.id, 1)}><ShoppingBag size={20} /></button></div></div>
  </article>
}

export const shelves = [{ id: 'popular', label: 'Популярні' }, { id: 'new', label: 'Новинки' }, { id: 'sale', label: 'Акції' }, { id: 'recommended', label: 'Рекомендовані' }]
export function selectShelf(id?: string) { if (id === 'sale') return products.filter(x => x.old); if (id === 'new') return products.filter(x => x.badge === 'Новинка'); if (id === 'recommended') return [...products].sort((a,b) => Number(b.rating) - Number(a.rating)); return products }
export function HomeProducts() {
  const [tab, setTab] = useState('popular')
  return <section className="home-section"><div className="section-head"><div><div className="eyebrow section-kicker">ДОБІРКА MED–E</div><h2>Товари, які обирають</h2></div><Link className="text-link" href={`/catalog?view=${tab}`}>Усі товари <ArrowRight size={16} /></Link></div><div className="tabs" role="group" aria-label="Добірки товарів">{shelves.map(shelf => <button aria-pressed={tab === shelf.id} type="button" key={shelf.id} onClick={() => setTab(shelf.id)}>{shelf.label}</button>)}</div><ProductGrid items={selectShelf(tab).slice(0, 5)} /></section>
}
export function ProductGrid({ items }: { items: Product[] }) { return <div className="product-grid">{items.map(item => <ProductCard key={item.id} item={item} />)}</div> }
export function RecentlyViewed() {
  const { recent } = useStore()
  const items = recent.flatMap(id => products.find(x => x.id === id) ?? [])
  return items.length ? <section className="home-section"><div className="section-head"><h2>Нещодавно переглянуті</h2></div><ProductGrid items={items} /></section> : null
}

export function ProductDetail({ item }: { item: Product }) {
  const { count, favorites, comparison, toggle, viewed } = useStore()
  const [quantity, setQuantity] = useState(1)
  const category = categories.find(x => x.id === item.category)!
  useEffect(() => { viewed(item.id) }, [item.id, viewed])
  return <><div className="breadcrumbs"><Link href="/">Головна</Link><Link href="/catalog">Каталог</Link><Link href={categoryUrl(category.id)}>{category.name}</Link></div><div className="detail-grid"><div className="detail-picture"><CatalogImage index={item.image} /></div><div className="detail-info"><span className="eyebrow section-kicker">{item.brand}</span><h1>{item.name}</h1><div className="product-stock"><Check size={16} /> У наявності · демо</div><div className="detail-price"><strong>{money(item.price)}</strong>{item.old && <del>{money(item.old)}</del>}</div><div className="detail-buy"><div className="stepper" aria-label="Кількість"><button type="button" aria-label="Зменшити кількість" disabled={quantity <= 1} onClick={() => setQuantity(quantity - 1)}>−</button><span>{quantity}</span><button type="button" aria-label="Збільшити кількість" disabled={quantity >= 99} onClick={() => setQuantity(quantity + 1)}>+</button></div><button type="button" className="cta" onClick={() => count(item.id, quantity)}><ShoppingBag size={19} /> До кошика</button></div><div className="detail-buy"><button type="button" className="outline" aria-pressed={favorites.includes(item.id)} onClick={() => toggle('favorites', item.id)}><Heart size={17} /> Обране</button><button type="button" className="outline" aria-pressed={comparison.includes(item.id)} onClick={() => toggle('comparison', item.id)}><Scale size={17} /> Порівняти</button></div><div className="detail-spec"><h2>Характеристики</h2><p>{item.feature}</p><small>Фото, ціна та наявність наведені для демонстрації.</small></div></div></div><section className="home-section"><div className="section-head"><h2>Також перегляньте</h2></div><ProductGrid items={products.filter(x => x.id !== item.id).slice(0, 4)} /></section></>
}
