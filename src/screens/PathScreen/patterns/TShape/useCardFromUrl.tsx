import React from "react";
import { useRouter } from "next/router";
import { useModal } from "@src/components/Modal";
import { PathScreenGetGuideBySlugQuery } from "@src/gql_types";
import ItemContent from "./patterns/TItemCard/ItemContent";

// A direct link to a card (/path/<guide>/<card>/) has no page of its own in the
// static site: public/vercel.json redirects it to /path/<guide>/?card=<card>.
// This opens that card and puts its address back, so it can be shared again.
export function useCardFromUrl(guide: PathScreenGetGuideBySlugQuery["guide"]) {
  const router = useRouter();
  const modal = useModal();
  const cardSlug = router.query.card;

  React.useEffect(() => {
    if (!cardSlug) return;

    const guidePath = window.location.pathname;
    const groups = [
      ...guide.expertises.map(({ cards }) => ({ name: guide.name, cards })),
      ...guide.collaborations,
    ];
    const group = groups.find(({ cards }) =>
      cards?.some((card) => card?.item?.slug === cardSlug)
    );
    const card = group?.cards.find((card) => card?.item?.slug === cardSlug);

    // "as" is the address the modal goes back to when it is closed
    globalThis.history.replaceState(
      { ...globalThis.history.state, as: guidePath },
      undefined,
      card ? `${guidePath}${cardSlug}/` : guidePath
    );

    if (!card) return;

    modal.open(() => (
      <ItemContent
        categoryTitle={group.name}
        title={card.item.name}
        keyObjectives={card.item.keyObjectives}
        aluraContents={card.item.aluraContents}
        fiapContents={card.item.fiapContents}
        contents={card.item.contents}
        optional={card.optional}
      />
    ));
  }, [cardSlug]);
}
