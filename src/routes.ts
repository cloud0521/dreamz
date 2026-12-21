import {
  index,
  layout,
  route,
  type RouteConfig,
} from '@react-router/dev/routes'

export default [
  route('designs/:slug/:app', 'pages/InvitationPage.tsx'),
  layout('layouts/RootLayout.tsx', [
    index('pages/HomePage.tsx'),

    route('designs', 'pages/DesignsPage.tsx'),
    route('designs/:slug', 'pages/DesignDetailPage.tsx'),

    route(
      'digital-wedding-invitations',
      'pages/DigitalWeddingInvitationsPage.tsx',
    ),

    route(
      'wedding-rsvp',
      'pages/WeddingRSVPPage.tsx',
    ),

    route('guides', 'pages/WeddingGuidesPage.tsx'),
    route(
      'guides/online-wedding-invitation-checklist',
      'pages/OnlineWeddingInvitationChecklistPage.tsx',
    ),
    route(
      'guides/filipino-wedding-invitation-wording',
      'pages/FilipinoWeddingInvitationWordingPage.tsx',
    ),

    route('pricing', 'pages/PricingPage.tsx'),
    route('faq', 'pages/FAQPage.tsx'),
    route('contact', 'pages/ContactPage.tsx'),
    route('terms', 'pages/TermsPage.tsx'),
    route('refund-policy', 'pages/RefundPolicyPage.tsx'),
    route('privacy', 'pages/PrivacyPage.tsx'),

    route('*', 'pages/NotFoundPage.tsx'),
  ]),
] satisfies RouteConfig
