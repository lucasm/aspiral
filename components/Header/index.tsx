'use client'

import MenuAccountSettings from '@/components/MenuAccountSettings'
// import MenuNavigation from '@/components/MenuNavigation'
import { ISearchCategory } from '@/interfaces/search'
import { getLocaleData } from '@/utils/getLocaleData'

import Button from '../Button'
import { IconAspiral } from '../Icons'
import Style from './Header.module.css'
import MenuTapMobile from '../MenuTapMobile'

interface Props {
  locale: string
  category: ISearchCategory
}

const Header = ({ locale, category }: Props) => {
  const data = getLocaleData(locale)

  return (
    <header className={Style.header}>
      <div className={Style.buttonsContainer}>
        {/* Logo */}
        <Button
          url="/"
          color="transparent"
          translate="no"
          className={Style.logo}>
          <IconAspiral />
          Aspiral
        </Button>
      </div>

      {/* <MenuNavigation
        categories={data.categories}
        selectedCategory={category}
      /> */}

      <div className={Style.buttonsContainer}>
        <MenuTapMobile
          categories={data.categories}
          selectedCategory={category}
        />
        <MenuAccountSettings size="small" />
      </div>
    </header>
  )
}

export default Header
