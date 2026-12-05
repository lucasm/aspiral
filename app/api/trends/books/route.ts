import axios from 'axios'
import { NextResponse } from 'next/server'

import { ITrends } from '@/interfaces/trends'
import { ALLOWED_COUNTRY_CODES } from '@/utils/locales'

interface IAppleBooksResponse {
  feed: {
    results: {
      name: string
      artistName: string
      artworkUrl100: string
    }[]
  }
}

export async function GET(request: Request): Promise<NextResponse> {
  const country = new URL(request.url).searchParams.get('country')

  if (!country) {
    return NextResponse.json(
      { message: 'Missing parameter COUNTRY_CODE' },
      { status: 400 }
    )
  }

  const normalizedCountry = country.toLowerCase()
  if (!ALLOWED_COUNTRY_CODES.includes(normalizedCountry)) {
    return NextResponse.json(
      { message: 'Invalid COUNTRY_CODE' },
      { status: 400 }
    )
  }

  const url = `https://rss.marketingtools.apple.com/api/v2/${normalizedCountry}/books/top-paid/32/books.json`

  try {
    const { data } = await axios.get<IAppleBooksResponse>(url)
    const trends = data.feed.results.map((item) => ({
      title: `${item.name} - ${item.artistName}`,
      image: item.artworkUrl100.replace(
        /\/100x(\d+)(bb\.[^/]+)$/,
        (_match, height: string, suffix: string) =>
          `/600x${Number(height) * 6}${suffix}`
      ),
    }))

    const responsePayload: ITrends = {
      credits_title: 'Apple Books',
      credits_url: 'https://www.apple.com/apple-books/',
      data: trends,
    }

    return NextResponse.json(responsePayload)
  } catch (error) {
    console.error('Error fetching Apple Books data:', error)
    return NextResponse.json(
      { message: 'Error fetching data from Apple Books' },
      { status: 500 }
    )
  }
}
