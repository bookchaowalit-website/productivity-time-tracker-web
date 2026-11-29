import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

function baseRobots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

// AI policy (owner decision 2026-11-29, anti-scraping plan D-1/D-4): search engines and AI assistants
// may read the site; crawlers that collect pages to train models may not. The Vercel Firewall
// "AI Crawlers" ruleset blocks training crawlers that ignore robots.txt. ai-training-opt-out
const aiTrainingCrawlers = [
  'GPTBot',
  'CCBot',
  'Google-Extended',
  'Applebot-Extended',
  'ClaudeBot',
  'anthropic-ai',
  'Bytespider',
  'meta-externalagent',
  'cohere-training-data-crawler',
  'omgili',
  'Webzio-Extended',
  'MistralAI-Training',
  'KimiBot',
  'Amazonbot',
  'AI2Bot',
]

export default function robots(): MetadataRoute.Robots {
  const base = baseRobots()
  const rules = Array.isArray(base.rules) ? base.rules : [base.rules]
  return {
    ...base,
    rules: [
      { userAgent: aiTrainingCrawlers, disallow: '/' },
      // A rule without userAgent means every crawler, the same as Next.js renders it.
      ...rules.map((rule) => ({ ...rule, userAgent: rule.userAgent ?? '*' })),
    ],
  }
}
