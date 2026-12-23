import React from "react";
import { Box, Link, Text } from "@src/components";
import { SiteLocale } from "@src/gql_types";
import { I18nProvider, useI18n } from "@src/infra/i18n";
import { CommonHead } from "@src/wrappers/pageHOC";
import ptBRLocale from "../_data/locale/pt-BR";
import enUsLocale from "../_data/locale/en-US";
import esLocale from "../_data/locale/es";
import Footer from "@src/patterns/Footer";
import Menu from "@src/patterns/Menu";
import { colors, fonts } from "@src/theme/tokens";

const copyByLocale = {
  [SiteLocale.PtBr]: {
    ...ptBRLocale,
    "404.TITLE": "Ops!",
    "404.DESCRIPTION":
      "Não conseguimos encontrar a página que você estava procurando.",
    "404.CTA": "Voltar para a página inicial",
  },
  [SiteLocale.EnUs]: {
    ...enUsLocale,
    "404.TITLE": "Ops!",
    "404.DESCRIPTION": "We couldn't find the page you were looking for.",
    "404.CTA": "Back to home page",
  },
  [SiteLocale.Es]: {
    ...esLocale,
    "404.TITLE": "Ops!",
    "404.DESCRIPTION": "No pudimos encontrar la página que buscabas.",
    "404.CTA": "Volver a la página de inicio",
  },
};

export default function NotFoundScreen() {
  const currentURL = globalThis?.location?.pathname || "/pt-BR";
  let locale = SiteLocale.PtBr;

  if (currentURL.includes("/en-US")) {
    locale = SiteLocale.EnUs;
  }
  if (currentURL.includes("/es")) {
    locale = SiteLocale.Es;
  }
  if (currentURL.includes("/pt-BR")) {
    locale = SiteLocale.PtBr;
  }

  return (
    <I18nProvider locale={locale} keys={copyByLocale[locale]}>
      <CommonHead noIndex />
      <Menu />
      <Screen locale={locale} />
      <Footer />
    </I18nProvider>
  );
}

function Screen({ locale }: { locale: SiteLocale }) {
  const i18n = useI18n();

  return (
    <Box
      tag="main"
      styleSheet={{
        flex: 1,
        justifyContent: "flex-start",
        background: colors.background,
        overflow: "hidden",
        padding: "1rem 10%",
      }}
    >
      <Box
        styleSheet={{
          flex: 1,
          textAlign: "center",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text
          styleSheet={{
            color: colors.title,
            marginTop: "0.4em",
            maxWidth: "800px",
            fontFamily: fonts.title,
            fontWeight: "200",
            textAlign: "center",
            letterSpacing: "-0.01em",
            fontSize: {
              xs: "4.063rem",
              md: "8rem",
            },
          }}
        >
          {i18n.content("404.TITLE")}
        </Text>
        <Text
          styleSheet={{
            color: colors.title,
          }}
        >
          {i18n.content("404.DESCRIPTION")}
        </Text>
        <Link
          href="/"
          locale={locale}
          styleSheet={{
            alignSelf: {
              xs: "center",
              md: "flex-start",
            },
            margin: "32px auto",
            textDecoration: "none",
            color: colors.onAction,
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
          {i18n.content("404.CTA")}
        </Link>
      </Box>
    </Box>
  );
}
