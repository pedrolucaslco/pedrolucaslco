import '@/app/globals.css'
import type { Metadata } from 'next'
import { Shell } from '@/components/shell'
import { SITE_NAME, SITE_URL } from '@/lib/site'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: SITE_NAME, template: `%s — ${SITE_NAME}` },
  authors: [{ name: SITE_NAME }],
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Shell lang="en">{children}</Shell>
}
