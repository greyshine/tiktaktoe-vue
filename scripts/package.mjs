import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  rmSync,
  statSync,
  writeFileSync,
} from 'node:fs'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const rootDir = join(dirname(fileURLToPath(import.meta.url)), '..')
const packageJson = JSON.parse(readFileSync(join(rootDir, 'package.json'), 'utf8'))
const distDir = join(rootDir, 'dist')
const artifactsDir = join(rootDir, 'artifacts')

if (!existsSync(join(distDir, 'index.html'))) {
  throw new Error('Production files not found in dist/. Run "npm run build" first.')
}

const archiveName = `${packageJson.name.replace(/^@/, '').replace('/', '-')}-${packageJson.version}.tar.gz`
const archivePath = join(artifactsDir, archiveName)
const checksumPath = `${archivePath}.sha256`

// Package every built file (except hidden files) with paths relative to dist/,
// so extracting the archive into a web root produces index.html directly there.
const entries = readdirSync(distDir)
  .filter((entry) => !entry.startsWith('.'))
  .sort()

if (entries.length === 0) {
  throw new Error('dist/ is empty. Run "npm run build" first.')
}

mkdirSync(artifactsDir, { recursive: true })
rmSync(archivePath, { force: true })

try {
  execFileSync('tar', ['-czf', archivePath, '-C', distDir, ...entries], { stdio: 'inherit' })
} catch (error) {
  throw new Error('Could not create the archive. The "tar" command is required.', {
    cause: error,
  })
}

const checksum = createHash('sha256').update(readFileSync(archivePath)).digest('hex')
writeFileSync(checksumPath, `${checksum}  ${archiveName}\n`)

const sizeInKb = (statSync(archivePath).size / 1024).toFixed(1)

console.log(`Created ${relative(rootDir, archivePath)} (${sizeInKb} kB)`)
console.log(`Included: ${entries.join(', ')}`)
console.log(`SHA-256: ${checksum}`)
console.log(`Checksum written to ${relative(rootDir, checksumPath)}`)
