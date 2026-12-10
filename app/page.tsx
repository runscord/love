import { readdir } from 'node:fs/promises'
import path from 'node:path'
import { Experience } from '@/components/experience'
import { MainSite } from '@/components/main/main-site'

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|avif)$/i

async function getGalleryPhotos() {
  try {
    const files = await readdir(path.join(process.cwd(), 'public', 'gallery'))
    return files
      .filter((f) => IMAGE_EXT.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/gallery/${encodeURIComponent(f)}`)
  } catch {
    return []
  }
}

export default async function Page() {
  const galleryPhotos = await getGalleryPhotos()
  return <Experience site={<MainSite galleryPhotos={galleryPhotos} />} />
}
