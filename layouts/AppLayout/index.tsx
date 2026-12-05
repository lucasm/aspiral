import Banner from '@/components/Banner'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import MenuNavHorizontal from '@/components/MenuNavHorizontal'
import PopupCookies from '@/components/PopupCookies'
import { CookiesConsentContextProvider } from '@/contexts/CookiesConsentContext'
import { SearchContextProvider } from '@/contexts/SearchContext'
import { ISearchCategory } from '@/interfaces/search'
import { getLocaleData } from '@/utils/getLocaleData'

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
          <MenuNavHorizontal
            categories={getLocaleData(locale).categories}
            selectedCategory={category}
          />
          <main>{children}</main>
          <Banner />
          <Footer />
          <PopupCookies />
        </div>
      </SearchContextProvider>
    </CookiesConsentContextProvider>
  )
}
