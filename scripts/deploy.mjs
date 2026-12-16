/**
 * Publishes dist/ to the gh-pages branch, which GitHub Pages serves.
 * Run with `npm run deploy`. It adds a normal commit and never rewrites history.
 */
import { execFileSync } from 'node:child_process'
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const dist = path.join(root, 'dist')
const git = (args, cwd = root) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim()

if (!existsSync(path.join(dist, 'index.html'))) throw new Error('Run `npm run build` first')

const branch = 'gh-pages'
const source = git(['rev-parse', '--short', 'HEAD'])
const work = mkdtempSync(path.join(tmpdir(), 'gh-pages-'))
const published = git(['ls-remote', '--heads', 'origin', branch])

// A separate clone keeps this folder and its branch untouched.
git(['init', '-q', '-b', branch], work)
git(['remote', 'add', 'origin', git(['remote', 'get-url', 'origin'])], work)
if (published) {
  git(['fetch', '-q', '--depth=1', 'origin', branch], work)
  git(['reset', '-q', '--hard', 'FETCH_HEAD'], work)
}
for (const name of readdirSync(work)) {
  if (name !== '.git') rmSync(path.join(work, name), { recursive: true })
}
cpSync(dist, work, { recursive: true })
writeFileSync(path.join(work, '.nojekyll'), '')
// This branch is already built, so Vercel must not try to build it as a preview.
writeFileSync(path.join(work, 'vercel.json'), '{ "git": { "deploymentEnabled": false } }\n')

git(['add', '-A'], work)
if (git(['status', '--porcelain'], work)) {
  const who = ['user.name', 'user.email'].flatMap((k) => ['-c', `${k}=${git(['config', k])}`])
  git([...who, 'commit', '-q', '-m', `Publish ${source}`], work)
  git(['push', '-q', 'origin', branch], work)
  console.log(`Published ${source} to ${branch}`)
} else {
  console.log('Nothing has changed since the last publish')
}
rmSync(work, { recursive: true })
