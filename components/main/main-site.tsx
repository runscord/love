import { PixelArt } from '@/components/pixel-art'
import { HEART } from '@/lib/sprites'
import { CassettePlayer } from '@/components/cassette-player'
import { TopBar } from './top-bar'
import { CameraSection } from './camera-section'
import { BouquetSection } from './bouquet-section'
import { LoveLetter } from './love-letter'
import { FerrisWheel } from './ferris-wheel'
import { GallerySection } from './gallery-section'

export function MainSite({ galleryPhotos }: { galleryPhotos: string[] }) {
  return (
    <div className="animate-fade-up min-h-dvh">
      <TopBar />
      <CassettePlayer />
      <main className="mx-auto flex max-w-3xl flex-col items-center gap-28 px-5 py-16">
        <CameraSection />
        <BouquetSection />
        <LoveLetter />
        <FerrisWheel />
        <GallerySection photos={galleryPhotos} />
        <footer className="flex flex-col items-center gap-6 pb-10 text-center">
          <PixelArt sprite={HEART} scale={8} className="animate-heartbeat" />
          <p className="text-balance text-3xl leading-snug text-primary pixel-text-shadow md:text-5xl">
            {'i love you babe, and im lucky to have u <3'}
          </p>
        </footer>
      </main>
    </div>
  )
}
