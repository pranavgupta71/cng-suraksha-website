import { Link } from 'react-router-dom'
import { PageHero } from '../components/PageHero'
import { More } from '../components/links'

export default function NotFound() {
  return (
    <div className="grid min-h-[72svh] content-center">
      <PageHero eyebrow="404" title="This page isn’t here.">
        <p>The link may be old, or the address may have a typing mistake.</p>
        <p className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
          <Link to="/" className="btn">
            Go to the home page
          </Link>
          <More to="/how-it-works/">See how it works</More>
        </p>
      </PageHero>
    </div>
  )
}
