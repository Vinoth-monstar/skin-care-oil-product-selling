import { createFileRoute } from '@tanstack/react-router'
import { storefrontMedia } from '@/server/storefront-media'

export const Route = createFileRoute('/media/$name')({
  server: { handlers: { GET: ({ params }) => storefrontMedia(params.name) } },
})
