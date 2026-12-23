import React from "react";
import { Box, Link } from "@src/components";
import { SiteLocale } from "@src/gql_types";
import { useI18n, useI18nLocale } from "@src/infra/i18n";
import { colors, fonts } from "@src/theme/tokens";

const languages = [
  { label: "PT", name: "Português", locale: SiteLocale.PtBr },
  { label: "EN", name: "English", locale: SiteLocale.EnUs },
  { label: "ES", name: "Español", locale: SiteLocale.Es },
];

export function LanguageSwitch() {
  const i18n = useI18n();
  const siteLocale = useI18nLocale();

  return (
    <Box
      tag="nav"
      aria-label={i18n.content("MENU.LANGUAGE_LABEL")}
      styleSheet={{ flexDirection: "row", gap: { xs: "0", sm: "4px" } }}
    >
      {languages.map(({ label, name, locale }) => {
        const active = locale === siteLocale;
        return (
          <Link
            key={locale}
            href="/"
            locale={locale}
            aria-label={name}
            {...(active && { "aria-current": "true" })}
            styleSheet={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              minWidth: "36px",
              minHeight: "36px",
              fontFamily: fonts.mono,
              fontSize: "12px",
              fontWeight: "500",
              textDecoration: "none",
              borderRadius: "4px",
              border: `1px solid ${active ? colors.line : "transparent"}`,
              color: active ? colors.title : colors.textMuted,
              backgroundColor: active ? colors.surface : "transparent",
              hover: { opacity: "1", color: colors.title },
              focus: { opacity: "1" },
            }}
          >
            {label}
          </Link>
        );
      })}
    </Box>
  );
}
