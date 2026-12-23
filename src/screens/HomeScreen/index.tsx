import React from "react";
import { Box, Text } from "@src/components";
import { HomeGetAllGuidesQuery } from "@src/gql_types";
import { pageHOC } from "@src/wrappers/pageHOC";
import GuidesGrid from "./patterns/GuidesGrid";
import ScreenHeroContainer from "@src/patterns/ScreenHeroContainer";
import { GuidesFilter } from "./patterns/GuidesFilter/GuidesFilter";
import { matchesFilter } from "./matchesFilter";
import { useI18n } from "@src/infra/i18n";

interface HomeScreenProps {
  guides: HomeGetAllGuidesQuery["guides"];
}

function HomeScreen({ guides }: HomeScreenProps) {
  const [filter, setFilter] = React.useState("all");
  const i18n = useI18n();
  const categories = i18n.contentRaw("GUIDE.FILTERS");
  const filters = categories.filter(({ value }) =>
    guides.some((guide) => matchesFilter(guide.tags, value, categories))
  );

  return (
    <ScreenHeroContainer>
      <Box
        styleSheet={{
          width: "100%",
          maxWidth: "1200px",
          marginTop: { xs: "48px", md: "80px" },
          marginHorizontal: "auto",
        }}
      >
        <Text
          tag="h2"
          styleSheet={{
            marginBottom: "18px",
            fontWeight: "300",
            fontSize: { xs: "26px", md: "34px" },
            lineHeight: "1.1",
          }}
          i18nKey="MENU.GUIDES"
        />
        <GuidesFilter filters={filters} filter={filter} setFilter={setFilter} />
        <GuidesGrid tagToFilter={filter} guides={guides} />
      </Box>
    </ScreenHeroContainer>
  );
}

export default pageHOC(HomeScreen);
