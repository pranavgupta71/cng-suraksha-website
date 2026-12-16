import { type Faq, faqs } from '../content/faq'
import { More } from './links'

export function FaqList({ items = faqs }: { items?: Faq[] }) {
  return (
    <div className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="faq border-b border-line">
          <summary>
            <h3 className="text-title">{item.q}</h3>
            <svg width="18" height="11" viewBox="0 0 18 11" fill="none" aria-hidden>
              <path
                d="m1.500 1.500 7.500 7.500 7.500-7.500"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </summary>
          <div className="max-w-[680px] pb-8 text-fg-2">
            <p>{item.a}</p>
            {item.link && (
              <p className="mt-3">
                {'url' in item.link ? (
                  <More href={item.link.url}>{item.link.label}</More>
                ) : (
                  <More to={item.link.to}>{item.link.label}</More>
                )}
              </p>
            )}
          </div>
        </details>
      ))}
    </div>
  )
}
