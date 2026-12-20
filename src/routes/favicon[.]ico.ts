import { createFileRoute } from '@tanstack/react-router'
import { storefrontMedia } from '@/server/storefront-media'

export const Route = createFileRoute('/favicon.ico')({
  server: { handlers: { GET: () => storefrontMedia('favicon.ico') } },
})
