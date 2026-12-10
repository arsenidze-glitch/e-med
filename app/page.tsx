import Link from 'next/link'
import Image from 'next/image'
import { ArrowRight, BadgeCheck, Headphones, ShieldCheck, Truck } from 'lucide-react'
import { CategoryMenu } from '@/components/store-shell'
import { CatalogImage, HomeProducts, RecentlyViewed } from '@/components/store-products'
import { brands, categories, categoryUrl } from '@/lib/store'

const benefits = [
  [Truck, 'Доставка по Україні', 'До відділення або кур’єром'],
  [ShieldCheck, 'Офіційна гарантія', 'Умови в картці товару'],
  [BadgeCheck, 'Відомі виробники', 'Бренди медичного обладнання'],
  [Headphones, 'Допомога з вибором', 'Підкажемо, на що звернути увагу'],
] as const

export default function Home() {
  return <main className="wrap home">
    <div className="opening">
      <aside className="side-catalog" aria-label="Категорії товарів"><CategoryMenu /></aside>
      <div className="hero-stack">
        <section className="hero">
          <Image src="/med-hero.png" alt="" fill preload sizes="(max-width: 760px) 100vw, (max-width: 1200px) 75vw, 1100px" />
          <div className="hero-content"><span className="eyebrow"><i /> МЕДТЕХНІКА ДЛЯ ДОМУ ТА КЛІНІК</span><h1>Турбота починається<br /> з точності<span>.</span></h1><p>Медичні прилади для щоденного догляду,<br className="hero-break" /> домашніх вимірювань і професійної практики.</p><Link className="cta" href="/catalog">До каталогу <ArrowRight size={17} /></Link></div>
          <span className="hero-index" aria-hidden="true">MED–E / 01</span>
        </section>
        <div className="promos">
          <Link className="promo promo-one" href="/catalog?view=sale"><span className="eyebrow">ВИГІДНА ПРОПОЗИЦІЯ</span><strong>Тиждень знижок</strong><span className="promo-link">Дивитися акції <ArrowRight size={15} /></span></Link>
          <Link className="promo promo-two" href="/clinics"><span className="eyebrow">ПРОФЕСІЙНА СЕРІЯ</span><strong>Для лікарів та клінік</strong><span className="promo-link">Дізнатися більше <ArrowRight size={15} /></span></Link>
        </div>
      </div>
    </div>
    <div className="benefits" aria-label="Переваги магазину">{benefits.map(([Icon, title, description]) => <div className="benefit" key={title}><span className="benefit-icon"><Icon size={22} strokeWidth={1.65} /></span><div><strong>{title}</strong><small>{description}</small></div></div>)}</div>
    <section className="home-section" aria-labelledby="popular-categories"><div className="section-head"><div><div className="eyebrow section-kicker">ЗНАЙДІТЬ ПОТРІБНЕ</div><h2 id="popular-categories">Популярні категорії</h2></div><Link className="text-link" href="/catalog">Усі категорії <ArrowRight size={16} /></Link></div><div className="category-grid">{categories.slice(0, 6).map((item, i) => <Link className="category-tile" key={item.id} href={categoryUrl(item.id)}><CatalogImage index={i} /><span>{item.name} <ArrowRight size={15} /></span></Link>)}</div></section>
    <HomeProducts />
    <RecentlyViewed />
    <section className="home-section"><div className="section-head"><div><div className="eyebrow section-kicker">ВИРОБНИКИ</div><h2>Популярні бренди</h2></div></div><div className="brand-grid">{brands.map(brand => <Link key={brand} href={`/catalog?brand=${encodeURIComponent(brand)}`}>{brand}</Link>)}</div></section>
    <section className="home-section editorial"><div><div className="eyebrow section-kicker">ПОРАДИ ПОКУПЦЯМ</div><h2>Як вибрати медтехніку</h2></div><div><p>Порівнюйте моделі за призначенням, комплектацією та зручністю використання. Для медичних рішень проконсультуйтеся з лікарем.</p><Link className="text-link" href="/catalog">Переглянути товари <ArrowRight size={16} /></Link></div></section>
    <section className="home-section editorial"><div><div className="eyebrow section-kicker">ДОСВІД ПОКУПЦІВ</div><h2>Відгуки покупців</h2></div><p>Підтверджені відгуки з’являться після запуску магазину.</p></section>
  </main>
}
