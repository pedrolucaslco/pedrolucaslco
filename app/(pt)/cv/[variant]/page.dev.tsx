import { CvPage, cvMetadata, cvParams } from '@/components/pages/cv'

type Props = { params: Promise<{ variant: string }> }

export const dynamicParams = false
export const generateStaticParams = cvParams
export const generateMetadata = ({ params }: Props) => cvMetadata('pt', params)
export default function Page({ params }: Props) {
  return <CvPage lang="pt" params={params} />
}
