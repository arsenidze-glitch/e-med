import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight } from 'lucide-react'
import { CatalogPage } from '@/components/store-catalog'
import { ProductDetail } from '@/components/store-products'
import { PurchasePage } from '@/components/store-purchase'
import { info, products } from '@/lib/store'

type Props = { params: Promise<{ store: string[] }>; searchParams: Promise<Record<string, string | string[] | undefined>> }
const titles = { catalog: 'Каталог', cart: 'Кошик', favorites: 'Обране', compare: 'Порівняння', checkout: 'Оформлення замовлення', account: 'Особистий кабінет' } as const
const purchasePages = ['cart', 'favorites', 'compare', 'checkout', 'account'] as const
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [page, id] = (await params).store
  const title = page === 'product' ? products.find(p => p.id === id)?.name : titles[page as keyof typeof titles] ?? (Object.hasOwn(info, page) ? info[page].title : undefined)
  return title ? { title } : {}
}
export default async function StorePage({ params, searchParams }: Props) {
  const [page, id, extra] = (await params).store
  if (extra || (page !== 'product' && id)) notFound()
  if (page === 'product') {
    const product = products.find(p => p.id === id)
    if (!product) notFound()
    return <main className="wrap inner-page"><ProductDetail key={id} item={product} /></main>
  }
  if (page === 'catalog') {
    const values = await searchParams
    const query = Object.fromEntries(Object.entries(values).filter((entry): entry is [string, string] => typeof entry[1] === 'string'))
    return <main className="wrap inner-page"><CatalogPage query={query} /></main>
  }
  const purchase = purchasePages.find(key => key === page)
  if (purchase) return <main className="wrap inner-page"><PurchasePage page={purchase} title={titles[purchase]} /></main>
  if (!Object.hasOwn(info, page)) notFound()
  const item = info[page]
  return <main className="wrap inner-page"><div className="breadcrumbs"><Link href="/">Головна</Link><span>{item.title}</span></div><section className="info-panel"><span className="eyebrow section-kicker">MED–E / ІНФОРМАЦІЯ</span><h1>{item.title}</h1><p>{item.description}</p><Link className="cta" href={page === 'clinics' ? '/catalog?category=stethoscopes' : '/catalog'}>До каталогу <ArrowRight size={16} /></Link></section></main>
}
