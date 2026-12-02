import axios from 'axios'
import { NextResponse } from 'next/server'

import type { ITrends } from '@/interfaces/trends'

export async function GET(): Promise<NextResponse> {
  const url =
    'https://api.github.com/search/repositories?q=pushed:%3E2026-11-19+stars:%3E500&sort=stars&order=desc'

  try {
    const { data } = await axios.get(url)

    const trends = data.items.slice(0, 22).map(
      (item: {
        full_name: string
        html_url: string
        owner: {
          avatar_url: string
        }
      }) => ({
        title: `${item.full_name}`,
        url: item.html_url,
        image: item.owner.avatar_url,
      })
    )

    const responsePayload: ITrends = {
      credits_title: 'GitHub',
      credits_url: 'https://github.com/',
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
