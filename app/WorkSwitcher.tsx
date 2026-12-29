import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

type Work = {
  name: string
  icon: string
  tagline: string
}

type WorkSwitcherProps = {
  className: string
  category: string
  featured: Work & { href: string; description: string; year: string }
  upcoming: Work
  labels: { inDev: string; showWork: (name: string) => string }
}

export function WorkCategory({ children }: { children: string }) {
  return (
    <p className="pt-5 md:pt-6 mb-4 text-sm font-medium tracking-[0.2em] text-foreground/45 uppercase text-center">
      {children}
    </p>
  )
}

function WorkHeading({ work, linked }: { work: Work; linked?: boolean }) {
  return (
    <div className="flex items-center gap-4">
      <Image
        src={work.icon}
        alt=""
        width={64}
        height={64}
        className="w-16 h-16 shrink-0 rounded-[14px] object-contain shadow-sm"
      />
      <div className="min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="text-xl md:text-2xl font-medium text-balance">{work.name}</h3>
          {linked && (
            <ArrowUpRight aria-hidden className="w-4 h-4 shrink-0 text-foreground/30 group-hover:text-foreground/60 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
          )}
        </div>
        <p className="text-base text-foreground/60 mt-0.5">{work.tagline}</p>
      </div>
    </div>
  )
}

export default function WorkSwitcher({ className, category, featured, upcoming, labels }: WorkSwitcherProps) {
  const [showUpcoming, setShowUpcoming] = useState(false)
  const buttonLabel = labels.showWork(showUpcoming ? featured.name : upcoming.name)
  const panelClass = "col-start-1 row-start-2 min-w-0 px-6 pb-6 md:px-8 md:pb-8 transition-[opacity,transform,visibility] duration-300 motion-reduce:transition-none"

  return (
    <div className={cn("relative grid min-w-0", className)}>
      {/* The category stays in the first row while the panels share the second. */}
      <div className="relative grid grid-cols-1 grid-rows-[auto_1fr] overflow-hidden rounded-2xl bg-neutral-50 border border-black/[0.06] has-[a:hover]:bg-neutral-100">
        <WorkCategory>{category}</WorkCategory>
        <a
          href={featured.href}
          target="_blank"
          rel="noopener noreferrer"
          inert={showUpcoming}
          className={cn(
            panelClass,
            "group flex flex-col before:absolute before:inset-0 focus-visible:-outline-offset-4",
            showUpcoming && "invisible opacity-0 motion-safe:-translate-x-4"
          )}
        >
          <WorkHeading work={featured} linked />
          <p className="my-4 text-foreground/45 leading-[1.8] text-sm">{featured.description}</p>
          <p className="mt-auto text-foreground/30 text-xs tracking-widest">{featured.year}</p>
        </a>
        <div
          inert={!showUpcoming}
          className={cn(panelClass, "flex flex-col justify-between gap-4", !showUpcoming && "invisible opacity-0 motion-safe:translate-x-4")}
        >
          <WorkHeading work={upcoming} />
          <p className="flex items-center gap-2 text-sm text-foreground/60">
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {labels.inDev}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setShowUpcoming(value => !value)}
        aria-label={buttonLabel}
        title={buttonLabel}
        className="group absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 grid h-11 w-11 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-foreground/60"
      >
        <span className="grid h-8 w-8 place-items-center rounded-full bg-white border border-black/10 shadow-sm text-foreground/60 transition-colors group-hover:text-foreground group-hover:border-black/25">
          <ChevronRight aria-hidden className={cn("h-4 w-4 motion-safe:transition-transform", showUpcoming && "rotate-180")} />
        </span>
      </button>
      <span className="sr-only" role="status">
        {showUpcoming ? `${upcoming.name} · ${labels.inDev}` : featured.name}
      </span>
    </div>
  )
}
