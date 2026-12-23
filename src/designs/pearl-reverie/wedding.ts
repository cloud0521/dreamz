import type { WeddingExperience, GalleryItem } from '../timeless-ivory/src/types/wedding'

const photoUrls = Object.entries(import.meta.glob('./assets/photos/*.webp', { eager: true, query: '?url', import: 'default' }) as Record<string, string>)
const photo = (name: string) => photoUrls.find(([path]) => path.endsWith('/' + name + '.webp'))?.[1] || ''
const photos: GalleryItem[] = Array.from({ length: 11 }, (_, i) => ({
  id: 'photo-' + (i + 1), src: photo('a' + (i + 1)),
  srcSet: photo('a' + (i + 1) + '-704') + ' 704w, ' + photo('a' + (i + 1)) + ' 1400w',
  alt: 'Eve and Ray, wedding portrait ' + (i + 1), caption: ['Where we began', 'Together', 'A favorite moment', 'Side by side', 'Every season', 'Home is you', 'The easiest yes', 'Looking ahead', 'More laughter', 'Golden days', 'Almost forever'][i],
  aspectMode: 'landscape',
}))

export const pearlWedding: WeddingExperience = {
  identity: { slug: 'pearl-reverie', coupleNames: 'Eve & Ray', shortNames: 'E & R', weddingDate: '2027-09-18T15:00:00+08:00' },
  branding: { signature: 'Crafted with love by DreamZ' },
  opening: { verse: 'I have found the one whom my soul loves.', citation: 'Song of Solomon 3:4', familyLine: 'Together with their families', revealLine: 'September 18, 2027', musicSrc: '/shared/invitations/music-6050121ce9df9e7d0b182cb2.mp3' },
  assets: { heroNoBorder: photo('a1'), leaves: { leaves1: '' }, underline: { underline1: '' }, page1and: '' },
  copy: {
    coverKicker: 'Together with their families',
    story: { kicker: 'One rainy afternoon, one shared umbrella.', heading: 'A quiet hello became a lifetime of choosing each other.', text: 'Eve and Ray first met over coffee in Makati, where a quick introduction stretched into hours of conversation. Through Sunday drives, family dinners, and every ordinary day in between, they found a love that felt steady, joyful, and unmistakably like home.', photoAlt: 'Eve and Ray together', quote: 'In you, I found both my greatest adventure and my safest place.' },
    promise: { text: 'With grateful hearts, we invite you to witness the day we begin our forever.' },
    attireNote: 'Please avoid wearing white',
    guestGuide: { eyebrow: 'Guest guide', title: 'A few thoughtful notes', intro: 'Helpful information for the wedding day.' },
    closingLine: 'And so our forever begins.',
  },
  schedule: {
    ceremony: { dateTime: '2027-09-18T15:00:00+08:00', timeLabel: '3:00 PM', venue: 'San Agustin Church', address: 'Intramuros, Manila, Philippines', mapUrl: 'https://www.google.com/maps/search/?api=1&query=San+Agustin+Church+Intramuros' },
    reception: { dateTime: '2027-09-18T17:30:00+08:00', timeLabel: '5:30 PM', venue: 'Splendido Taal Country Club', address: 'Tagaytay–Nasugbu Highway, Laurel, Batangas', mapUrl: 'https://www.google.com/maps/search/?api=1&query=Splendido+Taal+Country+Club' },
    dressCode: { name: 'Black Tie Optional', description: 'We invite you to dress in timeless evening elegance.' },
  },
  gallery: photos,
  entourage: [
    { id: 'bride-father', name: 'Eduardo M. Santos', role: 'Parents of the Bride' }, { id: 'bride-mother', name: 'Lorna P. Santos', role: 'Parents of the Bride' },
    { id: 'groom-father', name: 'Ricardo D. Reyes', role: 'Parents of the Groom' }, { id: 'groom-mother', name: 'Marianne S. Reyes', role: 'Parents of the Groom' },
    { id: 'principal-01a', name: 'Antonio B. Dela Cruz', role: 'Principal Sponsors' }, { id: 'principal-01b', name: 'Victoria B. Dela Cruz', role: 'Principal Sponsors' },
    { id: 'principal-02a', name: 'Benjamin C. Valdez', role: 'Principal Sponsors' }, { id: 'principal-02b', name: 'Catherine C. Valdez', role: 'Principal Sponsors' },
    { id: 'maid-of-honor', name: 'Sofia Reyes', role: 'Maid of Honor' }, { id: 'best-man', name: 'Miguel Santos', role: 'Best Man' },
    { id: 'bridesmaid-01', name: 'Sophia Anne Dela Cruz', role: 'Bridesmaids' }, { id: 'bridesmaid-02', name: 'Nicole Frances Valdez', role: 'Bridesmaids' },
    { id: 'groomsman-01', name: 'Miguel Antonio Bautista', role: 'Groomsmen' }, { id: 'groomsman-02', name: 'Justin Patrick Herrera', role: 'Groomsmen' },
    { id: 'flower-girl', name: 'Amelia Rose Santos', role: 'Flower Girl' }, { id: 'ring-bearer', name: 'Lucas Miguel Reyes', role: 'Ring Bearer' },
  ],
  gifts: [{ id: 'gift-note', title: 'With Love and Gratitude', description: 'Your presence and prayers are the greatest gifts we could receive.' }],
  rsvp: {
    deadline: '', allowPlusOne: false, allowChildren: false, defaultReservedSeats: 1, allowGuestMessage: true,
    intro: 'We would be honored to celebrate with you.', policyTitle: 'A note about your invitation',
    policyText: 'We have lovingly reserved one seat in your name. Our celebration will be an adults-only occasion.',
    nameLabel: 'Your full name', namePlaceholder: 'How should we welcome you?', attendanceLabel: 'Will you join us?', seatsLabel: 'Reserved seats',
    messageLabel: 'A message for Eve & Ray', messagePlaceholder: 'Leave a note for the happy couple.', submitLabel: 'Send my response',
    questions: [{ id: 'attendance', label: 'Attendance', type: 'select', required: true, options: [{ label: 'Joyfully accept', value: 'yes' }, { label: 'Regretfully decline', value: 'no' }] }, { id: 'guest-count', label: 'Reserved seats', type: 'select', options: [{ label: 'One reserved seat', value: '1' }] }],
    confirmation: { accepted: 'Your response has been received. We cannot wait to celebrate with you.', declined: 'Thank you for letting us know. We will hold you close in our hearts on the wedding day.' },
  },
  faqs: [
    { id: 'arrival', question: 'When should I arrive?', answer: 'Please arrive ahead of the ceremony so everyone is comfortably seated.' },
    { id: 'plus-one', question: 'May I bring a plus-one?', answer: 'We can only accommodate the guest named on this invitation.' },
    { id: 'children', question: 'May we bring children?', answer: 'We love your little ones, but our celebration will be adults-only.' },
    { id: 'photos', question: 'May we take photos?', answer: 'We invite you to be fully present during our unplugged ceremony.' },
  ],
}


export const pearlPalette = [
  { name: 'Ivory silk', color: '#F4EEE4' },
  { name: 'Champagne', color: '#C6AB84' },
  { name: 'Pearlescent grey', color: '#D9D6DD' },
  { name: 'Warm taupe', color: '#6A5B50' },
]

// Explicit pair membership for this sample. Other sponsors remain individual.
export const principalSponsorPairs: [string, string][] = [
  ['principal-01a', 'principal-01b'],
  ['principal-02a', 'principal-02b'],
]
