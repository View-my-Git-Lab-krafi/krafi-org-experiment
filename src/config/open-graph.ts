// src/config/open-graph.ts
// Open Graph protocol configuration
// Used by: BaseLayout.astro for social media previews

import { SITE } from "./site";

export interface OpenGraphProps {
    title?: string;
    description?: string;
    url?: string;
    image?: string;
    type?: "website" | "article";
    locale?: string;
    siteName?: string;
}

export const OG_IMAGE_SIZE = {
    width: 1200,
    height: 630,
} as const;

export function buildOpenGraphMeta(props: OpenGraphProps) {
    const {
        title = SITE.name,
        description = "Exploring the frontiers of technology, development, and digital innovation.",
        url = "",
        image = SITE.defaultImage,
        type = "website",
        locale = SITE.locale,
        siteName = SITE.name,
    } = props;

    const absUrl = url || ""; // Will be set by caller
    const absImg = image.startsWith("http") ? image : `${SITE.url}${image}`;

    return {
        "og:type": type,
        "og:url": absUrl,
        "og:title": title,
        "og:description": description,
        "og:image": absImg,
        "og:image:width": OG_IMAGE_SIZE.width,
        "og:image:height": OG_IMAGE_SIZE.height,
        "og:locale": locale,
        "og:site_name": siteName,
    };
}

export const OPEN_GRAPH_DEFAULTS = {
    type: "website",
    locale: SITE.locale,
    siteName: SITE.name,
    imageWidth: OG_IMAGE_SIZE.width,
    imageHeight: OG_IMAGE_SIZE.height,
} as const;
