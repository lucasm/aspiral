import axios from 'axios'
import { NextResponse } from 'next/server'

import { ITrends } from '@/interfaces/trends'
import { ALLOWED_COUNTRY_CODES } from '@/utils/locales'

export async function GET(request: Request): Promise<NextResponse> {
  const country = new URL(request.url).searchParams.get('country')

  if (!country) {
    return NextResponse.json(
      { message: 'Missing parameter COUNTRY_CODE' },
      { status: 400 }
    )
  }

  // Defensive normalization and validation
  const normCountry = typeof country === 'string' ? country.toLowerCase() : ''
  if (!ALLOWED_COUNTRY_CODES.includes(normCountry)) {
    return NextResponse.json(
      { message: 'Invalid COUNTRY_CODE' },
      { status: 400 }
    )
  }

  const url = `https://rss.applemarketingtools.com/api/v2/${normCountry}/music/most-played/32/albums.json`

  try {
    const { data } = await axios.get(url)

    const trends = data.feed.results.map(
      (item: { artistName: string; name: string; artworkUrl100: string }) => ({
        title: `${item.artistName} - ${item.name}`,
        image: item.artworkUrl100.replace('100x100bb.jpg', '500x500bb.jpg'),
      })
    )

    const responsePayload: ITrends = {
      credits_title: 'Apple Music',
      credits_url: 'https://www.apple.com/apple-music/',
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

// 'https://ws.audioscrobbler.com/2.0/?method=chart.gettoptracks&limit=12&api_key=' +
// process.env.NEXT_PUBLIC_API_LASTFM +
// '&format=json'

// for (var i in data.feed.results) {
//   a.push({
//     title: data.tracks.track[i].artist.name + ': ' + data.tracks.track[i].name,
//   })
// }
