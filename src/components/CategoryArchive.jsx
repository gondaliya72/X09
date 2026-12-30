import { archiveCases } from '../data/stories'
import K72ArchiveGridPage from './K72ArchiveGridPage'

export default function CategoryArchive({ slug, onNavigate, onOpenMenu }) {
  const normalizedSlug = (slug || 'horror').toLowerCase()

  const filteredCases =
    normalizedSlug === 'operations' || normalizedSlug === 'nations'
      ? archiveCases.filter((item) => item.category === normalizedSlug)
      : archiveCases.filter((item) => item.categories?.includes(normalizedSlug))

  const operationsCount = archiveCases.filter(
    (item) => item.category === 'operations'
  ).length
  const nationsCount = archiveCases.filter(
    (item) => item.category === 'nations'
  ).length

  return (
    <K72ArchiveGridPage
      slug={normalizedSlug}
      cases={filteredCases}
      operationsCount={operationsCount}
      nationsCount={nationsCount}
      onNavigate={onNavigate}
      onOpenMenu={onOpenMenu}
    />
  )
}
