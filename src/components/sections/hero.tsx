import { motion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { SplitText } from '@/components/shared/split-text'
import { StarBorder } from '@/components/shared/star-border'
import { CONTACT_EMAIL_HREF } from '@/lib/contact'

const HEADING_LINES = ['Connecting creators, brands', 'and opportunities that matter.'] as const

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: 'easeOut' as const },
})

export function Hero() {
  return (
    <section className="flex flex-col items-center pt-6 text-center md:pt-10">
      <motion.p {...fadeUp(0.05)} className="flex items-center gap-2 text-xs">
        <span aria-hidden="true" className="size-1.5 rounded-full bg-coral-500" />
        Influencer management for brands and creators
      </motion.p>

      <h1 className="mt-6 max-w-5xl md:mt-8 text-4xl leading-[1.05] font-medium tracking-[-0.04em] sm:text-5xl md:text-6xl lg:text-7xl">
        <SplitText lines={HEADING_LINES} delay={0.25} />
      </h1>

      <motion.p {...fadeUp(1.0)} className="mt-6 max-w-xl text-pretty text-base text-foreground/80 md:text-lg lg:text-xl">
        We help creators grow their influence and connect brands with the voices that move audiences.
      </motion.p>

      <motion.div {...fadeUp(1.15)} className="mt-8 md:mt-10">
        <StarBorder
          href={CONTACT_EMAIL_HREF}
          duration={4}
          trailLength={0.3}
          thickness={1}
          radius={16}
          glow={0.6}
          hover="lap"
          clickPulse
          theme="dark"
          backgroundColor="var(--primary)"
          textColor="var(--primary-foreground)"
          borderColor="color-mix(in oklab, white 35%, transparent)"
          className="h-14 gap-3 px-8 text-base font-semibold hover:brightness-110"
        >
          Get started
          <ArrowUpRight aria-hidden="true" className="size-5" />
        </StarBorder>
      </motion.div>

      <HeroPreview />
    </section>
  )
}

function HeroPreview() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.8, delay: 1.3, ease: 'easeOut' }}
      className="relative mt-12 md:mt-16 flex h-72 w-full items-center justify-center overflow-hidden rounded-3xl bg-linear-to-br from-lavender-300 via-lavender-400 to-lavender-600 sm:h-96 md:h-[28rem]"
    >
      {/* soft glow blobs */}
      <div aria-hidden="true" className="absolute -top-16 -left-10 size-72 rounded-full bg-lavender-200/60 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-10 -bottom-20 size-80 rounded-full bg-lavender-600/60 blur-3xl" />
      <div aria-hidden="true" className="absolute bottom-0 left-1/3 size-56 rounded-full bg-coral-300/50 blur-3xl" />

      <img
        src="/hero-preview.svg"
        alt="A brand brief is matched with the right creator, then launched"
        className="relative h-full w-auto max-w-none"
      />
    </motion.div>
  )
}
