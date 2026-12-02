import axios from 'axios'
import { NextResponse } from 'next/server'

export async function GET(request: Request): Promise<NextResponse> {
  const { searchParams } = new URL(request.url)
  const locale = searchParams.get('locale')
  const term = searchParams.get('term')

  if (!locale || !term) {
    return new NextResponse(
      'Missing parameters. LOCALE and TERM are required.',
      { status: 405 }
    )
  }

  const api = new URL('https://api.bing.com/osjson.aspx')
  api.searchParams.set('market', locale)
  api.searchParams.set('query', term)

  try {
    const { data } = await axios.get(api.toString())
    return NextResponse.json(data[1])
  } catch (error) {
    console.error('Error fetching search suggestions:', error)
    return NextResponse.json(
      { err: error instanceof Error ? error.message : String(error) },
      { status: 400 }
    )
  }
}
