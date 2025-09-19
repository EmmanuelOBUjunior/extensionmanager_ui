import { memo } from "react";
import type { FilterTypes } from "../../types/types"

interface FilterButtonsProps{
    activeFilter: FilterTypes,
    onFilterChange: (filter: FilterTypes) => void;
}

const FILTER_OPTIONS=[
    { key: 'all' as FilterTypes, label: 'All' },
  { key: 'active' as FilterTypes, label: 'Active' },
  { key: 'inactive' as FilterTypes, label: 'Inactive' }
] as const

const FilterButtons:React.FC<FilterButtonsProps> = memo(({activeFilter, onFilterChange}) => {

  return (
    <div>
      
    </div>
  )
})

FilterButtons.displayName = 'FilterButtons'
export default FilterButtons
