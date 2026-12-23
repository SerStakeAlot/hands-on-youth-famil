import { Dialog, DialogContent, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

const images = import.meta.glob<string>('../assets/winter/*.webp', { eager: true, import: 'default' })
const photos = [
  'Two people posing beneath a red and white balloon arch',
  'A smiling child holding up a pink winter coat',
  'Families looking through coats under the balloon arch',
  'A gray coat held up beside a table of winter jackets',
  'Children looking at winter accessories together',
  'Neighbors gathered around the outdoor clothing tables',
  'Families browsing tables in the winter sunshine',
  'Colorful puffer jackets arranged on a red table',
  'Rows of colorful winter gloves laid out on display',
  'Blue and green coats ready for the community',
].map((alt, index) => ({
  alt,
  preview: images[`../assets/winter/preview-${index + 1}.webp`],
  full: images[`../assets/winter/community-${index + 1}.webp`],
}))

export function WinterPhotos() {
  return (
    <section className="mb-14 text-center">
      <h2 className="text-2xl font-bold">Winter Coat Drive</h2>
      <p className="mt-2 mb-6 text-muted-foreground">Thank you to everyone who helped keep our community warm.</p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {photos.map(({ alt, preview, full }, index) => (
          <Dialog key={full}>
            <DialogTrigger className="cursor-zoom-in overflow-hidden rounded-2xl bg-muted shadow-sm focus-visible:ring-4 focus-visible:ring-primary">
              <img src={preview} alt={alt} loading="lazy" className="aspect-[3/4] w-full object-contain" />
            </DialogTrigger>
            <DialogContent aria-describedby={undefined} className="max-h-[95dvh] overflow-auto p-3 sm:max-w-2xl [&>button]:right-1 [&>button]:top-1 [&>button]:size-11 [&>button]:grid [&>button]:place-items-center">
              <DialogTitle className="pr-10 text-base">Winter Coat Drive · {index + 1} of {photos.length}</DialogTitle>
              <img src={full} alt={alt} className="h-[calc(95dvh-5rem)] w-full rounded-lg object-contain" />
            </DialogContent>
          </Dialog>
        ))}
      </div>
    </section>
  )
}
