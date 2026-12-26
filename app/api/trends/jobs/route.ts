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

  if (
    countryLowerCase === 'us' &&
    process.env.US_JOB_SUGGESTIONS === 'sample'
  ) {
    return sampleJobTitles()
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

async function sampleJobTitles(): Promise<NextResponse> {
  try {
    const { data } = await axios.get(
      'https://api.thejobsapi.com/v1/demo/jobs?limit=50',
      { timeout: 5000 }
    )
    const titles = new Set<string>()
    for (const job of data.jobs) {
      if (typeof job?.title !== 'string') continue
      const title = job.title.trim()
      if (title) titles.add(title)
      if (titles.size === 22) break
    }

    const suggestions: ITrends = {
      credits_title: 'The Jobs API (US sample)',
      credits_url: 'https://thejobsapi.com/',
      data: Array.from(titles, (title) => ({ title })),
    }
    return NextResponse.json(suggestions, {
      headers: { 'Cache-Control': 'public, s-maxage=300' },
    })
  } catch {
    return NextResponse.json(
      { message: 'Could not load sample job titles' },
      { status: 502 }
    )
  }
}
