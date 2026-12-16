import { preview } from 'vite'
import { BASE_PATH } from '../src/content/site'

/** Serves dist/ the way `npx vite preview` does. Run `npm run build` first. */
export async function serve() {
  const server = await preview({ preview: { port: 4790 }, logLevel: 'warn' })
  const local = server.resolvedUrls?.local[0]
  if (!local) throw new Error('The preview server did not start')
  return {
    origin: new URL(local).origin,
    url: (path: string) => `${new URL(local).origin}${BASE_PATH}${path}`,
    close: () => server.close(),
  }
}
