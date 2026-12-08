import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js'

// Static export: the same build is served by Vercel (root) and GitHub Pages (subpath).
// GitHub Pages sets NEXT_PUBLIC_BASE_PATH (see .github/workflows/pages.yml).
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || ''

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
  // Dev only: lets a phone on the local network load /_next assets and HMR.
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*', '172.*.*.*', '*.local'],
}

export default function config(phase) {
  // Routes named `page.dev.tsx` (the resume) exist only under `next dev`: the build never emits them.
  const dev = phase === PHASE_DEVELOPMENT_SERVER
  return { ...nextConfig, pageExtensions: [...(dev ? ['dev.tsx'] : []), 'tsx', 'ts'] }
}
