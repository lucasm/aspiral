import { Pointer, HeartHandshake } from 'lucide-react'
import { useTranslations } from 'next-intl'

import Button from '@/components/Button'

import Styles from './Banner.module.css'

export default function Banner() {
  const t = useTranslations('t')

  return (
    <section className={Styles.container}>
      <article className={Styles.containerBanner}>
        <div className={Styles.content}>
          <h2>{t('footerBanners.donation.title')}</h2>
          <p>{t('footerBanners.donation.description')}</p>
        </div>

        <HeartHandshake
          aria-hidden="true"
          className={`${Styles.icon}`}
          strokeWidth={1.5}
        />

        <Button
          url="/contribute"
          color="black"
          size="medium"
          className={Styles.action}>
          {t('contribute')}
        </Button>
      </article>

      <article className={Styles.containerBanner}>
        <div className={Styles.content}>
          <h2>{t('footerBanners.about.title')}</h2>
          <p>{t('footerBanners.about.description')}</p>
        </div>

        <Pointer
          aria-hidden="true"
          className={`${Styles.icon}`}
          strokeWidth={1.5}
        />

        <Button
          url="/about"
          color="black"
          size="medium"
          className={Styles.action}>
          {t('about')}
        </Button>
      </article>
    </section>
  )
}
