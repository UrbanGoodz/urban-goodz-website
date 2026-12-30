import { createFileRoute, Link } from '@tanstack/react-router'
import { PageHero } from '~/components/PageHero'
import { Reveal } from '~/components/primitives'
import { site } from '~/lib/site'
import { seo } from '~/utils/seo'

export const Route = createFileRoute('/account-deletion')({
  head: () => {
    const s = seo({
      title: 'Delete Your Account — Urban Goodz Delivery',
      description:
        'How to delete your Urban Goodz Delivery account, what is deleted, what is kept, and how to ask us to remove other data.',
      path: '/account-deletion',
    })
    return { meta: s.meta, links: s.links }
  },
  component: AccountDeletion,
})

const h2 = 'font-display text-2xl font-bold text-ug-black'
const list = 'space-y-2 pl-5 text-sm leading-relaxed'

function SupportEmail({ subject }: { subject: string }) {
  return (
    <a
      href={`mailto:${site.email}?subject=${encodeURIComponent(subject)}`}
      className="font-semibold text-seasoning-700 underline"
    >
      {site.email}
    </a>
  )
}

function AccountDeletion() {
  return (
    <>
      <PageHero
        eyebrow="Urban Goodz Delivery app"
        title={
          <>
            Delete your <span className="text-grad">account.</span>
          </>
        }
        lede="How to delete your Urban Goodz Delivery account, and what happens to your data."
      />
      <section className="surface-paper py-16 md:py-24">
        <div className="container-ug max-w-4xl text-ug-black/80">
          <Reveal className="rounded-3xl border border-line bg-white p-8 shadow-card space-y-5">
            <h2 className={h2}>Delete it in the app</h2>
            <ol className={`list-decimal ${list}`}>
              <li>Open Urban Goodz Delivery and sign in.</li>
              <li>
                Open <strong>Menu</strong>, then tap <strong>Edit Profile</strong>.
              </li>
              <li>Tap the three dots at the top right.</li>
              <li>
                Tap <strong>Delete Account</strong>, then tap <strong>Yes</strong>.
              </li>
            </ol>
            <p className="text-sm leading-relaxed">
              If you have an order in progress, you can delete your account once it is finished.
              Deleting an account cannot be undone.
            </p>

            <h2 className={h2}>If you can’t use the app</h2>
            <p className="text-sm leading-relaxed">
              Email <SupportEmail subject="Delete my account" /> with the subject “Delete my
              account”. Send it from the email address on your account, or include the phone number
              on your account, so we can confirm it is yours. Please don’t email passwords, card
              numbers or ID photos.
            </p>

            <h2 className={h2}>What is deleted</h2>
            <ul className={`list-disc ${list}`}>
              <li>Your account, including your name, email, phone number and sign-in details</li>
              <li>Your in-app chat contact record</li>
              <li>Your comments on creator reels, creators you follow, and events you saved</li>
            </ul>

            <h2 className={h2}>What is not deleted automatically</h2>
            <ul className={`list-disc ${list}`}>
              <li>
                Order, payment and refund records, including the delivery details on those orders. We
                keep these for accounting, refunds, disputes and legal requirements.
              </li>
              <li>Saved addresses, wallet and loyalty history, and recent searches</li>
              <li>Photos, files and messages you sent, including chats with Skylar</li>
              <li>Fashion Fit photos and measurements</li>
              <li>ID details and photos you gave us for roadside help</li>
              <li>Reviews and community posts</li>
            </ul>

            <h2 className={h2}>Ask us to remove other data</h2>
            <p className="text-sm leading-relaxed">
              You can ask us to remove any of the data above, with or without deleting your account.
              Email <SupportEmail subject="Delete my data" /> with the subject “Delete my data” and
              tell us what you want removed. If we have to keep something, such as a payment record,
              we will tell you.
            </p>

            <p className="border-t border-line pt-5 text-sm leading-relaxed">
              Read more in our{' '}
              <Link to="/privacy" className="font-semibold text-seasoning-700 underline">
                Privacy Policy
              </Link>
              .
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
