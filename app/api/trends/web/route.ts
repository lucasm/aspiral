import { NextResponse } from 'next/server'
import Parser from 'rss-parser'

import type { ITrends } from '@/interfaces/trends'

const parser = new Parser({
  customFields: {
    item: [['ht:picture', 'picture']],
  },
})

export async function GET(request: Request): Promise<NextResponse> {
  let country = new URL(request.url).searchParams.get('country')

  if (!country) {
    return NextResponse.json(
      { message: 'Missing parameter: COUNTRY is required.' },
      { status: 400 }
    )
  }

  // if China is requested, use Hong Kong instead
  if (country === 'CN') {
    country = 'HK'
  }

  const url = `https://trends.google.com/trending/rss?geo=${country}`

  try {
    const data = await parser.parseURL(url)
    const trends = data.items.map((item: { title?: string }) => ({
      //picture: string
      title: item.title || 'No title',
      //   image: item.picture,
    }))

    const responsePayload: ITrends = {
      credits_title: 'Google',
      credits_url: 'https://www.google.com/',
      data: trends,
    }

    return NextResponse.json(responsePayload)
  } catch (error) {
    console.error('Error fetching data:', error)
    return NextResponse.json(
      {
        message: 'Error fetching data.',
        error: error,
      },
      { status: 500 }
    )
  }
}
