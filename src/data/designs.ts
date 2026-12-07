import type { InvitationDesign } from '../types/design'

export const invitationDesigns: InvitationDesign[] = [
  {
    id: 'burgundy-romance',
    name: 'Burgundy Romance',
    slug: 'burgundy-romance',
    shortDescription: 'Romantic, floral, and richly elegant.',
    description:
      'A warm burgundy wedding experience with soft florals, refined typography, and a romantic luxury feel.',
    theme: 'Romantic Luxury',
    previewImage: '/designs/burgundy-romance.png',
    galleryImages: [
      {
        src: '/designs/burgundy-romance.png',
        alt: 'Burgundy Romance opening invitation with a floral monogram',
        label: 'Opening',
        width: 423,
        height: 854,
      },
      {
        src: '/designs/burgundy-romance.jpg',
        alt: 'Burgundy Romance invitation cover with the couple’s names',
        label: 'Invitation cover',
        width: 405,
        height: 822,
      },
    ],
    palette: [
      { name: 'Muted burgundy', value: '#7C4D57' },
      { name: 'Warm ivory', value: '#F5E8DF' },
      { name: 'Garden sage', value: '#A8A68D' },
      { name: 'Deep plum', value: '#36121A' },
    ],
    liveDemoUrl: 'https://b-and-g-rosy.vercel.app/',
    seoTitle: 'Burgundy Wedding Invitation Design | DreamZ',
    seoDescription:
      'Explore the Burgundy Romance digital wedding invitation by DreamZ, designed for romantic and elegant weddings.',
  },
  {
    id: 'timeless-ivory',
    name: 'Timeless Ivory',
    slug: 'timeless-ivory',
    shortDescription: 'Minimal, classic, and refined.',
    description:
      'A clean ivory wedding experience focused on elegant typography, generous spacing, and timeless simplicity.',
    theme: 'Classic Minimal',
    previewImage: '/designs/timeless-ivory-1.webp',
    galleryImages: [
      {
        src: '/designs/timeless-ivory-1.webp',
        alt: 'Timeless Ivory wedding invitation cover with gold botanical details',
        label: 'Invitation cover',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/timeless-ivory-2.webp',
        alt: 'Timeless Ivory wedding date and invitation details',
        label: 'Wedding details',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/timeless-ivory-3.webp',
        alt: 'Timeless Ivory couple invitation section with a wedding portrait',
        label: 'The invitation',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/timeless-ivory-4.webp',
        alt: 'Timeless Ivory chapel venue and ceremony time',
        label: 'Venue',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/timeless-ivory-5.webp',
        alt: 'Timeless Ivory wedding countdown screen',
        label: 'Countdown',
        width: 454,
        height: 855,
      },
    ],
    palette: [
      { name: 'Ivory', value: '#DDD2BC' },
      { name: 'Antique gold', value: '#B69A68' },
      { name: 'Burgundy', value: '#471721' },
    ],
    liveDemoUrl: 'https://timeless-ivory.vercel.app/',
    seoTitle: 'Ivory Wedding Invitation Design | DreamZ',
    seoDescription:
      'Explore the Timeless Ivory digital wedding invitation by DreamZ, designed for classic and elegant weddings.',
  },
  {
    id: 'sage-garden',
    name: 'Sage Green & Gold',
    slug: 'sage-garden',
    shortDescription: 'Botanical romance in rich emerald, soft sage, and warm gold.',
    description:
      'A romantic wedding experience pairing deep emerald, gentle sage, ivory, and warm gold with refined botanical details.',
    theme: 'Botanical Luxe',
    previewImage: '/designs/sage-green-gold-2.webp',
    galleryImages: [
      {
        src: '/designs/sage-green-gold-1.webp',
        alt: 'Sage and gold wedding invitation opening with a botanical wreath and a love quote',
        label: 'Opening',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/sage-green-gold-2.webp',
        alt: 'Emerald and gold wedding invitation cover for Eve and Ray',
        label: 'Invitation cover',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/sage-green-gold-3.webp',
        alt: 'Eve and Ray wedding announcement with a couple portrait',
        label: 'Announcement',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/sage-green-gold-4.webp',
        alt: 'Sage green and gold wedding countdown screen',
        label: 'Countdown',
        width: 454,
        height: 855,
      },
      {
        src: '/designs/sage-green-gold-5.webp',
        alt: 'Eve and Ray wedding ceremony and reception details',
        label: 'Wedding details',
        width: 454,
        height: 855,
      },
    ],
    palette: [
      { name: 'Deep emerald', value: '#183B32' },
      { name: 'Soft sage', value: '#A8B49B' },
      { name: 'Antique gold', value: '#C5A35C' },
      { name: 'Warm ivory', value: '#F3EFE4' },
    ],
    liveDemoUrl: 'https://sage-green-gold.vercel.app/',
    seoTitle: 'Sage Green & Gold Wedding Invitation | DreamZ',
    seoDescription:
      'Explore the Sage Green & Gold digital wedding invitation by DreamZ, featuring rich emerald, soft sage, and elegant botanical details.',
  },
]
