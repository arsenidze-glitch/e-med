'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { createContext, useCallback, useContext, useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { ArrowRight, ChevronRight, CircleHelp, Grid2X2, Heart, Menu, Plus, Scale, Search, ShoppingBag, Tag, UserRound, X } from 'lucide-react'
import { categories, categoryUrl } from '@/lib/store'

type State = { cart: Record<string, number>; favorites: string[]; comparison: string[]; recent: string[]; count: (id: string, delta: number) => void; toggle: (kind: 'favorites' | 'comparison', id: string) => void; viewed: (id: string) => void; clear: () => void }
const StoreContext = createContext<State | null>(null)
export function useStore() { const value = useContext(StoreContext); if (!value) throw new Error('Missing store context'); return value }

function Logo() { return <Link href="/" className="logo" aria-label="Med-e — головна"><span className="logo-mark"><Plus size={27} strokeWidth={3.1} /></span><span>med<span className="logo-dash">–</span>e<span className="logo-dot">.</span><small>МЕДТЕХНІКА</small></span></Link> }

export function CategoryMenu({ expanded = false, onNavigate }: { expanded?: boolean; onNavigate?: () => void }) {
  const [active, setActive] = useState(categories[0].id)
  const category = categories.find(x => x.id === active)!
  return <div className={expanded ? 'category-menu expanded' : 'category-menu'}>
    <div className="menu-list"><div className="menu-title"><Grid2X2 size={17} /> Категорії товарів</div>
      {categories.map(({ id, name, icon: Icon }) => <Link className={expanded && id === active ? 'active' : undefined} onMouseEnter={() => setActive(id)} onFocus={() => setActive(id)} onClick={onNavigate} href={categoryUrl(id)} key={id}><Icon size={18} strokeWidth={1.65} /><span>{name}</span><ChevronRight size={15} /></Link>)}
      <Link className="menu-sale" href="/catalog?view=sale" onClick={onNavigate}><Tag size={18} /><span>Акції та знижки</span><ChevronRight size={15} /></Link>
    </div>
    {expanded && <div className="menu-details"><h3>{category.name}</h3>{category.sub.map((title, i) => <Link onClick={onNavigate} key={title} href={`${categoryUrl(active)}&sub=${i}`}>{title} <ArrowRight size={15} /></Link>)}<Link className="text-link" onClick={onNavigate} href={categoryUrl(active)}>Усі товари категорії <ArrowRight size={15} /></Link></div>}
  </div>
}

export function StoreShell({ children }: { children: ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [cart, setCart] = useState<Record<string, number>>({})
  const [favorites, setFavorites] = useState<string[]>([])
  const [comparison, setComparison] = useState<string[]>([])
  const [recent, setRecent] = useState<string[]>([])
  const viewed = useCallback((id: string) => {
    setRecent(prev => prev[0] === id ? prev : [id, ...prev.filter(x => x !== id)].slice(0, 6))
  }, [])
  const [menu, setMenu] = useState(false)
  const [notice, setNotice] = useState('')
  const [query, setQuery] = useState('')
  useEffect(() => { if (!notice) return; const id = window.setTimeout(() => setNotice(''), 2400); return () => window.clearTimeout(id) }, [notice])
  const closeMenu = () => setMenu(false)
  const count = (id: string, delta: number) => {
    setCart(prev => { const next = { ...prev }; const value = Math.min(99, (next[id] ?? 0) + delta); if (value > 0) next[id] = value; else delete next[id]; return next })
    if (delta > 0) setNotice('Товар додано до кошика')
  }
  const toggle: State['toggle'] = (kind, id) => (kind === 'favorites' ? setFavorites : setComparison)(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  function search(event: FormEvent<HTMLFormElement>) { event.preventDefault(); closeMenu(); router.push(query.trim() ? `/catalog?q=${encodeURIComponent(query.trim())}` : '/catalog') }
  const cartSize = Object.values(cart).reduce((a, b) => a + b, 0)
  const actions = [[UserRound, 'Кабінет', '/account', 0], [Heart, 'Обране', '/favorites', favorites.length], [Scale, 'Порівняння', '/compare', comparison.length], [ShoppingBag, 'Кошик', '/cart', cartSize]] as const
  return <StoreContext.Provider value={{ cart, favorites, comparison, recent, count, toggle, viewed, clear: () => setCart({}) }}>
    <a className="skip-link" href="#content">Перейти до вмісту</a>
    <header className="site-header">
      <div className="utility"><div className="wrap utility-inner"><div><span className="top-dot" /> Медтехніка для дому та професіоналів</div><nav aria-label="Інформація"><Link href="/about">Про нас</Link><Link href="/delivery">Доставка й оплата</Link><Link href="/contacts">Контакти</Link><span className="language">UA</span></nav></div></div>
      <div className="wrap main-header"><Logo /><button type="button" className="catalog-button" aria-expanded={menu} aria-controls="mega-catalog" onClick={() => setMenu(!menu)}>{menu ? <X size={19} /> : <Menu size={19} />} <span>Каталог</span></button>
        <form className="search" role="search" onSubmit={search}><Search size={20} aria-hidden="true" /><input aria-label="Пошук у каталозі" placeholder="Шукайте товар, категорію або бренд" value={query} onChange={event => setQuery(event.target.value)} /><button aria-label="Знайти" type="submit"><ArrowRight size={19} /></button></form>
        <nav className="header-actions" aria-label="Покупки">{actions.map(([Icon, text, href, quantity]) => <Link key={href} href={href} onClick={closeMenu} aria-current={pathname === href ? 'page' : undefined}><span className="action-icon"><Icon size={22} strokeWidth={1.65} />{quantity > 0 && <b>{quantity}</b>}</span><span>{text}</span></Link>)}</nav>
      </div>
      <div className="nav-strip"><nav className="wrap primary-nav" aria-label="Основна навігація"><Link className="sale-nav" href="/catalog?view=sale"><Tag size={16} /> Акції</Link><Link href="/catalog?view=new">Новинки</Link><Link href="/catalog?view=popular">Хіти продажу</Link><Link href="/catalog?view=brands">Бренди</Link><Link href="/clinics">Для клінік</Link><Link className="help-link" href="/contacts"><CircleHelp size={17} /> Допомога з вибором</Link></nav></div>
      <div id="mega-catalog" className="mega wrap" hidden={!menu} onKeyDown={event => { if (event.key === 'Escape') closeMenu() }}><CategoryMenu expanded onNavigate={closeMenu} /></div>
    </header>
    <div id="content">{children}</div>
    <footer className="footer"><div className="wrap footer-grid"><div><Logo /><p>Медтехніка для дому та професіоналів.</p><span className="footer-domain">med-e.com.ua</span></div><div><h2>Каталог</h2>{categories.slice(0, 4).map(item => <Link key={item.id} href={categoryUrl(item.id)}>{item.name}</Link>)}</div><div><h2>Покупцям</h2><Link href="/delivery">Доставка та оплата</Link><Link href="/returns">Обмін та повернення</Link><Link href="/compare">Порівняння товарів</Link></div><div><h2>Про магазин</h2><Link href="/about">Про Med-e</Link><Link href="/contacts">Контакти</Link><Link href="/clinics">Для клінік</Link></div></div><div className="wrap footer-bottom"><span>© Med-e · med-e.com.ua</span><span>Демонстраційна вітрина</span></div></footer>
    <div role="status" className={notice ? 'notice' : 'sr-only'}>{notice}</div>
  </StoreContext.Provider>
}
