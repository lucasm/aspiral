import axios from 'axios'
import { NextResponse } from 'next/server'
import validator from 'validator'

import { ITrends } from '@/interfaces/trends'

export async function GET(request: Request): Promise<NextResponse> {
  const country = new URL(request.url).searchParams.get('country')

  function removeSubstrings(label: string): string {
    return (
      label
        // BR
        .replace(/^Vagas em\s*/, '')
        // US
        .replace(/\s*Jobs$/, '')
    )
  }

  if (!country) {
    return NextResponse.json(
      { message: 'Missing parameter "country" (country code' },
      { status: 400 }
    )
  }

  const countryLowerCase = country.toString().toLowerCase()

  if (
    !validator.isAlpha(countryLowerCase) ||
    !validator.isLength(countryLowerCase, { min: 2, max: 2 })
  ) {
    return NextResponse.json(
      { message: 'Invalid "country" (country code' },
      { status: 400 }
    )
  }

  const url = `https://api.adzuna.com/v1/api/jobs/${countryLowerCase}/categories?app_id=${process.env.ADZUNA_APP_ID}&app_key=${process.env.ADZUNA_API_KEY}`

  try {
    const { data } = await axios.get(url)

    const trends = data.results.slice(0, 22).map((item: { label: string }) => ({
      title: removeSubstrings(item.label),
    }))

    const responsePayload: ITrends = {
      credits_title: 'Adzuna',
      credits_url: 'https://adzuna.com',
      data: trends,
    }

    return NextResponse.json(responsePayload)
  } catch (error) {
    console.error('Error fetching Job data:', error)
    return NextResponse.json(
      {
        message: 'Error fetching Job data',
        error: error,
      },
      { status: 500 }
    )
  }
}
