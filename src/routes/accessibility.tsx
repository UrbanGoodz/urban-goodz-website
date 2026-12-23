import { createFileRoute } from '@tanstack/react-router'
import { PageHero } from '~/components/PageHero'
import { Reveal } from '~/components/primitives'
import { site } from '~/lib/site'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/accessibility')({
  head: () => {
    const s = seo({
      title: 'Accessibility Statement — Urban Goodz',
      description: 'Urban Goodz commitment to digital accessibility across web and mobile applications.',
      path: '/accessibility',
    })
    return { meta: s.meta, links: s.links }
  },
  component: AccessibilityStatement,
})

function AccessibilityStatement() {
  return (
    <>
      <PageHero
        eyebrow="Inclusion & Access"
        title={
          <>
            Accessibility <span className="text-grad">Statement.</span>
          </>
        }
        lede="Built for every neighbor. We design Urban Goodz across web, iOS, and Android to meet WCAG 2.1 AA standards."
      />
      <section className="surface-paper py-16 md:py-24">
        <div className="container-ug max-w-4xl space-y-8 text-ug-black/80">
          <Reveal className="rounded-3xl border border-line bg-white p-8 shadow-card space-y-5">
            <h2 className="font-display text-2xl font-bold text-ug-black">Our Commitment</h2>
            <p className="text-sm leading-relaxed">
              Urban Goodz is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone across our Customer, Vendor, and Driver applications and apply relevant accessibility standards (WCAG 2.1 Level AA).
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">Assistive Technology &amp; Voice Support</h2>
            <p className="text-sm leading-relaxed">
              Our web and mobile interfaces support keyboard navigation, semantic landmarks, reduced-motion preferences, high-contrast typography, screen readers (VoiceOver and TalkBack), and hands-free voice interaction through Skylar and Monique.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">Feedback &amp; Assistance</h2>
            <p className="text-sm leading-relaxed">
              If you encounter an accessibility barrier on any Urban Goodz property, please contact us at{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-seasoning-600 underline">
                {site.email}
              </a>{' '}
              or call {site.phone} so we can assist you and remediate the issue promptly.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
