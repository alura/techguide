import React from "react";
import { Link, Text } from "@src/components";
import { HomeGetAllGuidesQuery } from "@src/gql_types";
import styled from "styled-components";
import { useI18n } from "@src/infra/i18n";
import { areaOf, colors, fonts, labelStyle } from "@src/theme/tokens";

const LIMIT = 12;

const ListOfGuides = styled.ul`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 12px;
  list-style: none;
`;

const GuideCard = styled.li`
  display: flex;
  min-height: 132px;
  background: ${colors.surface};
  border: 1px solid ${colors.line};
  border-radius: 4px;
  transition: box-shadow 0.3s, border-color 0.3s;
  a {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: space-between;
    gap: 16px;
    padding: 16px 18px;
    text-decoration: none;
  }
  .area {
    font-family: ${labelStyle.fontFamily};
    font-weight: ${labelStyle.fontWeight};
    letter-spacing: ${labelStyle.letterSpacing};
    text-transform: ${labelStyle.textTransform};
    font-size: 12px;
  }
  .name {
    font-family: ${fonts.title};
    font-size: 18px;
    font-weight: 400;
    line-height: 1.2;
    color: ${colors.title};
    transition: color 0.3s;
  }
  .summary {
    font-size: 13px;
    color: ${colors.textMuted};
  }
  &:hover,
  &:focus-within {
    border-color: transparent;
    box-shadow: 0 0 0 2px ${colors.focus};
    .name {
      color: ${colors.accent};
    }
  }
`;

const ShowAllButton = styled.button`
  align-self: center;
  min-height: 44px;
  margin-top: 16px;
  padding: 0 20px;
  font-family: ${fonts.text};
  font-size: 16px;
  font-weight: 500;
  color: ${colors.title};
  background: ${colors.surface};
  border: 1px solid ${colors.lineStrong};
  border-radius: 8px;
  cursor: pointer;
  &:hover {
    background: ${colors.surfaceHover};
  }
`;

interface GuidesGridProps {
  tagToFilter: string;
  guides: HomeGetAllGuidesQuery["guides"];
}
export default function GuidesGrid({ guides, tagToFilter }: GuidesGridProps) {
  const [displayAll, setDisplayAll] = React.useState(false);
  const i18n = useI18n();
  const filters = i18n.contentRaw("GUIDE.FILTERS");
  const guideFilterTags = filters.map(({ value }) => value);

  const guidesToDisplay = guides.filter((guide) => {
    if (tagToFilter === "all") return true;
    if (guide.tags.includes(tagToFilter)) return true;
    if (
      tagToFilter === "others" &&
      !guide.tags.some((tag) => guideFilterTags.includes(tag))
    ) {
      return true;
    }

    return false;
  });
  const showAllIsVisible = guidesToDisplay.length > LIMIT && !displayAll;

  if (guidesToDisplay.length === 0) {
    return <Text>{i18n.content("GUIDES.NOT.FOUND")}</Text>;
  }

  return (
    <>
      <ListOfGuides>
        {(showAllIsVisible
          ? guidesToDisplay.slice(0, LIMIT)
          : guidesToDisplay
        ).map((guide) => {
          const area = areaOf(guide.tags, filters);
          return (
            <GuideCard key={guide.slug}>
              <Link
                href={`/path/${guide.slug}`}
                styleSheet={{
                  hover: { opacity: "1" },
                  focus: { opacity: "1" },
                }}
              >
                <span className="area" style={{ color: area.color }}>
                  {area.label}
                </span>
                <span className="name">{guide.name}</span>
                <span className="summary">
                  {i18n
                    .contentRaw("GUIDES.SUMMARY")
                    .replace("{levels}", guide.totalLevels)
                    .replace("{cards}", guide.totalCards)}
                </span>
              </Link>
            </GuideCard>
          );
        })}
      </ListOfGuides>
      {showAllIsVisible && (
        <ShowAllButton type="button" onClick={() => setDisplayAll(true)}>
          {i18n
            .contentRaw("GUIDES.SHOW_ALL")
            .replace("{n}", String(guidesToDisplay.length))}
        </ShowAllButton>
      )}
    </>
  );
}
