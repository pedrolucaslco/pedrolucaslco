/** Canonical origin (Vercel). The GitHub Pages copy points its canonical links here too. */
export const SITE_URL = 'https://pedrolucaslco.vercel.app'
export const SITE_NAME = 'Pedro Lucas'

/** Set only for the GitHub Pages build (subpath). Empty on Vercel and in dev. */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? ''

/** Prefixes public-folder URLs with the base path (plain <img>/<a> don't get it automatically). */
export const assetUrl = (path: string) => `${BASE_PATH}${path}`

/** The resume is a local tool: linked and built only under `next dev` (see next.config.mjs). */
export const SHOW_CV = process.env.NODE_ENV === 'development'
