import { Box, Image, Link, Text } from "@src/components";
import { useI18n } from "@src/infra/i18n";
import React from "react";
import { colors } from "@src/theme/tokens";

export default function FirstContentSection() {
  const i18n = useI18n();
  return (
    <Box
      className="about"
      styleSheet={{
        background: colors.background,
        padding: "3.5em 0 6.25em 0",
        color: colors.title,
        paddingBottom: {
          md: "14.1875em",
        },
        paddingTop: {
          md: "7.125em",
        },
        alignItems: "center",
      }}
      tag="section"
    >
      <Box
        className="container"
        styleSheet={{
          display: "grid",
          maxWidth: "80rem",
          width: "100%",
          paddingHorizontal: {
            xs: "1rem",
            sm: "1.875rem",
          },
          alignItems: {
            xs: "center",
            md: "flex-start",
          },
          gridTemplateColumns: {
            xs: "1fr",
            md: "1fr 1fr",
          },
          gap: {
            xs: "3.75em",
            md: "6.4375em",
          },
          textAlign: {
            xs: "center",
            md: "start",
          },
        }}
        tag="article"
      >
        <Box
          className="about__illustration"
          styleSheet={{
            position: "relative",
            gridRow: {
              xs: 3,
              md: 1,
            },
            alignItems: "center",
          }}
        >
          <Image
            styleSheet={{
              width: {
                xs: "300px",
                sm: "400px",
                md: "100%",
              },
              height: "auto",
            }}
            src="/assets/image/home-illustration-two.svg"
            alt="T"
          />
        </Box>
        <Box
          className="container--flexbox"
          styleSheet={{
            alignItems: "center",
          }}
        >
          <Text
            styleSheet={{
              alignSelf: {
                xs: "center",
                md: "flex-start",
              },
              gap: "0.5em",
              display: "flex",
              flexDirection: "row",
              alignItems: {
                xs: "center",
                md: "flex-start",
              },
              justifyContent: {
                xs: "center",
                md: "flex-start",
              },
              textTransform: "uppercase",
              color: colors.textMuted,
              fontWeight: "600",
              fontSize: "0.875rem",
              lineHeight: "180%",
              backgroundColor: {
                xs: colors.panel,
                md: colors.panel,
              },
              width: {
                xs: "275px",
                md: "auto",
              },
              borderRadius: "1000px",
              paddingVertical: "9px",
              paddingHorizontal: "20px",
            }}
            i18nKey="SCREEN_HERO_CONTAINER.PRE_TITLE"
          />
          <Text
            tag="h2"
            styleSheet={{
              fontSize: {
                xs: "1.5rem",
                md: "2.875rem",
              },
              lineHeight: { xs: "1.6875rem", md: "3.625rem" },
              margin: { xs: "2em 0 1.5em 0", md: "0.34em 0 0.7em 0" },
              width: {
                xs: "240px",
                md: "auto",
              },
            }}
          >
            {i18n.content("SCREEN_HERO_CONTAINER.FIRST_SECTION.TITLE")}
          </Text>
          <Text
            tag="p"
            styleSheet={{
              textAlign: {
                xs: "center",
                md: "start",
              },
              boxSizing: "inherit",
              margin: "0",
              padding: "0",
              fontSize: "1rem",
              color: colors.textMuted,
              lineHeight: "1.8",
              marginBottom: "2.5em",
              width: {
                xs: "240px",
                md: "auto",
              },
            }}
          >
            {i18n.content("SCREEN_HERO_CONTAINER.FIRST_SECTION.SUB_TITLE")}
          </Text>
          <Link
            href="/"
            styleSheet={{
              alignSelf: {
                xs: "center",
                md: "flex-start",
              },
              textDecoration: "none",
              color: colors.title,
              backgroundColor: colors.action,
              border: `1px solid ${colors.action}`,
              paddingVertical: "16px",
              paddingHorizontal: "32px",
              fontSize: "16px",
              transition: ".3s",
              borderRadius: "8px",
              hover: {
                opacity: 1,
                backgroundColor: colors.actionHover,
              },
              focus: {
                opacity: 1,
                backgroundColor: colors.actionHover,
              },
            }}
          >
            {i18n.content("SCREEN_HERO_CONTAINER.FIRST_SECTION.BTN")}
          </Link>
        </Box>
      </Box>
    </Box>
  );
}
