import Footer from '@/components/Footer'
import Header from '@/components/Header'
import PopupCookies from '@/components/PopupCookies'
import { CookiesConsentContextProvider } from '@/contexts/CookiesConsentContext'
import { SearchContextProvider } from '@/contexts/SearchContext'
import { ISearchCategory } from '@/interfaces/search'

export default function AppLayout({
  children,
  locale,
  category,
}: Readonly<{
  children: React.ReactNode
  locale: string
  category: ISearchCategory
}>) {
  return (
    <CookiesConsentContextProvider>
      <SearchContextProvider>
        <div>
          <Header locale={locale} category={category} />
          <main>{children}</main>
          <Footer />
          <PopupCookies />
        </div>
      </SearchContextProvider>
    </CookiesConsentContextProvider>
  )
}
