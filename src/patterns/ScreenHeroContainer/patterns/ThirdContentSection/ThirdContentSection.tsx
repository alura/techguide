import React from "react";
import { Box, Image, Link, Text } from "@src/components";
import { useI18n } from "@src/infra/i18n";
import { colors } from "@src/theme/tokens";

export function ThirdContentSection() {
  const i18n = useI18n();
  return (
    <Box
      id="7days-of-code"
      tag="section"
      styleSheet={{
        color: colors.title,
        backgroundColor: colors.panel,
        paddingTop: {
          xs: "56px",
          md: "130px",
          lg: "130px",
        },
        paddingBottom: {
          xs: "56px",
          md: "130px",
          lg: "130px",
        },
      }}
    >
      <Box
        styleSheet={{
          alignItems: "center",
          justifyContent: "center",
          paddingHorizontal: "20px",
          maxWidth: "80rem",
          width: "100%",
          margin: "0 auto",
          flexDirection: {
            xs: "column-reverse" as any,
            md: "row",
            lg: "row",
          },
          gap: {
            xs: "40px",
            md: "53px",
            lg: "73px",
          },
        }}
      >
        <Box
          styleSheet={{
            flex: 1,
            alignItems: "flex-start",
          }}
        >
          <Image
            src={i18n.content("7DAYSOFCODE.IMAGE")}
            alt="Descubra!"
            styleSheet={{
              width: {
                xs: "300px",
                sm: "400px",
                md: "380px",
                lg: "476px",
              },
            }}
          />
        </Box>
        <Box
          styleSheet={{
            flex: 1,
            alignItems: "flex-end",
          }}
        >
          <Box
            styleSheet={{
              maxWidth: "525px",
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
                backgroundColor: colors.surface,
                borderRadius: "1000px",
                paddingVertical: "9px",
                paddingHorizontal: "20px",
              }}
              i18nKey="7DAYSOFCODE.PRE_TITLE"
            />
            <Text
              tag="h2"
              styleSheet={{
                marginTop: "24px",
                fontSize: {
                  xs: "24px",
                  sm: "32px",
                  md: "38px",
                  lg: "48px",
                },
                textAlign: {
                  xs: "center",
                  sm: "center",
                  md: "left",
                },
                lineHeight: "1",
              }}
              i18nKey="7DAYSOFCODE.TITLE"
              i18nKeyReplace={{
                strong: ({ children }) => (
                  <Text
                    tag="strong"
                    styleSheet={{
                      color: colors.sevenDaysOfCode,
                      fontWeight: "inherit",
                    }}
                  >
                    {children}
                  </Text>
                ),
              }}
            />
            <Text
              styleSheet={{
                marginTop: "24px",
                fontSize: "16px",
                lineHeight: "180%",
                color: colors.textMuted,
                textAlign: {
                  xs: "center",
                  md: "left",
                },
              }}
              i18nKey="7DAYSOFCODE.DESCRIPTION"
            />
            <Link
              href={i18n.content("7DAYSOFCODE.CTA_LINK")}
              styleSheet={{
                marginTop: "40px",
                alignSelf: {
                  xs: "center",
                  md: "flex-start",
                },
                textDecoration: "none",
                color: colors.onSevenDaysOfCode,
                backgroundColor: colors.sevenDaysOfCode,
                border: `1px solid ${colors.sevenDaysOfCode}`,
                paddingVertical: "16px",
                paddingHorizontal: "32px",
                fontSize: "16px",
                transition: ".3s",
                borderRadius: "8px",
                hover: {
                  opacity: 1,
                  color: colors.title,
                  backgroundColor: "transparent",
                },
                focus: {
                  opacity: 1,
                  backgroundColor: "transparent",
                },
              }}
            >
              {i18n.content("7DAYSOFCODE.CTA")}
            </Link>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
