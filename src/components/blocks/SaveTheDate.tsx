import { EVENT_DATE, EVENT_DATE_ISO } from '@/lib/constants'

export function SaveTheDate() {
  return (
    <div className="flex flex-col items-center gap-3 md:gap-4">
      <p className="rounded-full bg-mint px-4 py-1.5 text-xs md:text-sm font-bold uppercase tracking-[0.25em] text-very-dark">
        Save the date
      </p>
      <p className="text-[1.75rem] leading-tight sm:text-4xl md:text-5xl font-black tracking-tight text-white">
        <time dateTime={EVENT_DATE_ISO}>{EVENT_DATE}</time>
      </p>
      <p className="text-base md:text-lg text-white/80">More news soon — stay tuned!</p>
    </div>
  )
}
