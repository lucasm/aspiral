import { useTranslations } from 'next-intl'

import Button from '@/components/Button'
import CardsFeat from '@/components/CardsFeat'
import IconAspiralAnimated from '@/components/IconAspiralAnimated'
import WebsiteLayout from '@/layouts/WebsiteLayout'
import Style from '@/layouts/WebsiteLayout/WebsiteLayout.module.css'

export const metadata = {
  title: 'About',
  description:
    'Aspiral is a search portal for Web content and AI, based on trusted sources.',
}

export default function PageAbout() {
  const t = useTranslations('t')

  return (
    <WebsiteLayout>
      <section>
        <IconAspiralAnimated />

        <div
          className={Style.container}
          style={{ marginTop: '-10rem !important' }}>
          <h1>{t('metadata.title')}</h1>
          <p>{t('metadata.description')}</p>

          <CardsFeat />
        </div>
      </section>

      <section>
        <div className={Style.container}>
          <div className={Style.actionContainer}>
            <h2>Aspiral devolve a internet para os humanos</h2>
            <p>
              Feito por humanos, para humanos. Descubra. Busque. Explore. Com o
              Aspiral, você está no controle, não os algoritmos.
            </p>
            <Button url="/" color="black" size="big">
              {t('openApp')}
            </Button>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  )
}
