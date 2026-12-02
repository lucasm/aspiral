import axios from 'axios'
import { NextResponse } from 'next/server'

export async function GET(request: Request): Promise<NextResponse> {
  const url = new URL(request.url).searchParams.get('url')

  if (!url) {
    return new NextResponse('Missing parameters. URL: ' + url, {
      status: 405,
    })
  }

  const api = new URL('https://api.websitecarbon.com/site')
  api.searchParams.set('url', url)

  try {
    const { data } = await axios.get(api.toString())
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching Website Carbon data:', error)
    return NextResponse.json(
      { err: error instanceof Error ? error.message : String(error) },
      { status: 400 }
    )
  }
}
