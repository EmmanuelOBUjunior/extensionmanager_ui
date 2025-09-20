import { memo } from "react";
import type { FilterTypes } from "../../types/types";
import { Button, ConfigProvider } from "antd";
import "./FilterButtons.css";

interface FilterButtonsProps {
  activeFilter: FilterTypes;
  onFilterChange: (filter: FilterTypes) => void;
  lightTheme?: boolean;
}

const FILTER_OPTIONS = [
  { key: "all" as FilterTypes, label: "All" },
  { key: "active" as FilterTypes, label: "Active" },
  { key: "inactive" as FilterTypes, label: "Inactive" },
] as const;

const FilterButtons: React.FC<FilterButtonsProps> = memo(
  ({ activeFilter, onFilterChange, lightTheme }) => {
    return (
      <div className="filter-buttons">
        {FILTER_OPTIONS.map(({ key, label }) => (
          <ConfigProvider
            theme={{
              inherit: true,
              components: {
                Button: {
                  defaultBg: lightTheme
                    ? "hsl(200, 60%, 99%)"
                    : "hsla(226, 20%, 21%, 1.00)",
                  defaultHoverColor: lightTheme
                    ? "hsl(226, 11%, 37%)"
                    : "hsl(0, 0%, 78%)",
                  defaultHoverBg: lightTheme ? "hsla(0, 0%, 98%, 0.50)" : "hsla(0, 2%, 43%, 0.50)",
                },
              },
            }}
          >
            <Button
              key={key}
              type={activeFilter === key ? "primary" : "default"}
              className={`filter-btn ${!lightTheme && "dark"}`}
              onClick={() => onFilterChange(key)}
            >
              {label}
            </Button>
          </ConfigProvider>
        ))}
      </div>
    );
  }
);

FilterButtons.displayName = "FilterButtons";
export default FilterButtons;
