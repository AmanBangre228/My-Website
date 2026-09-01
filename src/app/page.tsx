// ─────────────────────────────────────────────────────────────────────────────
// Home Page (/) — Theme: LIME
// ─────────────────────────────────────────────────────────────────────────────
import type { Metadata } from 'next'
import { ThemeController } from '@/components/ui/ThemeController'
import { Hero }          from '@/components/sections/Hero'
import { Marquee }       from '@/components/sections/Marquee'
import { FeaturedWork }  from '@/components/sections/FeaturedWork'
import { AboutTeaser }   from '@/components/sections/AboutTeaser'
import { BuildCTA }      from '@/components/ui/BuildCTA'
import { ParticleFieldClient } from '@/components/canvas/ClientScenes'


export const metadata: Metadata = {
  title: 'Aman Bangre — Engineering the Future',
  description:
    'Aman Bangre is a creative studio building bold, immersive digital experiences at the intersection of design, code, and technology.',
}

export default function HomePage() {
  return (
    <>
      {/* GPU particle field — TREE shape, lime theme */}
      <ParticleFieldClient
        shape="tree"
        primaryColor="#C8FF00"
        accentColor="#aaffaa"
        mouseColor="#C8FF00"
        bloomIntensity={1.4}
      />

      <ThemeController theme="lime" />
      <Hero />
      <Marquee />
      <FeaturedWork />
      <AboutTeaser />
      <BuildCTA />
    </>
  )
}
