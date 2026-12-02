'use client'

import CardFeedFetch from '@/components/CardFeedFetch'
import IconSource from '@/components/IconSource'
import type { ISearchCategory } from '@/interfaces/search'
import { normalizeId } from '@/utils/normalizeId'
import { useEffect, useMemo, useRef } from 'react'
import styles from './CardFeed.module.css'

type Props = {
  readonly locale: string
  readonly category?: ISearchCategory
}

export default function Card(props: Readonly<Props>) {
  const category = props.category
  const containerRef = useRef<HTMLDivElement>(null)

  const feeds = useMemo(
    () => category?.data.filter((item) => Boolean(item.rssUrl?.trim())) ?? [],
    [category]
  )

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    if (typeof CSS !== 'undefined' && CSS.supports('display', 'grid-lanes')) {
      return
    }

    container.setAttribute('data-masonry', 'true')

    const updateSpan = (card: HTMLElement) => {
      card.style.gridRowEnd = 'auto'
      const style = window.getComputedStyle(card)
      const marginBottom = parseFloat(style.marginBottom) || 0
      const height = card.getBoundingClientRect().height
      card.style.gridRowEnd = `span ${Math.ceil(height + marginBottom)}`
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const card = (entry.target as HTMLElement).closest(
          `.${styles.feed} > div`
        ) as HTMLElement | null
        if (card) updateSpan(card)
      }
    })

    const mutationObserver = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        const card = (mutation.target as HTMLElement).closest(
          `.${styles.feed} > div`
        ) as HTMLElement | null
        if (card) updateSpan(card)
      }
    })

    const cards = Array.from(container.children) as HTMLElement[]
    cards.forEach((card) => {
      updateSpan(card)
      resizeObserver.observe(card)
      mutationObserver.observe(card, { childList: true, subtree: true })
    })

    return () => {
      resizeObserver.disconnect()
      mutationObserver.disconnect()
    }
  }, [feeds])

  if (!feeds.length || !category) return null

  return (
    <div ref={containerRef} className={styles.feed}>
      {feeds.map((item) => (
        <div key={props.locale + item.name} id={normalizeId(item.name)}>
          <div className={styles.header}>
            <figure>
              <IconSource name={item.name} size={20} />
            </figure>
            <h3>{item.name}</h3>
          </div>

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
