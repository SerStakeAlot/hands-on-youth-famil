import { lazy, Suspense, useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'
import { BookOpen, PuzzlePiece, ForkKnife, Users, ArrowSquareOut, PlayCircle } from '@phosphor-icons/react'
import { IntroVideoDialog } from '@/components/IntroVideoDialog'
import { Reviews } from '@/components/Reviews'
import coats from '@/assets/winter/preview-8.webp'

const Gallery = lazy(() => import('./Gallery').then(module => ({ default: module.Gallery })))

// Auto-open the intro once per site visit, not every time the visitor navigates back to Home.
let introShownThisVisit = false

const ENROLL_URL =
  'https://schools.mybrightwheel.com/admissions/packet/03c63a2a-1f7f-479e-ad5a-c24ab5a51b5b/fill?school_id=32537d74-74ff-4707-8e81-cae85182cdc0'

const afterschoolHighlights = [
  { icon: BookOpen, label: 'Tutoring' },
  { icon: PuzzlePiece, label: 'Personalized Planning for Autism Scholars' },
  { icon: ForkKnife, label: 'Healthy Snack & Dinner' },
  { icon: Users, label: 'Family Engagement' },
]

export function Home() {
  const [introOpen, setIntroOpen] = useState(!introShownThisVisit)
  const [showBackground, setShowBackground] = useState(false)

  useEffect(() => {
    introShownThisVisit = true
    const media = matchMedia('(min-width: 768px) and (prefers-reduced-motion: no-preference)')
    const update = () => setShowBackground(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  return (
    <section className="relative py-14 sm:py-20 px-4">
      <IntroVideoDialog open={introOpen} onOpenChange={setIntroOpen} />
      <div className="fixed inset-0 z-0 pointer-events-none" aria-hidden="true">
        {showBackground && (
          <Suspense fallback={null}>
            <Gallery style={{ height: '100%', minHeight: '100%' }} opacity={0.35} />
          </Suspense>
        )}
      </div>
      <div className="relative z-10 mx-auto max-w-5xl space-y-6 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight">
          <span className="text-primary block font-hero-script">Hands On Youth & Family</span>
          <span className="text-secondary block font-hero-script">Project Inc.</span>
        </h1>
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border/60 bg-background shadow-2xl">
          <div className="relative z-10 px-6 py-10 sm:px-10">
            <p className="text-base sm:text-lg text-muted-foreground mb-8 sm:mb-10 leading-relaxed">
              Educating families and bridging gaps with young children&apos;s social, emotional, and educational development
              needs in and outside the classroom.
            </p>
            <div className="flex gap-3 sm:gap-4 justify-center flex-wrap">
              <Button size="lg" className="w-full sm:w-auto bg-accent hover:bg-accent/90" asChild>
                <Link to="/programs">Get Involved</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                <Link to="/about">Learn More</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto" onClick={() => setIntroOpen(true)}>
                <PlayCircle size={20} weight="fill" />
                Watch Intro Video
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-12 rounded-3xl border border-border/60 bg-card/70 px-6 py-8 sm:px-10 sm:py-10 text-left shadow-sm">
          <div className="text-center sm:text-left mb-6">
            <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground mb-2">Now Enrolling</p>
            <h2 className="text-2xl sm:text-3xl font-bold">Afterschool Enrichment Program</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {afterschoolHighlights.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/80 px-4 py-3"
              >
                <Icon size={24} className="text-primary shrink-0" weight="duotone" />
                <span className="text-sm sm:text-base font-medium">{label}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3 justify-center sm:justify-start">
            <Button className="bg-accent hover:bg-accent/90" asChild>
              <a href={ENROLL_URL} target="_blank" rel="noopener noreferrer">
                Enroll Now
                <ArrowSquareOut className="ml-2" size={18} weight="bold" />
              </a>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/programs">See program details</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link to="/gallery">View Photo Gallery</Link>
            </Button>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            We use Brightwheel for all registration purposes.
          </p>
        </div>
        <Link to="/gallery" className="flex items-center gap-5 rounded-3xl border bg-card p-4 text-left shadow-sm hover:border-primary">
          <img src={coats} alt="" loading="lazy" className="w-24 sm:w-32 aspect-[3/4] rounded-2xl" />
          <div>
            <h2 className="text-xl sm:text-3xl font-bold">Winter Coat Drive</h2>
            <span className="mt-2 block font-medium text-primary underline underline-offset-4">View all 10 photos</span>
          </div>
        </Link>
      </div>
      <div className="relative z-10">
        <Reviews />
      </div>
    </section>
  )
}
