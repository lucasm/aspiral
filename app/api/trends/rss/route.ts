import { NextResponse } from 'next/server'
import Parser from 'rss-parser'

import type { ITrends } from '@/interfaces/trends'

interface FeedImageField {
  $?: {
    url?: string
  }
}

interface RssFeedItem {
  thumbnail?: FeedImageField
  mediaContent?: FeedImageField
  contentEncoded?: string
}

interface RssFeedConfiguration {
  url: string
  creditsTitle: string
  creditsUrl: string
  itemLimit: number
  enlargeThumbnail?: boolean
  proxyTrivelaImages?: boolean
}

interface CountryFeedConfiguration {
  default: RssFeedConfiguration
  [country: string]: RssFeedConfiguration
}

type RssCategory = 'business' | 'news' | 'sport'

const rssFeeds: Record<RssCategory, CountryFeedConfiguration> = {
  business: {
    BR: {
      url: 'https://valor.globo.com/rss/valor',
      creditsTitle: 'Valor Econômico',
      creditsUrl: 'https://valor.globo.com/',
      itemLimit: 16,
    },
    default: {
      url: 'https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=100003114',
      creditsTitle: 'CNBC',
      creditsUrl: 'https://cnbc.com/',
      itemLimit: 16,
    },
  },
  news: {
    BR: {
      url: 'https://feeds.bbci.co.uk/portuguese/rss.xml',
      creditsTitle: 'BBC News Brasil',
      creditsUrl: 'https://www.bbc.com/portuguese',
      itemLimit: 15,
      enlargeThumbnail: true,
    },
    CN: {
      url: 'https://www.chinanews.com.cn/rss/scroll-news.xml',
      creditsTitle: 'China News',
      creditsUrl: 'https://www.chinanews.com.cn/',
      itemLimit: 15,
    },
    RU: {
      url: 'https://lenta.ru/rss',
      creditsTitle: 'Lenta.ru',
      creditsUrl: 'https://lenta.ru',
      itemLimit: 15,
    },
    default: {
      url: 'https://rss.nytimes.com/services/xml/rss/nyt/World.xml',
      creditsTitle: 'The New York Times',
      creditsUrl: 'https://www.nytimes.com/',
      itemLimit: 15,
    },
  },
  sport: {
    BR: {
      url: 'https://trivela.com.br/feed/',
      creditsTitle: 'Trivela',
      creditsUrl: 'https://trivela.com.br/',
      itemLimit: 15,
      proxyTrivelaImages: true,
    },
    default: {
      url: 'https://www.si.com/feed',
      creditsTitle: 'Sports Illustrated',
      creditsUrl: 'https://www.si.com/',
      itemLimit: 15,
    },
  },
}

const parser = new Parser<Record<string, unknown>, RssFeedItem>({
  customFields: {
    item: [
      ['media:thumbnail', 'thumbnail'],
      ['media:content', 'mediaContent'],
      ['content:encoded', 'contentEncoded'],
    ],
  },
})

const isRssCategory = (category: string | null): category is RssCategory =>
  category === 'business' || category === 'news' || category === 'sport'

const getImageUrl = (
  item: Parser.Item & RssFeedItem,
  configuration: RssFeedConfiguration
) => {
  const contentImage = item.contentEncoded?.match(
    /<img\b[^>]*\bsrc=["']([^"']+)["']/i
  )?.[1]
  const thumbnail = item.thumbnail?.$?.url
  const image = thumbnail
    ? configuration.enlargeThumbnail
      ? thumbnail.replace('/240/', '/420/')
      : thumbnail
    : (item.mediaContent?.$?.url ?? item.enclosure?.url ?? contentImage)

  if (!image) {
    return undefined
  }

  try {
    const url = new URL(image.replace(/&amp;/g, '&'))
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return undefined
    }

    if (url.hostname === 'trivela.com.br') {
      const encodedSource = url.pathname.match(
        /\/filters:format\([^)]*\)\/(.+)$/
      )?.[1]

      if (encodedSource) {
        const source = new URL(decodeURIComponent(encodedSource))
        if (source.hostname === 'media.trivela.com.br') {
          return source.toString()
        }
      }
    }

    return url.toString()
  } catch {
    return undefined
  }
}

export async function GET(request: Request): Promise<NextResponse> {
  const searchParams = new URL(request.url).searchParams
  const country = searchParams.get('country')
  const category = searchParams.get('category')

  if (!country) {
    return NextResponse.json(
      { message: 'Erro: Parâmetro COUNTRY ausente.' },
      { status: 400 }
    )
  }

  if (!isRssCategory(category)) {
    return NextResponse.json(
      { message: 'Erro: Parâmetro CATEGORY inválido.' },
      { status: 400 }
    )
  }

  const categoryFeeds = rssFeeds[category]
  const configuration = categoryFeeds[country] ?? categoryFeeds.default

  try {
    const feed = await parser.parseURL(configuration.url)
    const response: ITrends = {
      credits_title: configuration.creditsTitle,
      credits_url: configuration.creditsUrl,
      data: feed.items.slice(0, configuration.itemLimit).map((item) => {
        const image = getImageUrl(item, configuration)
        const displayImage =
          configuration.proxyTrivelaImages &&
          image?.startsWith('https://media.trivela.com.br/main/')
            ? `/api/trends/rss/image?src=${encodeURIComponent(image)}`
            : image

        return {
          title: item.title || 'No title',
          url: item.link || item.guid || '#',
          ...(displayImage ? { image: displayImage } : {}),
        }
      }),
    }

    return NextResponse.json(response)
  } catch (error) {
    console.error('Erro ao buscar tendências RSS:', error)
    return NextResponse.json(
      {
        message: 'Erro ao buscar tendências RSS.',
        error: error instanceof Error ? error.message : 'Erro desconhecido',
      },
      { status: 500 }
    )
  }
}
