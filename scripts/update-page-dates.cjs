#!/usr/bin/env node
// Writes lib/pageDates.json: the date each static page's content last changed,
// read from git history. The sitemap uses these as <lastmod>.
//
// Run `node scripts/update-page-dates.cjs` before committing a content change.
// Vercel builds from a shallow clone, so the dates are committed, not computed at build.
const { execFileSync } = require('child_process')
const fs = require('fs')
const path = require('path')

const root = path.join(__dirname, '..')
const SERVICE_FILES = ['app/services/[slug]/page.tsx', 'app/services/serviceData.ts', 'components/BentoGrid/bentoItems.ts', 'lib/servicePatientInfo.ts', 'lib/serviceSeo.ts', 'lib/serviceGuides.ts', 'lib/claimAndRehabGuides.ts', 'lib/painGuides.ts']
const ROUTES = {
  '/': ['app/page.tsx', 'components/Hero', 'components/Highlights', 'components/FAQ', 'components/Motto', 'components/BentoGrid', 'components/Testimonials', 'lib/faqs.ts'],
  '/about': ['app/about'],
  '/how-we-treat': ['app/how-we-treat', 'app/services/treatments.ts'],
  '/what-we-treat': ['app/what-we-treat/page.tsx', 'app/what-we-treat/layout.tsx', 'components/BentoGrid'],
  '/what-we-treat/all': ['app/what-we-treat/all', 'components/BentoGrid'],
  '/first-visit': ['app/first-visit'],
  '/physiotherapy-st-vital-winnipeg': ['app/physiotherapy-st-vital-winnipeg', 'lib/painGuides.ts'],
  '/request-appointment': ['app/request-appointment', 'components/AppointmentRequestForm.tsx'],
  '/insurance': ['app/insurance', 'components/Insurance'],
  '/privacy': ['app/privacy'],
  '/team': ['app/team'],
  '/team/*': ['app/team/[slug]/page.tsx', 'app/team/teamData.ts'],
  '/services/*': SERVICE_FILES,
  '/blogs': ['app/blogs/page.tsx', 'app/blogs/layout.tsx'],
}

const today = new Date().toISOString().slice(0, 10)
function lastChanged(files) {
  const existing = files.filter((file) => fs.existsSync(path.join(root, file)))
  if (!existing.length) return undefined
  const args = ['--', ...existing]
  // Uncommitted edits or new files mean the content is changing now.
  const dirty = execFileSync('git', ['status', '--porcelain', ...args], { cwd: root, encoding: 'utf8' }).trim()
  if (dirty) return today
  return execFileSync('git', ['log', '-1', '--format=%cs', ...args], { cwd: root, encoding: 'utf8' }).trim() || undefined
}

const dates = {}
for (const [route, files] of Object.entries(ROUTES)) {
  const date = lastChanged(files)
  if (date) dates[route] = date
}
fs.writeFileSync(path.join(root, 'lib/pageDates.json'), `${JSON.stringify(dates, null, 2)}\n`)
console.log(dates)
