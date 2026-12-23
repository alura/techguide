import React from "react";
import { Box, Link, Text } from "@src/components";
import { HomeGetAllGuidesQuery } from "@src/gql_types";
import styled from "styled-components";
import { useI18n } from "@src/infra/i18n";
import { areaColor, colors, fonts } from "@src/theme/tokens";

const StyledBox = styled.li<any>`
  display: flex;
  flex: 1;
  text-align: center;
  justify-content: center;
  cursor: pointer;
  height: 100%;
  flex: 0 0 calc(100% - 16px);
  align-items: center;
  height: 7.9706rem;
  font-family: ${fonts.title};
  font-weight: 400;
  line-height: 1.2;
  border-radius: 14px;
  box-shadow: inset 0 0 0 1px ${colors.lineStrong};
  text-align: center;
  margin-bottom: 0.5em;
  font-size: 1.0625rem;
  background: linear-gradient(145.25deg, transparent 4.09%, transparent 81.45%);
  position: relative;
  &::after {
    content: "";
    width: 100%;
    height: 100%;
    background: ${({ $area }) => $area};
    border-radius: 14px;
    cursor: pointer;
    position: absolute;
    z-index: -1;
    opacity: 0.28;
    transition: opacity 0.2s;
  }
  &:hover {
    color: ${colors.onSelected};
    &::after {
      opacity: 1;
    }
  }
  @media screen and (min-width: 768px) {
    flex: 0 0 calc(25% - 16px);
  }
`;

interface GuidesGridProps {
  tagToFilter: string;
  guides: HomeGetAllGuidesQuery["guides"];
}
export default function GuidesGrid({ guides, tagToFilter }: GuidesGridProps) {
  const [displayAll, setDisplayAll] = React.useState(false);
  const i18n = useI18n();
  const guideFilterTags = (i18n.contentRaw("GUIDE.FILTERS") as any).map(
    ({ value }) => value
  );
  const limit = 12;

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
  const showAllIsVisible = guidesToDisplay.length > limit;

  return (
    <ListOfGuides>
      {guidesToDisplay.length === 0 && (
        <Box>
          <Text>{i18n.content("GUIDES.NOT.FOUND")}</Text>
        </Box>
      )}
      {(displayAll ? guidesToDisplay : guidesToDisplay.slice(0, limit)).map(
        (guide) => (
          <Guide
            key={guide.slug}
            area={areaColor(guide.tags, colors.textMuted)}
          >
            <Link
              href={`/path/${guide.slug}`}
              styleSheet={{
                display: "flex",
                textDecoration: "none",
                flex: "1",
                width: "100%",
                height: "100%",
                padding: "0 8px",
                justifyContent: "center",
                hover: { opacity: "1 !important" },
              }}
            >
              {guide.name}
            </Link>
          </Guide>
        )
      )}
      {showAllIsVisible && !displayAll && (
        <Box
          styleSheet={{
            width: {
              xs: "calc(100% - 12px)",
            },
            fontSize: "23px",
          }}
        >
          <Guide>
            <Box
              tag="button"
              onClick={() => {
                setDisplayAll(!displayAll);
              }}
              styleSheet={{
                width: "100%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "92px",
                backgroundColor: "transparent",
                color: "inherit",
                border: "none",
                cursor: "pointer",
              }}
            >
              {i18n.content("GUIDES.SHOW_ALL")}
            </Box>
          </Guide>
        </Box>
      )}
    </ListOfGuides>
  );
}

function ListOfGuides({ children }: { children: React.ReactNode }) {
  return (
    <Box
      tag="ul"
      styleSheet={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        flexDirection: "row",
        alignItems: {
          xs: "flex-start",
          md: "center",
        },
        gridTemplateColumns: {
          xs: "initial",
          md: "repeat(4,1fr)",
        },
        gridColumnGap: {
          xs: "initial",
          md: "16px",
        },
        gridRowGap: {
          xs: "initial",
          md: "16px",
        },
        color: colors.title,
        marginTop: "3.125em",
        marginHorizontal: "auto",
        borderRadius: "0.875rem",
        position: "relative",
        padding: {
          xs: "1.375em",
          md: "1.5625em 1.5em",
        },
        maxWidth: {
          xs: "275px",
          md: "800px",
        },
        width: "100%",
        zIndex: "2",
        border: `1px solid ${colors.line}`,
      }}
    >
      {children}
    </Box>
  );
}

interface GuideProps {
  area?: string;
  children: React.ReactNode;
}
function Guide({ area = colors.textMuted, children }: GuideProps) {
  return <StyledBox $area={area}>{children}</StyledBox>;
}
