import { useRef, useState } from 'react'
import { Play } from 'lucide-react'
import { cn } from '../../lib/cn'

interface Props {
  src: string
  poster: string
  duration: string
  label: string
  className?: string
}

/** Vídeo vertical que só carrega e toca (com som) quando a pessoa clica. */
export function VideoPlayer({ src, poster, duration, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  const start = () => {
    const v = ref.current
    if (!v) return
    document.querySelectorAll("video").forEach((o) => o !== v && o.pause())
    setPlaying(true)
    v.play().catch(() => setPlaying(false))
  }

  return (
    <div className={cn('relative aspect-[9/16] overflow-hidden rounded-[6px] bg-card ring-1 ring-white/10 shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]', className)}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        preload="none"
        playsInline
        controls={playing}
        onEnded={() => setPlaying(false)}
        className="h-full w-full object-cover"
        aria-label={label}
      />
      {!playing && (
        <button
          type="button"
          onClick={start}
          className="group absolute inset-0 flex flex-col items-center justify-end gap-3 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent pb-6 text-white sm:pb-10"
          aria-label={`Assistir: ${label} (${duration})`}
        >
          <span className="grid h-12 w-12 place-items-center rounded-full bg-pine ring-8 sm:h-16 sm:w-16 ring-pine/25 transition duration-300 group-hover:scale-105 group-hover:bg-pine-hover">
            <Play aria-hidden className="ml-1 h-5 w-5 fill-current sm:h-6 sm:w-6" />
          </span>
          <span className="text-xs font-semibold sm:text-sm">Assistir · {duration}</span>
        </button>
      )}
    </div>
  )
}
