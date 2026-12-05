'use client'

import { useTranslations } from 'next-intl'
import { startTransition, useEffect, useState } from 'react'

const greetingKeys = [
  'welcome.greeting1',
  'welcome.greeting2',
  'welcome.greeting3',
] as const

const Welcome = () => {
  const t = useTranslations('t')
  const [greetingKey, setGreetingKey] = useState<(typeof greetingKeys)[number]>(
    greetingKeys[0]
  )

  useEffect(() => {
    const randomIndex = Math.floor(Math.random() * greetingKeys.length)
    startTransition(() => setGreetingKey(greetingKeys[randomIndex]))
  }, [])

  const greeting = t(greetingKey)

  return <h1>{greeting}</h1>
}

export default Welcome
