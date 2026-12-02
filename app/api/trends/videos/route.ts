import axios from 'axios'
import { NextResponse } from 'next/server'

import type { ITrends } from '@/interfaces/trends'

export async function GET(request: Request): Promise<NextResponse> {
  const country = new URL(request.url).searchParams.get('country')

  if (!country) {
    return NextResponse.json(
      { message: 'Missing parameter: COUNTRY_CODE is required.' },
      { status: 400 }
    )
  }

  const url = `https://api.themoviedb.org/3/trending/all/day?language=${country}&api_key=${process.env.TMDB_API_KEY}`

  try {
    const { data } = await axios.get(url)

    const trends = data.results.map(
      (item: { title?: string; name?: string; poster_path: string }) => ({
        title: item.title || item.name,
        image: `https://image.tmdb.org/t/p/w500/${item.poster_path}`,
      })
    )

    const responsePayload: ITrends = {
      credits_title: 'TMDB',
      credits_url: 'https://www.themoviedb.org/',
      data: trends,
    }

    return NextResponse.json(responsePayload)
  } catch (error) {
    console.error('Error fetching data:', error)
    return NextResponse.json(
      {
        message: 'Error fetching data',
        error: error,
      },
      { status: 500 }
    )
  }
}

// https://www.googleapis.com/youtube/v3/videos?part=snippet&chart=mostPopular&regionCode=' + country + '&maxResults=16&key=
