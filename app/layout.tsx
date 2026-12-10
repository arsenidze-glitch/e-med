import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import { StoreShell } from '@/components/store-shell'
import './globals.css'
import './store.css'

const manrope = Manrope({ subsets: ['latin', 'cyrillic'], variable: '--font-store' })
export const metadata: Metadata = {
  title: { default: 'Med-e — медтехніка для дому та професіоналів', template: '%s | Med-e' },
  description: 'Медтехніка для дому та професіоналів. Тонометри, інгалятори, пульсоксиметри та ортопедія в каталозі Med-e.',
  icons: { icon: '/med-icon.svg' },
}
export const viewport: Viewport = { colorScheme: 'light', themeColor: '#ffffff' }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="uk" className={`light bg-background ${manrope.variable}`}><body className="font-sans antialiased"><StoreShell>{children}</StoreShell></body></html>
}
