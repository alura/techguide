import React from "react";
import { Box, Image, Link, Text } from "@src/components";
import { PathScreenGetGuideBySlugQuery } from "@src/gql_types";
import { TItemCard } from "./patterns/TItemCard";
import { useI18n, useI18nLocale } from "@src/infra/i18n";
import { parseContent } from "@src/infra/i18n/parseContent";
import { OptionalIcon } from "@src/theme/icons/OptionalIcon";
import { LeadForm } from "./patterns/LeadForm";
import { useCardFromUrl } from "./useCardFromUrl";
import { colors, fonts, labelStyle, withAlpha } from "@src/theme/tokens";

interface TShapeProps {
  guide: PathScreenGetGuideBySlugQuery["guide"];
  externalGuideCreator?: string;
}
export default function TShape({ guide, externalGuideCreator }: TShapeProps) {
  const i18n = useI18n();
  const locale = useI18nLocale();
  useCardFromUrl(guide);
  const leftSide = guide.collaborations[0];
  const rightSide = guide.collaborations[1];
  const expertiseStart = guide.expertises[0];
  const expertiseMid = guide.expertises[1];
  const expertiseEnd = guide.expertises[2];

  const isExternalGuide = externalGuideCreator;
  const externalGuideMetadata =
    i18n.contentRaw("COMPANIES")?.find((company) => {
      if (company.githubUser === externalGuideCreator) return true;
      return false;
    }) || {};

  const TItems = [
    {
      name: leftSide.name,
      cards: leftSide.cards,
    },
    {
      name: guide.name,
      cards: [expertiseStart, expertiseMid, expertiseEnd].filter(Boolean),
    },
    {
      name: rightSide.name,
      cards: rightSide.cards,
    },
  ];

  return (
    <Box
      styleSheet={{
        maxWidth: "1200px",
        width: "100%",
        marginHorizontal: "auto",
        marginTop: {
          xs: "3em",
          md: "6em",
        },
      }}
    >
      {isExternalGuide && (
        <Box
          styleSheet={{
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            maxWidth: "605px",
            margin: "0 auto 48px auto",
            gap: {
              xs: "20px",
              md: "8px",
            },
          }}
        >
          {externalGuideMetadata?.logo && (
            <Box
              styleSheet={{
                backgroundColor: colors.title,
                maxWidth: "173px",
                padding: "12px",
                borderRadius: "11px",
                boxShadow: `0px 11.9189px 51.2514px ${colors.line}`,
                margin: "auto",
              }}
            >
              <Image
                src={externalGuideMetadata.logo}
                alt={`Logo ${externalGuideMetadata.name}`}
                styleSheet={{
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                }}
              />
            </Box>
          )}
          {externalGuideMetadata?.guideDescription && (
            <Box
              styleSheet={{
                background: colors.surface,
                border: `1px solid ${colors.line}`,
                backdropFilter: "blur(22.8691px)",
                borderRadius: "14px",
                padding: "18px",
                flex: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                tag="p"
                styleSheet={{
                  fontWeight: "400",
                  fontSize: "14px",
                  color: colors.textMuted,
                  maxWidth: "520px",
                }}
              >
                <Box
                  tag="span"
                  styleSheet={{
                    display: "block",
                  }}
                >
                  {parseContent(externalGuideMetadata?.guideDescription)}
                </Box>
              </Text>
            </Box>
          )}
        </Box>
      )}
      <Box
        styleSheet={{
          display: "grid",
          gap: "10px",
          width: "100%",
          gridTemplateColumns: "1fr 1fr 1fr",
        }}
      >
        {TItems.map((item, index) => {
          const key = `${item.name}-${index}`;
          const isMain = index === 1;
          return (
            <Box
              key={key}
              styleSheet={{
                width: "100%",
              }}
            >
              <Text
                styleSheet={{
                  width: "100%",
                  color: colors.title,
                  margin: 0,
                  minHeight: {
                    xs: "80px",
                    sm: "106px",
                  },
                  fontFamily: fonts.title,
                  fontSize: { xs: "11px", sm: "14px", md: "20px", lg: "25px" },
                  padding: { xs: "0.9375em 6px", md: "16px" },
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: { xs: "400", md: "300" },
                  background: colors.surface,
                  backdropFilter: "blur(2.8586rem)",
                  borderRadius: "4px",
                  textAlign: "center",
                  marginBottom: "9px",
                  ...(isMain && {
                    color: colors.onAction,
                    background: colors.action,
                  }),
                }}
              >
                {item.name}
              </Text>
              {isMain ? (
                item.cards.map((card, index) => (
                  <Box key={index}>
                    <Box
                      styleSheet={{
                        padding: "16px",
                        alignItems: "center",
                        justifyContent: "center",
                        flexDirection: {
                          xs: "column",
                          md: "row",
                        },
                        textAlign: "center",
                        background: withAlpha("block", 0.2),
                        border: `1px solid ${colors.actionHover}`,
                        borderRadius: "4px",
                        marginBottom: "8px",
                        ...labelStyle,
                        fontSize: {
                          xs: "9px",
                          sm: "12px",
                          md: "1vw",
                          lg: "12px",
                        },
                      }}
                    >
                      <Text
                        tag="span"
                        styleSheet={{
                          display: "inline-card",
                          color: colors.accent,
                          whiteSpace: "break-spaces",
                        }}
                      >
                        {i18n.content("TSHAPE.DEPTH.LEVEL_NAME")}{" "}
                        {`${index + 1} `}
                      </Text>
                      <Text tag="span">
                        {i18n.content("TSHAPE.DEPTH.LEVEL_SUFIX")}
                      </Text>
                    </Box>
                    <TItemCard
                      main
                      cards={card?.cards}
                      categoryName={item.name}
                    />
                  </Box>
                ))
              ) : (
                <TItemCard
                  key={index}
                  cards={item.cards}
                  categoryName={item.name}
                />
              )}
            </Box>
          );
        })}
      </Box>
      <Box
        styleSheet={{
          alignItems: "center",
        }}
      >
        <Text
          styleSheet={{
            marginTop: "24px",
            fontSize: "14px",
            fontWeight: "500",
            alignItems: "center",
            display: "flex",
            flexDirection: "row",
            gap: "6px",
          }}
        >
          <OptionalIcon size="19px" />{" "}
          {i18n.content("TSHAPE.OPTIONAL.DESCRIPTION")}
        </Text>
        {!isExternalGuide && (
          <>
            {guide.pdfFormId && <LeadForm guide={guide} />}
            {!guide.pdfFormId && (
              <Link
                href={`https://raw.githubusercontent.com/alura/techguide/refs/heads/main/_data/downloadFiles/${locale}/${guide.slug}.pdf`}
                styleSheet={{
                  marginTop: "23px",
                  width: "100%",
                  maxWidth: "400px",
                  display: "flex",
                  gap: "6px",
                  alignItems: "center",
                  justifyContent: "center",
                  flexDirection: "row",
                  borderRadius: "8px",
                  border: `1px solid ${colors.action}`,
                  textDecoration: "none",
                  padding: "14px",
                  fontSize: "14px",
                  backgroundColor: colors.action,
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
                {i18n.content("TSHAPE.BUTTON.DOWNLOAD_T_FILE")}
              </Link>
            )}
          </>
        )}
        <Link
          href="/"
          styleSheet={{
            marginTop: "23px",
            width: "100%",
            maxWidth: "400px",
            display: "flex",
            gap: "6px",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "row",
            borderRadius: "8px",
            border: `1px solid ${colors.lineStrong}`,
            backgroundColor: colors.surface,
            textDecoration: "none",
            padding: "14px",
            fontSize: "14px",
            hover: {
              opacity: 1,
              backgroundColor: colors.surfaceHover,
            },
            focus: {
              opacity: 1,
              backgroundColor: colors.surfaceHover,
            },
          }}
        >
          {i18n.content("TSHAPE.BUTTON.BACK_TO_HOME")}
        </Link>
      </Box>
      {guide.video && <VideoBlock video={guide.video} />}
    </Box>
  );
}

interface VideoBlockProps {
  video: string;
}
function VideoBlock({ video }: VideoBlockProps) {
  const i18n = useI18n();

  return (
    <Box
      styleSheet={{
        marginTop: "56px",
        display: "flex",
        gap: {
          xs: "20px",
          lg: "120px",
        },
        flexDirection: {
          xs: "column",
          lg: "row",
        },
      }}
    >
      <Box
        styleSheet={{
          flex: 1,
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
              md: "transparent",
            },
            borderRadius: "1000px",
            paddingVertical: "9px",
          }}
          i18nKey="SCREEN_HERO_CONTAINER.PRE_TITLE"
        />
        <Text
          tag="h2"
          styleSheet={{
            color: colors.title,
            fontSize: {
              xs: "1.5rem",
              md: "2.875rem",
            },
            lineHeight: { xs: "1.6875rem", md: "3.625rem" },
            margin: { xs: "2em 0 1.5em 0", md: "0.34em 0 0.7em 0" },
          }}
        >
          {i18n.content("TSHAPE.GUIDE.VIDEO.TITLE")}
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
            marginBottom: "2.5em",
          }}
        >
          {i18n.content("TSHAPE.GUIDE.VIDEO.DESCRIPTION")}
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
            color: colors.title,
            fontWeight: "600",
            marginBottom: "2.5em",
          }}
        >
          {i18n.content("TSHAPE.GUIDE.VIDEO.CTA")}
        </Text>
      </Box>
      <Box
        styleSheet={{
          flex: 1,
          justifyContent: "center",
        }}
      >
        <iframe
          style={{
            aspectRatio: "16/9",
          }}
          src={`https://www.youtube.com/embed/${getYouTubeID(video)}`}
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </Box>
    </Box>
  );

  function getYouTubeID(url: string) {
    const regExp =
      /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  }
}
