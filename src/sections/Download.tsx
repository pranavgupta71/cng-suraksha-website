import { asset } from '../asset'
import { Lines } from '../components/Lines'
import { Phone } from '../components/Picture'
import { Section } from '../components/Section'
import { More, PlayBadge } from '../components/links'
import { download, WEB_APP_URL } from '../content/site'
import { Reveal } from '../motion/Reveal'

export function Download() {
  return (
    <Section
      tone="night"
      id="download"
      labelledBy="download-title"
      className="overflow-hidden !pb-0"
    >
      <div className="wrap grid items-center gap-x-16 gap-y-14 md:grid-cols-[1.3fr_1fr]">
        <div className="md:pb-(--section-y)">
          <Reveal as="h2">
            <span id="download-title" className="block text-display-l">
              <Lines text={download.headline} />
            </span>
          </Reveal>
          <Reveal as="p" index={1} className="mt-6 max-w-[30em] text-body-l text-fg-2">
            {download.body}
          </Reveal>
          <Reveal index={2} className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            <div>
              <PlayBadge />
              <p className="mt-4 text-caption text-fg-2">{download.price}</p>
            </div>
            <div className="hidden items-center gap-4 md:flex">
              <img
                src={asset('qr-play-store.svg')}
                width={112}
                height={112}
                alt="QR code that opens CNG Suraksha on Google Play"
                className="rounded-[14px] bg-white p-1.5"
                loading="lazy"
              />
              <p className="max-w-[10ch] text-caption text-fg-2">{download.qr}</p>
            </div>
          </Reveal>
          <Reveal as="p" index={3} className="mt-9">
            <More href={WEB_APP_URL}>{download.web}</More>
          </Reveal>
        </div>
        <Reveal media className="download-phone">
          <Phone
            name="app/login"
            alt="CNG Suraksha sign-in screen. It asks for a 10-digit mobile number."
          />
        </Reveal>
      </div>
    </Section>
  )
}
