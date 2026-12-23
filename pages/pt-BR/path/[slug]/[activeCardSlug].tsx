import { getStaticProps as getStaticPropsBase } from "./index";

export { default } from "./index";

export const getStaticProps = async (ctx) => {
  const staticProps = (await getStaticPropsBase(ctx)) as any;

  if (staticProps.notFound) {
    return {
      notFound: true,
    };
  }

  const { guide } = staticProps.props;
  const cards = [...guide.collaborations, ...guide.expertises].flatMap(
    (group) => group?.cards || []
  );
  const card = cards.find((card) => {
    if (card?.item?.slug === ctx.params.activeCardSlug) return true;
    return false;
  });

  const title = card?.item?.name || "Error";
  const categoryTitle = guide.name;

  return {
    ...staticProps,
    props: {
      ...staticProps.props,
      pageTitle: `${title} | ${categoryTitle}`,
      modalInitialData: {
        categoryTitle,
        title,
        keyObjectives: card?.item?.keyObjectives || [],
        aluraContents: card?.item?.aluraContents || [],
        fiapContents: card?.item?.fiapContents || [],
        contents: card?.item?.contents || [],
      },
    },
  };
};

// Every card page repeats the whole guide, and generating all of them takes the
// site to almost 1 GB, the upload limit on Vercel. So none is generated, and
// public/vercel.json redirects these links to the guide with the card open.
export async function getStaticPaths() {
  return {
    paths: [],
    fallback: "blocking",
  };
}
