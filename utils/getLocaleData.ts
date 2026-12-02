import type { ISearchCategory } from '../interfaces/search'
import enUS from '../locales/en-US.json'
import ptBR from '../locales/pt-BR.json'
import ru from '../locales/ru.json'
import zhCN from '../locales/zh-CN.json'

type LocaleCode = 'en-US' | 'pt-BR' | 'ru' | 'zh-CN'
interface LocaleData {
  categories: ISearchCategory[]
}

const localeDataByCode: Record<LocaleCode, LocaleData> = {
  'en-US': enUS,
  'pt-BR': ptBR,
  ru,
  'zh-CN': zhCN,
}

function isLocaleCode(locale: string): locale is LocaleCode {
  return Object.prototype.hasOwnProperty.call(localeDataByCode, locale)
}

export function getLocaleData(locale: string): LocaleData {
  if (!isLocaleCode(locale)) {
    throw new Error(`Unsupported locale: ${locale}`)
  }

  return localeDataByCode[locale]
}
