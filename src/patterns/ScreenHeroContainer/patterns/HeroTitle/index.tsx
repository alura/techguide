import React from "react";
import { Box, Text } from "@src/components";
import { colors } from "@src/theme/tokens";

export default function HeroTitle() {
  return (
    <Box
      styleSheet={{
        zIndex: "2",
        justifyContent: "center",
        alignItems: "center",
        alignSelf: "center",
        width: {
          xs: "240px",
          md: "auto",
        },
      }}
      tag="header"
    >
      <Text
        styleSheet={{
          gap: "0.5em",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "center",
          textTransform: "uppercase",
          color: colors.textMuted,
          fontWeight: "600",
          fontSize: "0.875rem",
          lineHeight: "180%",
          backgroundColor: colors.panel,
          width: "275px",
          borderRadius: "1000px",
          paddingVertical: "9px",
        }}
        i18nKey="SCREEN_HERO_CONTAINER.PRE_TITLE"
      />
      <Text
        tag="h1"
        styleSheet={{
          marginTop: "0.4em",
          maxWidth: "800px",
          fontWeight: "200",
          textAlign: "center",
          letterSpacing: "-0.01em",
          fontSize: {
            xs: "2.063rem",
            md: "4rem",
          },
          lineHeight: {
            xs: "2.375rem",
            md: "4.8125rem",
          },
        }}
        i18nKey="SCREEN_HERO_CONTAINER.TITLE"
        i18nKeyReplace={{
          strong: ({ children }) => (
            <Text
              tag="strong"
              styleSheet={{
                color: colors.accent,
                fontWeight: "inherit",
              }}
            >
              {children}
            </Text>
          ),
        }}
      />
      <Text
        i18nKey="SCREEN_HERO_CONTAINER.SUB_TITLE"
        styleSheet={{
          maxWidth: "700px",
          marginTop: "1em",
          textAlign: "center",
          fontSize: {
            xs: "1rem",
            md: "1.25rem",
          },
          lineHeight: "1.5rem",
          color: colors.textMuted,
        }}
      />
    </Box>
  );
}
