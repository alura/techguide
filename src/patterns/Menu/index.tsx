import React from "react";
import { useRouter } from "next/router";
import { Box, Link, Logo } from "@src/components";
import { useI18n } from "@src/infra/i18n";
import { colors } from "@src/theme/tokens";
import { LanguageSwitch } from "./patterns/LanguageSwitch";

const HOME_PATHS = ["/", "/en-US", "/es"];

export default function Menu() {
  const i18n = useI18n();
  const { pathname } = useRouter();

  return (
    <Box
      tag="header"
      styleSheet={{
        position: "sticky",
        top: "0",
        zIndex: "20",
        width: "100%",
        alignItems: "center",
        paddingHorizontal: "max(4vw, 16px)",
        backgroundColor: colors.background,
        borderBottom: `1px solid ${colors.line}`,
      }}
    >
      <Box
        styleSheet={{
          width: "100%",
          maxWidth: "1200px",
          height: "64px",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px",
        }}
      >
        <Box
          styleSheet={{
            flexDirection: "row",
            alignItems: "center",
            gap: "40px",
          }}
        >
          <Link
            href="/"
            aria-label={i18n.content("MENU.LOGO_ALT")}
            styleSheet={{ display: "flex", textDecoration: "none" }}
          >
            <Logo />
          </Link>
          <Box
            tag="nav"
            aria-label={i18n.content("MENU.NAV_LABEL")}
            styleSheet={{
              display: { xs: "none", lg: "flex" },
              flexDirection: "row",
              gap: "22px",
            }}
          >
            <MenuLink href="/" active={HOME_PATHS.includes(pathname)}>
              {i18n.content("MENU.CAREERS")}
            </MenuLink>
            {/* The 404 page does not have this section */}
            {pathname !== "/404" && (
              <MenuLink href="#7days-of-code">
                {i18n.content("7DAYSOFCODE.CTA")}
              </MenuLink>
            )}
            <MenuLink href="https://github.com/alura/techguide">
              GitHub
            </MenuLink>
          </Box>
        </Box>
        <LanguageSwitch />
      </Box>
    </Box>
  );
}

interface MenuLinkProps {
  href: string;
  active?: boolean;
  children: React.ReactNode;
}
function MenuLink({ href, active, children }: MenuLinkProps) {
  return (
    <Link
      href={href}
      {...(active && { "aria-current": "page" })}
      styleSheet={{
        fontSize: "14px",
        padding: "6px 0",
        textDecoration: "none",
        color: active ? colors.title : colors.text,
        borderBottom: `2px solid ${active ? colors.title : "transparent"}`,
        hover: { opacity: "1", color: colors.title },
        focus: { opacity: "1" },
      }}
    >
      {children}
    </Link>
  );
}
