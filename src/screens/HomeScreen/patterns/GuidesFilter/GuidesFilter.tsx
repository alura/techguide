import React from "react";
import { Box } from "@src/components";
import styled from "styled-components";
import { Categories } from "../../matchesFilter";
import { colors, labelStyle } from "@src/theme/tokens";

const FilterTag = styled.label`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 36px;
  padding: 8px 14px;
  font-family: ${labelStyle.fontFamily};
  font-size: 12px;
  font-weight: ${labelStyle.fontWeight};
  line-height: 1;
  letter-spacing: ${labelStyle.letterSpacing};
  text-transform: ${labelStyle.textTransform};
  color: ${colors.text};
  border: 1px solid ${colors.lineStrong};
  border-radius: 999px;
  cursor: pointer;
  transition: all 0.2s ease-in-out;
  &:hover {
    border-color: ${colors.title};
  }
  &[aria-selected="true"] {
    color: ${colors.onSelected};
    background: ${colors.selected};
    border-color: ${colors.selected};
  }
`;

interface GuidesFilterProps {
  filters: Categories;
  filter: string;
  // eslint-disable-next-line no-unused-vars
  setFilter: (filter: string) => void;
}
export function GuidesFilter({
  filters,
  filter,
  setFilter,
}: GuidesFilterProps) {
  return (
    <Box
      styleSheet={{
        display: "flex",
        flexDirection: "row",
        flexWrap: "wrap",
        gap: "8px",
        marginBottom: "20px",
      }}
      role="tablist"
      aria-orientation="horizontal"
    >
      {filters.map(({ label, value }) => (
        <FilterTag
          tabIndex={0}
          htmlFor={`filterradio_${value}`}
          key={value}
          onKeyPress={(event) => {
            if (event.key === "Enter" || event.key === " ")
              event.currentTarget.click();
          }}
          role="tab"
          aria-selected={filter === value ? true : false}
        >
          <Box
            id={`filterradio_${value}`}
            tag="input"
            type="radio"
            name="guide-filter"
            checked={filter === value}
            value={value}
            onChange={(event) => setFilter(event.target.value)}
            styleSheet={{
              display: "none",
            }}
          />
          <span>{label}</span>
        </FilterTag>
      ))}
    </Box>
  );
}
