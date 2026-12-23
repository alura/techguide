import fs from "fs/promises";
import path from "path";
import sift from "sift";
import readYamlFile from "read-yaml-file/index";
import { slugify } from "@src/infra/slugify";
import { paginate } from "@src/infra/paginate";
import { Card, CardInput, CardsInput, SiteLocale } from "@api/gql_types";
import { gqlInput } from "@api/infra/graphql/gqlInput";
import { stripEmojis } from "@api/infra/stripEmojis";

const ALLOW_LIST = [];

const pathToCardsByLocale = {
  [SiteLocale.PtBr]: path.resolve(".", "_data", "cards", "pt_BR"),
  [SiteLocale.EnUs]: path.resolve(".", "_data", "cards", "en_US"),
  [SiteLocale.Es]: path.resolve(".", "_data", "cards", "es"),
};

// Each card of a guide is resolved on its own, and hundreds of them ask for the
// cards at the same time. Sharing the promise (and not only its result) makes the
// files be read once per locale, instead of once per request until the first one
// finishes, which used to run the build out of memory.
const cardsByLocale = new Map<SiteLocale, Promise<Card[]>>();

function loadCards(locale: SiteLocale): Promise<Card[]> {
  const cached = cardsByLocale.get(locale);
  if (cached) return cached;

  const loading = readCards(locale);
  cardsByLocale.set(locale, loading);
  loading.catch(() => cardsByLocale.delete(locale));

  return loading;
}

async function readCards(locale: SiteLocale): Promise<Card[]> {
  const pathToCards = pathToCardsByLocale[locale];

  const cardFileNames = (await fs.readdir(pathToCards)).filter(
    (fileName) => !ALLOW_LIST.includes(fileName)
  );

  const cardsPromise = cardFileNames.map(async (fileName) => {
    const slug = slugify(fileName.split(".")[0]);

    const fileContent = await readYamlFile<any>(
      path.resolve(pathToCards, fileName)
    );

    return {
      ...fileContent,
      id: fileContent?.id || slug,
      slug: slug,
      name: stripEmojis(fileContent.name),
      logo: fileContent.logo,
      shortDescription: fileContent["short-description"],
      keyObjectives: fileContent["key-objectives"]?.map((keyObjective) => {
        const slug = slugify(keyObjective);
        return {
          id: slug,
          slug: slug,
          name: stripEmojis(keyObjective),
        };
      }),
      aditionalObjectives: fileContent["aditional-objectives"]?.map(
        (aditionalObjective) => {
          const slug = slugify(aditionalObjective);
          return {
            id: slug,
            slug: slug,
            name: stripEmojis(aditionalObjective),
          };
        }
      ),
      contents: fileContent.contents?.map((content) => {
        const slug = slugify(content.title);
        return {
          ...content,
          type: content.type.toUpperCase(),
          id: slug,
          slug: slug,
          title: stripEmojis(content.title),
        };
      }),
      aluraContents: fileContent["alura-contents"]?.map((content) => {
        const slug = slugify(content.title);
        return {
          ...content,
          type: content.type.toUpperCase(),
          id: slug,
          slug: slug,
          title: stripEmojis(content.title),
        };
      }),
      fiapContents: fileContent["fiap-contents"]?.map((content) => {
        const slug = slugify(content.title);
        return {
          ...content,
          type: content.type.toUpperCase(),
          id: slug,
          slug: slug,
          title: stripEmojis(content.title),
        };
      }),
    };
  });

  const cardsSettled = await Promise.allSettled<Card>(cardsPromise);
  return cardsSettled
    .filter((card) => card.status === "fulfilled")
    .map((card) => (card as any).value);
}

export function cardsRepository() {
  const repository = {
    async getSlugs({ locale }: { locale: SiteLocale }): Promise<Set<string>> {
      const cards = await loadCards(locale || SiteLocale.PtBr);

      return new Set(cards.map((card) => card.slug));
    },
    async getAll({ input }: { input: CardsInput }): Promise<Card[]> {
      const { filter = {}, offset, limit, locale } = input;
      const cards = await loadCards(locale || SiteLocale.PtBr);

      const output = paginate<Card>(cards.filter(sift(filter)), limit, offset);

      return output;
    },
    async getBySlug({ input }: { input: CardInput }): Promise<Card> {
      const cards = await repository.getAll({
        input: gqlInput<CardsInput>({
          ...input,
          filter: {
            slug: {
              eq: input.slug,
            },
          },
        }),
      });

      return cards[0];
    },
  };

  return repository;
}
