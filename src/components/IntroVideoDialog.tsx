import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react'
import { SpeakerSlash } from '@phosphor-icons/react'
import introVideoUrl from '@/assets/intro/hoy-intro.mp4'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'

const INTRO_TITLE_WORDS = 'Welcome to Hands On Youth & Family Project Inc.'.split(' ')

function IntroVideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const [muted, setMuted] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    let cancelled = false

    // Browsers block autoplay with sound until the visitor interacts with the page,
    // so fall back to muted playback and offer a one-tap unmute.
    video.play().catch((error: unknown) => {
      if (cancelled || !(error instanceof DOMException) || error.name !== 'NotAllowedError') return
      video.muted = true
      video.play().catch(() => {})
    })

    return () => {
      cancelled = true
    }
  }, [])

  return (
    <div className="relative bg-black">
      <video
        ref={videoRef}
        src={introVideoUrl}
        className="block aspect-[848/464] max-h-[calc(100dvh-13rem)] w-full bg-black object-contain"
        controls
        playsInline
        preload="auto"
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      />
      {muted && (
        <Button
          type="button"
          size="lg"
          className="absolute left-3 top-3 bg-accent shadow-lg hover:bg-accent/90"
          onClick={() => {
            const video = videoRef.current
            if (!video) return
            video.muted = false
            void video.play().catch(() => {})
          }}
        >
          <SpeakerSlash size={20} weight="bold" />
          Tap for sound
        </Button>
      )}
    </div>
  )
}

type IntroVideoDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function IntroVideoDialog({ open, onOpenChange }: IntroVideoDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        aria-describedby={undefined}
        className="max-h-[calc(100dvh-1rem)] max-w-[calc(100%-1rem)] gap-0 overflow-y-auto p-0 sm:max-w-5xl"
      >
        <DialogHeader className="px-5 py-4 pr-12 sm:px-6">
          <DialogTitle className="text-xl leading-tight sm:text-3xl">
            {INTRO_TITLE_WORDS.map((word, index) => (
              <Fragment key={index}>
                {index > 0 && ' '}
                <span className="intro-title-word" style={{ '--word-index': index } as CSSProperties}>
                  {word}
                </span>
              </Fragment>
            ))}
          </DialogTitle>
        </DialogHeader>
        <IntroVideoPlayer />
        <div className="flex justify-end px-5 py-3 sm:px-6">
          <DialogClose asChild>
            <Button variant="outline">Close</Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  )
}
