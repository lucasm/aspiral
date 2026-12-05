import { ISearchCategory } from '@/interfaces/search'

import SearchNav from '../SearchNav'

interface Props {
  categories: ISearchCategory[]
  selectedCategory: ISearchCategory
}

const MenuNavHorizontal = ({ categories, selectedCategory }: Props) => (
  <nav aria-label="Navegação por categorias">
    <SearchNav
      data={{ categories }}
      variant="horizontal"
      selectedCategory={selectedCategory}
    />
  </nav>
)

export default MenuNavHorizontal
