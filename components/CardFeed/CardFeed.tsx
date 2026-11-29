'use client'

import CardFeedFetch from '@/components/CardFeedFetch'
import type { ISearchCategory } from '@/interfaces/search'
import { normalizeId } from '@/utils/formats'
import { useMemo } from 'react'
import styles from './CardFeed.module.css'

type Props = {
  readonly locale: string
  readonly category?: ISearchCategory
}

export default function Card(props: Readonly<Props>) {
  const category = props.category

  const feeds = useMemo(
    () => category?.data.filter((item) => Boolean(item.rssUrl?.trim())) ?? [],
    [category]
  )

  if (!feeds.length || !category) return null

  return (
    <div className={styles.feed}>
      {feeds.map((item) => (
        <div key={props.locale + item.name} id={normalizeId(item.name)}>
          <figure
            style={{
              backgroundImage: `url(/images/logos/${normalizeId(item.name)}.svg)`,
            }}>
            <h3>{item.name}</h3>
          </figure>

          <CardFeedFetch
            locale={props.locale}
            category={category.name}
            name={item.name}
          />
        </div>
      ))}
    </div>
  )
}
