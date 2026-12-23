import type { Config } from '@react-router/dev/config'

export default {
  appDirectory: 'src',
  ssr: false,

  prerender: [
    '/',
    '/designs',
    '/designs/burgundy-romance',
    '/designs/timeless-ivory',
    '/designs/sage-garden',
    '/designs/midnight-elegance',
    '/designs/pearl-reverie',
    '/designs/azure-heritage',
    '/digital-wedding-invitations',
    '/wedding-rsvp',
    '/guides',
    '/guides/online-wedding-invitation-checklist',
    '/guides/filipino-wedding-invitation-wording',
    '/pricing',
    '/faq',
    '/contact',
    '/terms',
    '/refund-policy',
    '/privacy',
  ],
} satisfies Config

