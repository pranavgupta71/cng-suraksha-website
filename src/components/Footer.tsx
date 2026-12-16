import { Link } from 'react-router-dom'
import { asset } from '../asset'
import { COMPANY, CONTACT_EMAIL, DISCLAIMER, PLAY_STORE_URL, WEB_APP_URL } from '../content/site'

const groups = [
  {
    title: 'CNG Suraksha',
    links: [
      { label: 'Android app', href: PLAY_STORE_URL },
      { label: 'Web app', href: WEB_APP_URL },
      { label: 'How it works', to: '/how-it-works/' },
    ],
  },
  {
    title: 'Learn',
    links: [
      { label: 'Hydro test', to: '/hydrotest/' },
      { label: 'For stations', to: '/for-stations/' },
      { label: 'Our story', to: '/about/' },
    ],
  },
  {
    title: 'About this site',
    links: [
      { label: 'Sources', to: '/sources/' },
      { label: 'Privacy', to: '/privacy/' },
      { label: 'Contact', href: `mailto:${CONTACT_EMAIL}` },
    ],
  },
]

export function Footer() {
  return (
    <footer className="tone-paper2 border-t border-line pt-16 pb-12 text-caption">
      <div className="wrap">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.6fr_1fr_1fr_1fr] md:gap-12">
          <div className="max-md:col-span-2">
            <img
              src={asset('brand/suraksha-plus.webp')}
              width={429}
              height={97}
              alt="Suraksha Plus. Safety is our first priority."
              className="h-auto w-[200px]"
              loading="lazy"
            />
            <p className="mt-5 max-w-[34ch] text-fg-2">
              Made by {COMPANY}.
              <br />
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-link">
                {CONTACT_EMAIL}
              </a>
            </p>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <h2 className="font-semibold">{group.title}</h2>
              <ul className="mt-3 space-y-1">
                {group.links.map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link to={link.to} className="footer-link">
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="footer-link"
                        {...(link.href?.startsWith('http') && {
                          target: '_blank',
                          rel: 'noopener',
                        })}
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-line pt-6 text-fg-2">
          <p className="max-w-[80ch]">{DISCLAIMER}</p>
          <p className="mt-3">
            Google Play and the Google Play logo are trademarks of Google LLC. © 2026 {COMPANY}
          </p>
        </div>
      </div>
    </footer>
  )
}
