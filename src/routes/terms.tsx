import { createFileRoute } from '@tanstack/react-router'
import { PageHero } from '~/components/PageHero'
import { Reveal } from '~/components/primitives'
import { site } from '~/lib/site'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/terms')({
  head: () => {
    const s = seo({
      title: 'Terms of Service — Urban Goodz',
      description: 'Terms governing use of the Urban Goodz marketplace, Order Anywhere, Fashion Fit, Creator Space, and logistics services.',
      path: '/terms',
    })
    return { meta: s.meta, links: s.links }
  },
  component: TermsOfService,
})

function TermsOfService() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title={
          <>
            Terms of <span className="text-grad">Service.</span>
          </>
        }
        lede="Clear, transparent terms for customers, local businesses, creators, and drivers on the Urban Goodz platform."
      />
      <section className="surface-paper py-16 md:py-24">
        <div className="container-ug max-w-4xl space-y-8 text-ug-black/80">
          <Reveal className="rounded-3xl border border-line bg-white p-8 shadow-card space-y-5">
            <h2 className="font-display text-2xl font-bold text-ug-black">1. Marketplace &amp; Order Fulfillment</h2>
            <p className="text-sm leading-relaxed">
              Urban Goodz connects customers with independent merchants, service providers, creators, and delivery drivers. Merchants are responsible for item preparation, accurate pricing, and compliance with applicable health, safety, and age-restricted product regulations.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">2. Order Anywhere &amp; Custom Quotes</h2>
            <p className="text-sm leading-relaxed">
              When placing an Order Anywhere or Fashion Fit Stylist request, pre-authorization estimates cover item cost, service fees, taxes, and delivery. Final capture never exceeds your authorized ceiling without explicit approval.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">3. Age-Restricted Deliveries</h2>
            <p className="text-sm leading-relaxed">
              Orders containing age-restricted items require valid government-issued photo ID verification at the point of delivery. Drivers are required to refuse handoff if valid identification cannot be verified.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">4. Cancellations, Refunds &amp; Disputes</h2>
            <p className="text-sm leading-relaxed">
              Customers may request cancellations or refunds for missing, damaged, or undelivered orders directly through the in-app Help &amp; Support center or by emailing{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-seasoning-600 underline">
                {site.email}
              </a>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
