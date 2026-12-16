import type { ReactNode } from 'react'
import { PageHero } from '../components/PageHero'
import { External } from '../components/links'
import { APP_PRIVACY_URL, COMPANY, CONTACT_EMAIL, PLAY_STORE_URL, HOST } from '../content/site'

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-8">
      <h2 className="text-title">{title}</h2>
      <div className="mt-3 space-y-3 text-fg-2">{children}</div>
    </section>
  )
}

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy, in plain words">
        <p>
          This is a short summary. The app’s own{' '}
          <External href={APP_PRIVACY_URL}>privacy policy</External> is the full version.
        </p>
      </PageHero>
      <div className="tone-paper pb-(--section-y)">
        <div className="wrap">
          <div className="max-w-[720px]">
            <Block title="This website">
              <p>
                This site has no sign-up, no ads, no analytics and no cookies. The due-date tool
                works inside your browser and saves nothing. The site is hosted on {HOST.name}, and{' '}
                {HOST.company} may keep basic server logs, such as IP addresses.
              </p>
            </Block>
            <Block title="What the app collects">
              <p>The app’s policy lists:</p>
              <ul className="list-disc space-y-1 pl-5">
                <li>the mobile number of the person who signs in</li>
                <li>number plates, and photos of them</li>
                <li>RC (registration certificate) and cylinder records</li>
                <li>the location of each check</li>
              </ul>
            </Block>
            <Block title="What it is used for">
              <p>
                To check if a vehicle’s CNG cylinder is certified, and to keep a record of each
                check with its time and place.
              </p>
            </Block>
            <Block title="Who it is shared with">
              <p>
                The <External href={PLAY_STORE_URL}>Google Play listing</External> states that no
                data is shared with third parties.
              </p>
              <p>
                The app’s policy says data is not sold. It is used with the VAHAN and PESO portals
                to run a check, with a printer app to print a sticker, and with legal authorities
                when the law asks for it.
              </p>
            </Block>
            <Block title="Questions">
              <p>
                Write to {COMPANY} at{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className="inline-link">
                  {CONTACT_EMAIL}
                </a>
                .
              </p>
            </Block>
            <p className="rounded-[20px] bg-paper-2 p-6 text-caption text-fg-2">
              This summary was written from the app’s Google Play listing and privacy policy in
              December 2026. It is waiting for review by AssetPlus.
            </p>
          </div>
        </div>
      </div>
    </>
  )
}
