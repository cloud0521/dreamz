import { lazy, Suspense } from 'react'
import { useParams } from 'react-router'
import { invitationDesigns } from '../data/designs'

const modules = {
  'pearl-reverie': lazy(() => import('../designs/pearl-reverie/DesignModule')),
  'azure-heritage': lazy(() => import('../designs/azure-heritage/DesignModule')),
  'burgundy-romance': lazy(() => import('../designs/burgundy-romance/DesignModule')),
  'timeless-ivory': lazy(() => import('../designs/timeless-ivory/DesignModule')),
  'sage-garden': lazy(() => import('../designs/sage-garden/DesignModule')),
  'midnight-elegance': lazy(() => import('../designs/midnight-elegance/DesignModule')),
}

export function meta({ params }: { params: Record<string, string | undefined> }) {
  const design = invitationDesigns.find((item) => item.slug === params.slug)
  return [
    { title: design ? `${design.name} | DreamZ Invites` : 'Wedding Invitation | DreamZ Invites' },
    { name: 'description', content: design?.description ?? 'A digital wedding invitation by DreamZ.' },
    { name: 'robots', content: 'noindex, follow' },
  ]
}

export default function InvitationPage() {
  const { slug, app } = useParams()
  const design = invitationDesigns.find((item) => item.slug === slug)
  if (!design || app !== `${design.slug}-app`) {
    return <main className="invitation-route-error">Invitation not found.</main>
  }
  const Module = modules[design.slug as keyof typeof modules]

  return (
    <div className={`dreamz-design dreamz-design--${design.slug}`}>
      {design.slug === 'sage-garden' && <div id="dreamz-design-portal-sage-garden" />}
      <Suspense fallback={<main className="invitation-route-loading" aria-busy="true">Loading invitation…</main>}>
        <Module />
      </Suspense>
    </div>
  )
}

