import { ProjectPage, projectMetadata, projectParams } from '@/components/pages/project'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = projectParams
export const generateMetadata = ({ params }: Props) => projectMetadata('pt', params)
export default function Page({ params }: Props) {
  return <ProjectPage lang="pt" params={params} />
}
