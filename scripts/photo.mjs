// Makes the small web copies of the About me photo. Run it with: npm run photo
// It only turns, crops and shrinks the photo. The copies carry no hidden data, such as location.
// Needs a Mac (for sips) and cwebp: brew install webp
import { execFileSync } from 'node:child_process'
import { existsSync, mkdtempSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

// ---------- Change these for a new photo ----------
const original = 'my-photo.jpg' // in the project folder; Git ignores it
const turn = 90 // degrees clockwise: 0, 90, 180 or 270
// The part to keep, as shares of the upright photo from 0 to 1. The height follows from the 4:5 shape.
const crop = {
  center: 0.476, // left to right: where the middle of the face is
  top: 0.219, // top to bottom: a little above the hair
  width: 0.61,
}
// ---------------------------------------------------

const widths = [320, 640, 960] // for normal, sharp and very sharp screens
const folder = 'src/content/photo'

if (!existsSync(original)) {
  console.error(`Can't find ${original} in the project folder.`)
  process.exit(1)
}

const work = mkdtempSync(join(tmpdir(), 'photo-'))
try {
  const upright = join(work, 'upright.png')
  const sRGB = '/System/Library/ColorSync/Profiles/sRGB Profile.icc'
  // Without its color profile a photo is read as sRGB, so convert it first to keep the colors true.
  execFileSync('sips', ['-s', 'format', 'png', '--matchTo', sRGB, '-r', turn, original, '--out', upright].map(String), {
    stdio: 'ignore',
  })
  const info = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', upright]).toString()
  const [fullWidth, fullHeight] = [...info.matchAll(/pixel\w+: (\d+)/g)].map((m) => Number(m[1]))

  const width = Math.round(crop.width * fullWidth)
  const height = Math.round((width * 5) / 4)
  const x = Math.round(crop.center * fullWidth - width / 2)
  const y = Math.round(crop.top * fullHeight)
  if (x < 0 || y < 0 || x + width > fullWidth || y + height > fullHeight) {
    throw new Error('The crop goes past the edge of the photo. Try a smaller width, or move center or top.')
  }

  for (const w of widths) {
    const out = `${folder}/portrait-${w}.webp`
    const size = ['-crop', x, y, width, height, '-resize', w, (w * 5) / 4]
    execFileSync('cwebp', ['-quiet', '-q', 80, '-m', 6, '-metadata', 'none', ...size, upright, '-o', out].map(String))
    console.log(`Made ${out}`)
  }
} catch (error) {
  console.error(error.code === 'ENOENT' ? `${error.path} is missing. For cwebp, run: brew install webp` : error.message)
  process.exitCode = 1
} finally {
  rmSync(work, { recursive: true, force: true })
}
