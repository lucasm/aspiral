import axios from 'axios'
import { NextResponse } from 'next/server'

export async function GET(request: Request): Promise<NextResponse> {
  const url = new URL(request.url).searchParams.get('url')

  if (!url) {
    return new NextResponse('Missing parameters. URL: ' + url, {
      status: 405,
    })
  }

  const api = new URL('https://api.privacymonitor.com/score/')
  api.searchParams.set('q', url)

  try {
    const { data } = await axios.get(api.toString())
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching Privacy Monitor data:', error)
    return NextResponse.json(
      { err: error instanceof Error ? error.message : String(error) },
      { status: 400 }
    )
  }
}
