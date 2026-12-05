'use client'

import { useTranslations } from 'next-intl'
import { useMemo } from 'react'
import useSWR from 'swr'

import Button from '@/components/Button'
import ButtonGeolocation from '@/components/ButtonGeolocation'
import Card from '@/components/Card'
import WidgetTemplate from '@/components/WidgetTemplate'
import { useSearch } from '@/contexts/SearchContext'
import { ITrends, ITrendsItem } from '@/interfaces/trends'
import { fetcher } from '@/utils/http'

import Styles from './WidgetTrends.module.css'

const tagCloudCategories = new Set([
  'Home',
  'AI',
  'Web',
  'Social',
  'Academic',
  'Job',
  'Legal',
])

const getTagFontSize = (index: number, count: number) => {
  if (count < 2) return 1.8

  return 2.2 - Math.sqrt(index / (count - 1)) * 1.2
}

interface Props {
  title: string
}

export default function SearchTrends({ title }: Readonly<Props>) {
  const t = useTranslations('t')
  const { category, putValue, country, locale, userLocation } = useSearch()
  const isTagCloud = tagCloudCategories.has(category)
  const isDesign = category === 'Design' || category === 'Image'

  const handleTrendClick = (item: ITrendsItem) => {
    if (item.url) {
      window.open(item.url, '_blank')
      return
    }

    putValue(item.title)
  }

  // Chave dinâmica para SWR
  const swrKey = useMemo<string | null>(() => {
    const isWebish =
      category === 'Home' || category === 'AI' || category === 'Web'

    if (isWebish) {
      return country ? `/api/trends/web/?country=${country}` : null
    }

    if (category === 'Social') {
      return country ? `/api/trends/social?country=${country}` : null
    }

    if (category === 'Videos') {
      return locale ? `/api/trends/videos/?country=${locale}` : null
    }

    if (isDesign) {
      return `/api/trends/images`
    }

    if (category === 'Music') {
      return country ? `/api/trends/audio?country=${country}` : null
    }

    if (category === 'Shopping') {
      return country ? `/api/trends/shopping?country=${country}` : null
    }

    if (category === 'Local') {
      const { latitude, longitude } = userLocation
      if (latitude && longitude) {
        return `/api/trends/local?latitude=${latitude}&longitude=${longitude}&language=${locale}`
      }
      return null
    }

    if (category === 'Academic') {
      return country ? `/api/trends/academic?country=${country}` : null
    }

    if (category === 'Code') {
      return `/api/trends/code`
    }

    if (category === 'Job') {
      return country ? `/api/trends/jobs?country=${country}` : null
    }

    if (
      category === 'Business' ||
      category === 'Finance' ||
      category === 'News' ||
      category === 'Sport'
    ) {
      const rssCategory =
        category === 'News'
          ? 'news'
          : category === 'Sport'
            ? 'sport'
            : 'business'
      return country
        ? `/api/trends/rss?category=${rssCategory}&country=${country}`
        : null
    }

    if (category === 'Legal') {
      return country ? `/api/trends/legal?country=${country}` : null
    }

    if (category === 'Apps') {
      return country ? `/api/trends/apps?country=${country}` : null
    }

    if (category === 'Books') {
      return country ? `/api/trends/books?country=${country}` : null
    }

    if (category === 'Games') {
      // Mantém a exigência de `country` como no seu código original
      return country ? `/api/trends/games` : null
    }

    return null
  }, [category, country, locale, userLocation, isDesign])

  // Opções específicas (ex.: Local não revalida ao focar)
  const swrOptions =
    category === 'Local' ? { revalidateOnFocus: false } : undefined

  const { data: dataTrends, error: errorTrends } = useSWR<ITrends>(
    swrKey,
    fetcher,
    swrOptions
  )

  const classNameContainer = useMemo(() => {
    const base = [Styles.container]

    switch (category) {
      case 'Music':
      case 'Shopping':
      case 'Code':
      case 'Apps':
        base.push(Styles.grid4)
        break

      case 'Videos':
      case 'Books':
        base.push(Styles.grid5)
        break

      default:
        base.push(Styles.grid3)
        break
    }

    // sempre no final → trends{Categoria}
    const trendsKey = `trends${category}` as keyof typeof Styles
    const trendsClass = Styles[trendsKey]
    if (trendsClass) base.push(trendsClass)

    return base.join(' ')
  }, [category])

  const flexDirection = useMemo<'row' | 'column'>(() => {
    const isColumn =
      category === 'Business' ||
      category === 'Finance' ||
      category === 'News' ||
      category === 'Sport' ||
      category === 'Videos' ||
      isDesign ||
      category === 'Music' ||
      category === 'Books' ||
      category === 'Games' ||
      category === 'Shopping'
    return isColumn ? 'column' : 'row'
  }, [category, isDesign])

  if (dataTrends || category === 'Local') {
    const credits = dataTrends?.credits_title
      ? {
          title: dataTrends.credits_title ?? '',
          url: dataTrends.credits_url ?? '',
        }
      : undefined

    return (
      <WidgetTemplate title={title || t('trends')} credits={credits}>
        {category === 'Local' && <ButtonGeolocation />}

        <ul
          className={`${classNameContainer} ${isTagCloud ? Styles.tagCloud : ''}`}>
          {dataTrends?.data?.map((item, index) => (
            <li
              className={isTagCloud ? Styles.tagCloudItem : undefined}
              key={`${item?.title}-${index}`}>
              {isTagCloud ? (
                <button
                  className={Styles.tag}
                  onClick={() => handleTrendClick(item)}
                  style={{
                    fontSize: `${getTagFontSize(index, dataTrends.data.length)}rem`,
                  }}
                  type="button">
                  {item.title}
                </button>
              ) : (
                <Card
                  title={item.title}
                  imageUrl={item.image}
                  onClick={() => handleTrendClick(item)}
                  flexDirection={flexDirection}
                />
              )}
              {isDesign &&
                item.author &&
                item.authorUrl &&
                item.photoUrl && (
                  <p className={Styles.photoAttribution}>
                    Photo by{' '}
                    <a
                      href={item.authorUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      {item.author}
                    </a>{' '}
                    on{' '}
                    <a
                      href={item.photoUrl}
                      target="_blank"
                      rel="noopener noreferrer">
                      Unsplash
                    </a>
                  </p>
                )}
            </li>
          ))}
        </ul>
      </WidgetTemplate>
    )
  }

  if (errorTrends) {
    return (
      <WidgetTemplate title={title || t('trends')}>
        <Button
          color="black"
          url={`mailto:feedback@aspiral.app?subject=Error on API of category ${category}`}>
          <>{t('feedback.title') + ' API ' + category}</>
        </Button>
      </WidgetTemplate>
    )
  }

  return null
}
