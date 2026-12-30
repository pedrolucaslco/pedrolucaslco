import { enter } from '@/lib/enter'
import { getProjects } from '@/lib/content/load'
import { dict, type Lang } from '@/lib/i18n'
import { pageMeta } from '@/lib/meta'
import { toWorkItem } from '@/lib/work'
import { WorkList } from '../work-list'

export const workMetadata = (lang: Lang) =>
  pageMeta({ lang, path: '/work/', title: dict[lang].work.title, description: dict[lang].work.description })

export function WorkPage({ lang }: { lang: Lang }) {
  const d = dict[lang]
  const items = getProjects().map((p) => toWorkItem(p, lang))
  return (
    <>
      <h1 className="mb-8 text-[17px]" {...enter(2)}>
        {d.work.title}
      </h1>
      <div {...enter(3)}>
        <WorkList
          items={items}
          empty={d.work.empty}
          filters={[
            { value: 'all', label: d.work.all },
            { value: 'dev', label: d.types.dev },
            { value: 'game', label: d.types.game },
            { value: 'design', label: d.types.design },
            { value: 'tool', label: d.types.tool },
          ]}
        />
      </div>
    </>
  )
}
