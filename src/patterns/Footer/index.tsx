import React from "react";
import { Box, Icon, Link, Logo, Text } from "@src/components";
import pkg from "../../../package.json";
import { useI18n } from "@src/infra/i18n";
import { colors } from "@src/theme/tokens";

const socialLinks = [
  { icon: "youtube", name: "YouTube", key: "FOOTER.YOUTUBE" },
  { icon: "facebook", name: "Facebook", key: "FOOTER.FACEBOOK" },
  { icon: "twitter", name: "Twitter", key: "FOOTER.TWITTER" },
  { icon: "instagram", name: "Instagram", key: "FOOTER.INSTAGRAM" },
  { icon: "tiktok", name: "TikTok", key: "FOOTER.TIKTOK" },
  { icon: "playstore", name: "Google Play", key: "FOOTER.PLAYSTORE" },
  { icon: "appstore", name: "App Store", key: "FOOTER.APPSTORE" },
] as const;

const linkStyle = {
  color: colors.title,
  textDecoration: "none",
  hover: { opacity: "1", color: colors.accent },
  focus: { opacity: "1" },
};

export default function Footer() {
  const i18n = useI18n();
  const brands = [
    { name: "Alura", href: i18n.content<string>("FOOTER.ALURA.LINK") },
    { name: "PM3", href: "https://www.cursospm3.com.br/" },
    { name: "FIAP", href: "https://www.fiap.com.br/" },
  ];

  return (
    <Box
      tag="footer"
      styleSheet={{
        alignItems: "center",
        padding: "40px max(4vw, 16px)",
        fontSize: "14px",
        lineHeight: "1.55",
        color: colors.textMuted,
        backgroundColor: colors.background,
        borderTop: `1px solid ${colors.line}`,
      }}
    >
      <Box
        styleSheet={{
          width: "100%",
          maxWidth: "1200px",
          gap: "28px",
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "flex-start", md: "center" },
          justifyContent: "space-between",
        }}
      >
        <Box styleSheet={{ gap: "14px", flexShrink: "1" }}>
          <Link
            href="/"
            aria-label={i18n.content("MENU.LOGO_ALT")}
            styleSheet={{ display: "flex", textDecoration: "none" }}
          >
            <Logo />
          </Link>
          <Text>
            {i18n.content("FOOTER.DESCRIPTION")}
            {pkg.version}
          </Text>
          <Text>
            {i18n.content("FOOTER.OPEN_SOURCE_CTA", {
              link: ({ children, text, ...props }: any) => (
                <Link {...props} styleSheet={linkStyle}>
                  {children}
                  {text}
                </Link>
              ),
            })}
          </Text>
          <Box tag="ul" styleSheet={{ flexDirection: "row", gap: "18px" }}>
            {brands.map(({ name, href }) => (
              <Box tag="li" key={name}>
                <Link href={href} styleSheet={linkStyle}>
                  {name}
                </Link>
              </Box>
            ))}
          </Box>
        </Box>
        <Box
          tag="ul"
          styleSheet={{
            flexDirection: "row",
            flexWrap: "wrap",
            fontSize: "22px",
            gap: "4px",
            marginLeft: { xs: "-10px", md: "0" },
          }}
        >
          {/* Not every language has all the networks */}
          {socialLinks
            .filter(({ key }) => i18n.contentRaw(key))
            .map(({ icon, name, key }) => (
              <Box tag="li" key={key}>
                <Link
                  href={i18n.content(key)}
                  aria-label={name}
                  styleSheet={{
                    ...linkStyle,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "40px",
                    height: "40px",
                  }}
                >
                  <Icon name={icon} />
                </Link>
              </Box>
            ))}
        </Box>
      </Box>
    </Box>
  );
}
