import { memo } from "react";
import type { FilterTypes } from "../../types/types";
import { Button } from "antd";
import './FilterButtons.css'

interface FilterButtonsProps {
  activeFilter: FilterTypes;
  onFilterChange: (filter: FilterTypes) => void;
  lightTheme?: boolean
}

const FILTER_OPTIONS = [
  { key: "all" as FilterTypes, label: "All" },
  { key: "active" as FilterTypes, label: "Active" },
  { key: "inactive" as FilterTypes, label: "Inactive" },
] as const;

const FilterButtons: React.FC<FilterButtonsProps> = memo(
  ({ activeFilter, onFilterChange ,lightTheme}) => {
    return (
      <div className="filter-buttons">
        {FILTER_OPTIONS.map(({ key, label }) => (
          <Button
            key={key}
            type={activeFilter === key ? "primary" : "default"}
            className={`filter-btn ${!lightTheme && 'dark'}`}
            onClick={() => onFilterChange(key)}
          >
            {label}
          </Button>
        ))}
      </div>
    );
  }
);

FilterButtons.displayName = "FilterButtons";
export default FilterButtons;
