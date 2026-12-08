import { CvIndexPage, cvIndexMetadata } from '@/components/pages/cv'

export const metadata = cvIndexMetadata('en')
export default function Page() {
  return <CvIndexPage lang="en" />
}
