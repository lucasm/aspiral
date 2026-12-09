'use client'

import { useLocale, useTranslations } from 'next-intl'

import { Link } from '@/i18n/routing'
import { getCategoryIcon } from '@/utils/getCategoryIcon'
import { getLocaleData } from '@/utils/getLocaleData'
import { normalizeId } from '@/utils/normalizeId'

import GlobeCanvas from './GlobeCanvas'
import styles from './IconAspiralAnimated.module.css'

const repeatedGroups = 5
const bandClasses = [styles.band1, styles.band2, styles.band3]

export default function IconAspiralAnimated() {
  const locale = useLocale()
  const t = useTranslations('t')
  const categories = getLocaleData(locale).categories.filter(
    (category) => category.active
  )
  const bands = [0, 1, 2].map((band) =>
    categories.filter((_, index) => index % 3 === band)
  )

  return (
    <div className={styles.stage}>
      <div className={styles.globe} aria-hidden="true">
        <GlobeCanvas />
      </div>
      <nav className={styles.bands} aria-label={t('categories')}>
        {bands.map((band, bandIndex) => (
          <div
            key={bandIndex}
            className={`${styles.band} ${bandClasses[bandIndex]}`}>
            <div className={styles.track}>
              {Array.from({ length: repeatedGroups }, (_, groupIndex) => (
                <ul
                  key={groupIndex}
                  className={styles.group}
                  aria-hidden={groupIndex > 0}>
                  {band.map((category) => {
                    const Icon = getCategoryIcon(category.name)

                    return (
                      <li key={category.name}>
                        <Link
                          href={`/${normalizeId(category.name)}`}
                          tabIndex={groupIndex > 0 ? -1 : undefined}>
                          <Icon aria-hidden="true" />
                          {category.name_translated || category.name}
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              ))}
            </div>
          </div>
        ))}
      </nav>
    </div>
  )
}
