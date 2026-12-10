'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { SlidersHorizontal } from 'lucide-react'
import { brands, categories } from '@/lib/store'
import { ProductGrid, selectShelf, shelves } from './store-products'

export function CatalogPage({ query }: { query: Record<string, string> }) {
  const router = useRouter()
  const category = categories.find(item => item.id === query.category)
  const selectedSub = category?.sub[Number(query.sub ?? -1)]
  const search = (query.q ?? '').trim().toLocaleLowerCase('uk')
  const heading = search ? `Пошук: «${query.q}»` : selectedSub ?? category?.name ?? shelves.find(x => x.id === query.view)?.label ?? (query.view === 'brands' ? 'Бренди' : 'Каталог медтехніки')
  const items = selectShelf(query.view).filter(item => {
    const productCategory = categories.find(x => x.id === item.category)?.name ?? ''
    const searchable = `${item.name} ${item.brand} ${productCategory} ${item.feature}`.toLocaleLowerCase('uk')
    return (!category || item.category === category.id) && (!selectedSub || query.sub === '0') && (!query.brand || query.brand === item.brand) && (!search || search.split(/\s+/).every(word => searchable.includes(word))) && (!query.price || item.price <= Number(query.price))
  })
  if (query.sort === 'low') items.sort((a,b) => a.price - b.price)
  if (query.sort === 'high') items.sort((a,b) => b.price - a.price)
  if (query.sort === 'rating') items.sort((a,b) => Number(b.rating) - Number(a.rating))
  function filter(key: string, value: string) {
    const params = new URLSearchParams(query)
    if (value) params.set(key, value); else params.delete(key)
    if (key === 'category') params.delete('sub')
    return `/catalog${params.size ? `?${params}` : ''}`
  }
  return <><div className="breadcrumbs"><Link href="/">Головна</Link><span>Каталог</span></div><div className="page-heading"><span className="eyebrow section-kicker">КАТАЛОГ MED–E</span><h1>{heading}</h1></div>{query.view === 'brands' && <div className="brand-grid catalog-brands">{brands.map(brand => <Link key={brand} href={filter('brand', brand)}>{brand}</Link>)}</div>}<div className="catalog-layout"><aside className="filters"><h2><SlidersHorizontal size={18} /> Фільтри</h2><fieldset><legend>Категорії</legend><Link href={filter('category', '')} aria-current={!category ? 'page' : undefined}>Усі категорії</Link>{categories.map(item => <Link href={filter('category', item.id)} key={item.id} aria-current={category?.id === item.id ? 'page' : undefined}>{item.name}</Link>)}</fieldset><fieldset><legend>Виробник</legend><select aria-label="Виробник" value={query.brand ?? ''} onChange={event => router.push(filter('brand', event.target.value))}><option value="">Усі виробники</option>{brands.map(brand => <option key={brand}>{brand}</option>)}</select></fieldset><fieldset><legend>Ціна</legend><select aria-label="Максимальна ціна" value={query.price ?? ''} onChange={event => router.push(filter('price', event.target.value))}><option value="">Будь-яка ціна</option><option value="1500">До 1 500 ₴</option><option value="2500">До 2 500 ₴</option><option value="5000">До 5 000 ₴</option></select></fieldset><Link className="text-link" href="/catalog">Скинути фільтри</Link></aside><div><div className="results-bar"><span aria-live="polite">Знайдено: {items.length}</span><label>Сортування <select value={query.sort ?? ''} onChange={event => router.push(filter('sort', event.target.value))}><option value="">За замовчуванням</option><option value="low">Від дешевих</option><option value="high">Від дорогих</option><option value="rating">За рейтингом</option></select></label></div>{items.length ? <ProductGrid items={items} /> : <div className="empty"><h2>Нічого не знайдено</h2><p>Змініть пошуковий запит або фільтри.</p><Link href="/catalog" className="outline">Показати весь каталог</Link></div>}</div></div></>
}
