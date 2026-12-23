export { default } from "../../../pt-BR/path/[slug]/[activeCardSlug]";
import { SiteLocale } from "@src/gql_types";
import { getStaticProps as staticProps } from "../../../pt-BR/path/[slug]/[activeCardSlug]";

export const getStaticProps = async (ctx) => {
  return staticProps({ ...ctx, locale: SiteLocale.EnUs });
};

export { getStaticPaths } from "../../../pt-BR/path/[slug]/[activeCardSlug]";
