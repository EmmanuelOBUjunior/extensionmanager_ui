import type { FilterTypes } from "../../types/types"

interface FilterButtonsProps{
    activeFilter: FilterTypes,
    onFilterChange: (filter: FilterTypes) => void;
}
const FilterButtons = () => {
  return (
    <div>
      
    </div>
  )
}
FilterButtons.displayName = 'FilterButtons'
export default FilterButtons
