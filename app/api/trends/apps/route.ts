import axios from 'axios'
import { NextResponse } from 'next/server'

import type { ITrends } from '@/interfaces/trends'

export async function GET(request: Request): Promise<NextResponse> {
  const country = new URL(request.url).searchParams.get('country')

  if (country) {
    const url =
      'https://rss.applemarketingtools.com/api/v2/' +
      String(country).toLowerCase() +
      '/apps/top-free/60/apps.json'

    try {
      const { data } = await axios.get(url)
      const trends: { title: string; image: string }[] = []

      data.feed.results.forEach(
        (item: { name: string; artworkUrl100: string }) => {
          trends.push({
            title: item.name,
            image: item.artworkUrl100.replace('100x100', '512x512'),
          })
        }
      )

      const responsePayload: ITrends = {
        credits_title: 'App Store',
        credits_url: 'https://www.apple.com/app-store/',
        data: trends,
      }

      return NextResponse.json(responsePayload)
    } catch (error) {
      console.error('Error fetching App Store data:', error)
      return NextResponse.json(
        { message: 'Error fetching data' },
        { status: 500 }
      )
    }
  } else {
    return new NextResponse('Missing parameters COUNTRY_CODE - ' + country, {
      status: 405,
    })
  }
}
