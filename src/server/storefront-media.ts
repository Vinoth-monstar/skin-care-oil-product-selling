import { storage } from '@/lib/storage'

// MonstarX imports the source from GitHub but omits binary files. Static hosts
// serve public/ directly. On MonstarX, cache the same file in the project's
// public storage and let its CDN handle seeking, range requests and caching.
const originalRevision = 'e06d6cb8f806c20ef62aeb5e46fcec15b72de825'
const shareCard = 'dr-pradeepas-skin-care-oil.jpg'
const shareRevision = 'ad49f5f7834223309243b5b0be9eb4aa111a2497'
const source = 'https://raw.githubusercontent.com/Vinoth-monstar/skin-care-oil-product-selling'
const media = new Set([
  shareCard, 'favicon.ico', 'application-adult.webp', 'application-older-adult.webp',
  'botanicals.webp', 'chekku-heritage.webp', 'clinic-heritage.webp', 'family-portrait.webp',
  'oil-360-poster.webp', 'oil-360.mp4', 'oil-front-back.webp', 'oil-front.webp',
  'oil-macro.webp', 'oil-on-stone.webp',
  ...['blend', 'family', 'mill'].flatMap(id => [
    `film-${id}.mp4`, `preview-${id}.mp4`, `preview-${id}.webp`,
  ]),
  ...['bottle', 'doctor', 'press'].flatMap(id => [`story-${id}.mp4`, `story-${id}.webp`]),
])

export async function storefrontMedia(name: string) {
  if (!media.has(name) || !process.env.MONSTARX_STORAGE_URL) {
    return new Response('Not found', { status: 404 })
  }
  const revision = name === shareCard ? shareRevision : originalRevision
  const key = `public/storefront/${revision}/${name}`
  const url = storage.publicUrl(key)
  const stored = await storage.list(key)
  if (!stored.some(file => file.key === key)) {
    const path = name === 'favicon.ico' ? name : `media/${name}`
    const asset = await fetch(`${source}/${revision}/public/${path}`, { redirect: 'error' })
    if (!asset.ok) return new Response('Media unavailable', { status: 502 })
    const contentType = name.endsWith('.mp4') ? 'video/mp4' :
      name.endsWith('.webp') ? 'image/webp' :
      name.endsWith('.jpg') ? 'image/jpeg' : 'image/x-icon'
    await storage.put(key, await asset.arrayBuffer(), { contentType })
  }
  return new Response(null, {
    status: 302,
    headers: { Location: url, 'Cache-Control': 'public, max-age=3600' },
  })
}
