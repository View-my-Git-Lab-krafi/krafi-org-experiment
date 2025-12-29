// src/config/twitter-cards.ts
// Twitter Card configuration
// Used by: BaseLayout.astro for Twitter/X previews

import { SITE } from "./site";

export interface TwitterCardProps {
    title?: string;
    description?: string;
    image?: string;
    site?: string;
    creator?: string;
}

export const TWITTER_CARD_TYPES = {
    summary: "summary",
    summary_large_image: "summary_large_image",
    app: "app",
    player: "player",
} as const;

export function buildTwitterCardMeta(props: TwitterCardProps) {
    const {
        title = SITE.name,
        description = "Exploring the frontiers of technology, development, and digital innovation.",
        image = SITE.defaultImage,
        site = SITE.twitter,
        creator = SITE.twitter,
    } = props;

    const absImg = image.startsWith("http") ? image : `${SITE.url}${image}`;

    return {
        "twitter:card": TWITTER_CARD_TYPES.summary_large_image,
        "twitter:site": site,
        "twitter:creator": creator,
        "twitter:title": title,
        "twitter:description": description,
        "twitter:image": absImg,
    };
}

export const TWITTER_CARDS_DEFAULTS = {
    cardType: TWITTER_CARD_TYPES.summary_large_image,
    site: SITE.twitter,
    creator: SITE.twitter,
} as const;
