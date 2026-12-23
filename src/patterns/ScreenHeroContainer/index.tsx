import { Box } from "@src/components";
import React from "react";
import Footer from "../Footer";
import Menu from "../Menu";
import FirstContentSection from "./patterns/FirstContentSection";
import SecondContentSection from "./patterns/SecondContentSection";
import FAQContentSection from "./patterns/FAQContentSection";
import HeroTitle from "./patterns/HeroTitle";
import { PathScreenGetGuideBySlugQuery } from "@src/gql_types";
import { ThirdContentSection } from "./patterns/ThirdContentSection/ThirdContentSection";
import { colors } from "@src/theme/tokens";

interface ScreenHeroContainerProps {
  guide?: PathScreenGetGuideBySlugQuery["guide"];
  children: React.ReactNode;
}
export default function ScreenHeroContainer({
  guide,
  children,
}: ScreenHeroContainerProps) {
  return (
    <>
      <Menu />
      <Box
        tag="main"
        styleSheet={{
          flex: 1,
          justifyContent: "flex-start",
          background: colors.background,
          overflow: "hidden",
        }}
      >
        <Box
          styleSheet={{
            width: "100%",
            margin: "0 auto",
            paddingTop: { xs: "40px", md: "64px" },
            paddingHorizontal: {
              xs: "1rem",
              md: "2.5rem",
            },
            paddingBottom: {
              xs: "4rem",
              md: "6rem",
            },
          }}
        >
          <Box
            styleSheet={{
              position: "relative",
              justifyContent: "center",
              alignItems: "center",
              backgroundSize: "cover",
              color: colors.title,
            }}
            tag="section"
          >
            <Box
              styleSheet={{
                position: "relative",
                zIndex: "2",
                width: "100%",
              }}
              tag="article"
            >
              <HeroTitle />
              {children}
            </Box>
          </Box>
        </Box>
      </Box>
      <FirstContentSection />
      <SecondContentSection />
      <ThirdContentSection />
      <FAQContentSection questions={guide?.faq} />
      <Footer />
    </>
  );
}
