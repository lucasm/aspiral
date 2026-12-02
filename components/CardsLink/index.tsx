import { useTranslations } from 'next-intl'
import { JSX } from 'react'

import { MessageSquare } from 'lucide-react'
import Button from '../Button'
import {
  IconDiscord,
  IconGitHub,
  IconInstagram,
  IconKofi,
  IconPatreon,
  IconX,
} from '../Icons'
import Styles from './CardsLink.module.css'

interface ICardsLink {
  title: string
  url: string
  icon: JSX.Element
  active: boolean
  internal?: boolean
}

export default function CardsLink() {
  const t = useTranslations('t')

  const cards: ICardsLink[] = [
    {
      title: 'Ko-fi',
      url: 'https://ko-fi.com/aspiralapp',
      icon: <IconKofi />,
      active: true,
    },
    {
      title: 'Patreon',
      url: 'https://patreon.com/aspiral',
      icon: <IconPatreon />,
      active: true,
    },
    {
      title: 'GitHub',
      url: 'https://github.com/lucasm/aspiral',
      icon: <IconGitHub />,
      active: true,
    },
    {
      title: t('feedback.title'),
      url: t('feedback.url'),
      icon: <MessageSquare />,
      active: true,
    },
    {
      title: 'X',
      url: 'https://x.com/aspiralapp',
      icon: <IconX />,
      active: false,
    },
    {
      title: 'Discord',
      url: 'https://discord.gg/gEDm5MU6pq',
      icon: <IconDiscord />,
      active: false,
    },
    {
      title: 'Instagram',
      url: 'https://instagram.com/aspiralapp',
      icon: <IconInstagram />,
      active: false,
    },
  ]

  return (
    <div className={Styles.cards}>
      {cards
        ?.filter((project) => project.active)
        .map((item) => (
          <Button
            size="medium"
            key={item.title}
            url={item.url}
            color="white"
            external={item.internal ? !item.internal : undefined}>
            <>
              {item.icon}
              {item.title}
            </>
          </Button>
        ))}
    </div>
  )
}
