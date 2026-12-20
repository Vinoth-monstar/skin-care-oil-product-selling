// Search and AI-answer-engine settings for this app, written by MonstarX's SEO/GEO settings.
//
// Change them in Preview → SEO/GEO or through the authorized builder SEO tools, not here: every save replaces this file. The managed helper
// src/lib/monstarx/seo.ts turns them into the <head> of every page, /robots.txt, /sitemap.xml and /llms.txt.

import type { SeoConfig } from '@/lib/monstarx/seo'

export const seo: SeoConfig = {
  "siteUrl": "",
  "siteName": "Skin Care Oil Product Selling",
  "defaultTitle": "Dr. Pradeepa’s Skin Care Oil | Thoughtful Everyday Care",
  "titleTemplate": "%s · Dr. Pradeepa’s",
  "defaultDescription": "Discover Dr. Pradeepa’s Skin Care Oil. View the product, explore your care ritual and enquire to order from Dr Pradeepa’s Skin, Hair & Laser Clinic in Pattukkottai.",
  "keywords": [],
  "locale": "en",
  "themeColor": "",
  "image": "https://files.monstarx.app/vcotd96ntq/public/uploads/chat/lbk8ro3pk9/Gemini_Generated_Image_ada2a6eee1bd8639_1_.jpg",
  "imageAlt": "Dr. Pradeepa’s Skin Care Oil with coconut and green palm leaves on warm stone",
  "twitterSite": "",
  "twitterCard": "summary_large_image",
  "indexable": false,
  "robots": {
    "mode": "allow",
    "disallow": [],
    "aiCrawlers": "allow",
    "custom": ""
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
    "name": "Skin Care Oil Product Selling",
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
      "title": "Dr. Pradeepa’s Skin Care Oil | Thoughtful Everyday Care",
      "description": "One little bottle. A thoughtful ritual. Explore Dr. Pradeepa’s Skin Care Oil, see the product and send an order enquiry to the clinic in Pattukkottai, Tamil Nadu.",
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
