import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHero } from '~/components/PageHero'
import { Reveal } from '~/components/primitives'
import { site } from '~/lib/site'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/privacy')({
  head: () => {
    const s = seo({
      title: 'Privacy Policy — Urban Goodz',
      description: 'How Urban Goodz collects, protects, and uses customer, vendor, and driver information across our mobile apps and web portals.',
      path: '/privacy',
    })
    return { meta: s.meta, links: s.links }
  },
  component: PrivacyPolicy,
})

function PrivacyPolicy() {
  return (
    <>
      <PageHero
        eyebrow="Legal & Privacy"
        title={
          <>
            Privacy <span className="text-grad">Policy.</span>
          </>
        }
        lede="How Urban Goodz protects customer, business partner, creator, and driver data across every application."
      />
      <section className="surface-paper py-16 md:py-24">
        <div className="container-ug max-w-4xl space-y-8 text-ug-black/80">
          <Reveal className="rounded-3xl border border-line bg-white p-8 shadow-card space-y-5">
            <h2 className="font-display text-2xl font-bold text-ug-black">1. Information We Collect</h2>
            <p className="text-sm leading-relaxed">
              Urban Goodz collects account contact information (name, email, phone number, delivery addresses), order and booking history, role verification documents for drivers and business partners, and device push notification tokens required to fulfill orders and services.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">2. Fashion Fit &amp; Biometric / Photo Privacy</h2>
            <p className="text-sm leading-relaxed">
              Measurement photos uploaded to Fashion Fit AI are stored on private, encrypted storage and accessed solely via signed URLs when you explicitly grant consent to share them with a Stylist or Tailor. Fashion Fit photos are never posted to Creator Space, community feeds, reels, or marketing surfaces.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">3. Location &amp; Real-Time Dispatch</h2>
            <p className="text-sm leading-relaxed">
              Customer location is used to determine zone eligibility, nearby businesses, and accurate delivery dropoff coordinates. Driver location is collected during active shifts and deliveries to power route optimization, live order tracking, and Goodz Samaritan roadside dispatch.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">4. Payments &amp; Financial Security</h2>
            <p className="text-sm leading-relaxed">
              Payment card credentials are tokenized and processed directly by PCI-DSS compliant payment processors (Stripe and Adyen). Urban Goodz never stores raw primary account numbers (PAN) or CVV codes on its servers.
            </p>
            <h2 className="font-display text-2xl font-bold text-ug-black">5. Account Deletion &amp; Data Rights</h2>
            <p className="text-sm leading-relaxed">
              You may update or delete your account at any time from the Profile settings inside the Urban Goodz mobile applications or by contacting us at{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-seasoning-600 underline">
                {site.email}
              </a>
              . See{' '}
              <Link to="/account-deletion" className="font-semibold text-seasoning-600 underline">
                how to delete your account and what is kept
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
