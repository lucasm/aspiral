import {
  ArrowDownToLine,
  Astroid,
  Atom,
  AtSign,
  Book,
  Briefcase,
  ChartNoAxesCombined,
  CircleCheckBig,
  CodeXml,
  Cpu,
  Gamepad2,
  Globe,
  GraduationCap,
  Handbag,
  Heart,
  Hexagon,
  Image,
  Landmark,
  MapPin,
  Martini,
  Music,
  Package,
  Rocket,
  Rss,
  Search,
  SquareDashed,
  SquarePlay,
  Star,
  Trophy,
  type LucideIcon,
} from 'lucide-react'
import type { ComponentType } from 'react'

type CategoryIconComponent = ComponentType<any> | LucideIcon

export const getCategoryIcon = (
  categoryName: string
): CategoryIconComponent => {
  switch (categoryName) {
    case 'Home':
      return Search
    case 'AI':
      return Astroid
    case 'Web':
      return Globe
    case 'Design':
      return Image
    case 'Videos':
      return SquarePlay
    case 'Music':
      return Music
    case 'Social':
      return AtSign
    case 'Local':
      return MapPin
    case 'Academic':
      return GraduationCap
    case 'Shopping':
      return Handbag
    case 'News':
      return Rss
    case 'Job':
      return Briefcase
    case 'Code':
      return CodeXml
    case 'Legal':
      return Landmark
    case 'Apps':
      return Package
    case 'Business':
      return ChartNoAxesCombined
    case 'Games':
      return Gamepad2
    case 'Torrent':
      return ArrowDownToLine
    case 'Darknet':
      return Hexagon
    case 'Sport':
      return Trophy
    case 'Science':
      return Atom
    case 'Celebrity':
      return Martini
    case 'Culture':
      return Star
    case 'Health':
      return Heart
    case 'Tech':
      return Cpu
    case 'Fact-Check':
      return CircleCheckBig
    case 'Startups':
      return Rocket
    case 'Books':
      return Book
    default:
      return SquareDashed
  }
}
