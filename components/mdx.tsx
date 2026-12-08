import Link from 'next/link'
import { MDXRemote } from 'next-mdx-remote/rsc'
import { assetUrl } from '@/lib/site'

/** Renders a project's MDX body. Relative images (assets/x.png) resolve to the synced public folder. */
export function Mdx({ source, slug }: { source: string; slug: string }) {
  return (
    <div className="prose-lite">
      <MDXRemote
        source={source}
        components={{
          a: ({ href = '', children }) =>
            href.startsWith('/') ? (
              <Link href={href}>{children}</Link>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
          img: ({ src = '', alt = '' }) => {
            const file = src.replace(/^\.?\/?assets\//, '')
            const url = src.startsWith('http') ? src : assetUrl(`/_content/${slug}/${file}`)
            // eslint-disable-next-line @next/next/no-img-element
            return <img src={url} alt={alt} loading="lazy" className="w-full rounded-md border border-line" />
          },
        }}
      />
    </div>
  )
}
