import { Link } from '@/i18n/routing'
import { ISearchCategory } from '@/interfaces/search'
import { getCategoryIcon } from '@/utils/getCategoryIcon'
import { normalizeId } from '@/utils/normalizeId'

import Style from './SearchNav.module.css'

interface Props {
  data: { categories: ISearchCategory[] }
  variant?: 'vertical' | 'cards' | 'horizontal'
  selectedCategory?: ISearchCategory
}

const SearchNav = ({ data, variant, selectedCategory }: Props) => {
  const navClass = `${Style.nav} ${variant && Style[variant]}`

  const hasActiveClass = (categoryName: string) => {
    return selectedCategory?.name === categoryName && variant !== 'cards'
  }

  return (
    <div className={navClass}>
      <ul>
        {data.categories?.map(
          (category, index) =>
            category?.active === true && (
              <li key={index}>
                <Link
                  className={hasActiveClass(category?.name) ? Style.active : ''}
                  href={
                    variant === 'horizontal' &&
                    category.name.toLowerCase() === 'home'
                      ? '/'
                      : '/' + normalizeId(category?.name)
                  }>
                  {variant !== 'horizontal' && (
                    <figure>
                      {(() => {
                        const IconComponent = getCategoryIcon(category?.name)
                        return <IconComponent />
                      })()}
                    </figure>
                  )}
                  <span>{category?.name_translated || category?.name}</span>
                </Link>
              </li>
            )
        )}
      </ul>
    </div>
  )
}

export default SearchNav
