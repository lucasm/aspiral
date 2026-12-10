interface Props {
  category: string
}

const BlurBackground = ({ category }: Readonly<Props>) => {
  let background: string

  switch (category) {
    case 'Tech':
    case 'Apps':
    case 'Code':
    case 'Torrent':
    case 'Web':
    case 'AI':
    case 'Darknet':
      background = 'bg-[var(--color-blue)]'
      break
    case 'News':
    case 'Fact-Check':
      background = 'bg-[var(--color-red)]'
      break
    case 'Business':
    case 'Job':
    case 'Startups':
    case 'Real-State':
      background = 'bg-[var(--color-green)]'
      break
    case 'Sport':
    case 'Legal':
    case 'Books':
      background = 'bg-[var(--color-yellow)]'
      break
    case 'Culture':
    case 'Music':
    case 'Videos':
    case 'Games':
      background = 'bg-[var(--color-purple)]'
      break
    case 'Celebrity':
    case 'Design':
      background = 'bg-[var(--color-pink)]'
      break
    case 'Shopping':
    case 'Social':
      background = 'bg-[var(--color-orange)]'
      break
    case 'Local':
      background = 'bg-[var(--color-blueocean)]'
      break
    case 'Academic':
    case 'Science':
    case 'Health':
      background = 'bg-[var(--color-cyan)]'
      break
    default:
      background =
        'bg-[linear-gradient(270deg,var(--color-purple)_5%,var(--color-pink)_10%,var(--color-red)_30%,var(--color-orange)_40%,var(--color-yellow)_65%,var(--color-green)_70%,var(--color-blue)_85%)]'
  }

  return (
    <div
      className={`
        fixed -top-4 left-1/2 -translate-x-1/2 -z-10

        w-[100%] h-[50%] blur-xl md:blur-2xl opacity-90

        ${background}
        `}></div>
  )
}

export default BlurBackground
