// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "https://skin-care-oil-storefront.monstarx.app",
  "siteName": "Dr. Pradeepa’s Skin Care Oil",
  "defaultTitle": "Dr. Pradeepa’s Skin Care Oil | Cold-Pressed Coconut Blend",
  "titleTemplate": "%s",
  "defaultDescription": "From a family chekku mill in Pattukkottai to Dr. Pradeepa’s clinic, discover the 80-year tradition behind this cold-pressed coconut oil blend.",
  "keywords": [],
  "locale": "en-IN",
  "themeColor": "#3a442a",
  "image": "https://files.monstarx.app/vcotd96ntq/public/storefront/ad49f5f7834223309243b5b0be9eb4aa111a2497/dr-pradeepas-skin-care-oil.jpg",
  "imageAlt": "Dr. Pradeepa’s Skin Care Oil beside a halved coconut and lemongrass on sunlit stone.",
  "twitterSite": "",
  "twitterCard": "summary_large_image",
  "indexable": false,
  "robots": {
    "mode": "custom",
    "disallow": [],
    "aiCrawlers": "allow",
    "custom": "User-agent: facebookexternalhit\nUser-agent: Facebot\nUser-agent: WhatsApp\nUser-agent: Twitterbot\nUser-agent: LinkedInBot\nUser-agent: Slackbot\nUser-agent: Slackbot-LinkExpanding\nUser-agent: Discordbot\nUser-agent: TelegramBot\nAllow: /\n\nUser-agent: *\nDisallow: /"
  },
  "sitemap": {
    "enabled": true,
    "exclude": [],
    "extra": []
  },
  "llms": {
    "enabled": true,
    "summary": "",
    "notes": ""
  },
  "organization": {
    "name": "Dr. Pradeepa’s Skin, Hair & Laser Clinic",
    "type": "Organization",
    "logo": null,
    "sameAs": [],
    "email": "",
    "phone": "",
    "address": ""
  },
  "verification": {
    "google": "",
    "bing": "",
    "yandex": "",
    "pinterest": ""
  },
  "faq": [],
  "pages": [
    {
      "path": "/",
      "title": "Dr. Pradeepa’s Skin Care Oil | Cold-Pressed Coconut Blend",
      "description": "From a family chekku mill in Pattukkottai to Dr. Pradeepa’s clinic, discover the 80-year tradition behind this cold-pressed coconut oil blend.",
      "summary": "A single-product storefront for Dr. Pradeepa’s Skin Care Oil, whose supplied label states sulfur free and paraben free. Dr. Pradeepa Surendran practises at Dr Pradeepa’s Skin, Hair & Laser Clinic, 18/B, Pillaiyar Koil St, Thangavel Nagar, Pattukkottai, Tamil Nadu 614601. Customers can send an order enquiry. Price, ingredients, suitability, pack size, availability, delivery and payment must be confirmed with the clinic before purchase. No online payment is taken."
    },
    {
      "path": "/favicon.ico"
    },
    {
      "path": "/llms.txt"
    },
    {
      "path": "/media/$name"
    },
    {
      "path": "/robots.txt"
    },
    {
      "path": "/sitemap.xml"
    }
  ],
  "paths": [
    "/",
    "/favicon.ico",
    "/llms.txt",
    "/media/$name",
    "/robots.txt",
    "/sitemap.xml"
  ]
}

export default seo
