import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const designs = [
  { slug: 'pearl-reverie', names: ['Eve', 'Ray'], ink: '#68434c', gold: '#997047', date: 'September 18, 2027' },
  { slug: 'azure-heritage', names: ['Amara', 'Julian'], ink: '#29475e', gold: '#856437', date: 'October 16, 2027' },
]
for (const design of designs) {
  const dir = resolve('public/design-assets', design.slug)
  const art = readFileSync(resolve(dir, 'botanical.jpg')).toString('base64')
  for (const [index, title, lines] of [
    [1, 'Wedding invitation', [design.names[0], '&', design.names[1]]],
    [2, 'The wedding day', ['The wedding day', design.date, 'Manila, Philippines']],
    [3, 'Kindly RSVP', ['Kindly RSVP', 'Will you join us?', 'Respond to the invitation']],
  ]) {
    const rows = lines.map((line, i) => {
      const y = 585 + i * 112
      const size = index === 1 ? (line === '&' ? 64 : 104) : (i === 0 ? 64 : 40)
      return `<text x="512" y="${y}" text-anchor="middle" fill="${design.ink}" font-family="Georgia,serif" font-size="${size}" font-style="italic">${line}</text>`
    }).join('')
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1024" height="1536" viewBox="0 0 1024 1536"><title>${title}</title><image width="1024" height="1536" xlink:href="data:image/jpeg;base64,${art}"/><text x="512" y="445" text-anchor="middle" fill="${design.gold}" font-family="Georgia,serif" font-size="25" letter-spacing="7">TOGETHER WITH THEIR FAMILIES</text>${rows}<path d="M422 950 H602" stroke="${design.gold}" stroke-width="2"/><text x="512" y="1020" text-anchor="middle" fill="${design.gold}" font-family="Georgia,serif" font-size="30" letter-spacing="4">${index === 1 ? design.date.toUpperCase() : 'DREAMZ WEDDING INVITATIONS'}</text></svg>`
    writeFileSync(resolve(dir, `preview-${index}.svg`), svg)
  }
}
