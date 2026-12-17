/** Expected static copy on the public home page ("/"). */
export const HOME_CONTENT = {
  heading: 'Meet Your AI Dream Team — Try The Agents Now!',
  subtitleLead: 'AI Agents are your virtual allies,',
  subtitleBody: 'allowing providers to focus on what matters most - patient care.',
  description: 'Choose an AI Agent below and see the magic in action!',
  brandName: 'PhysiciansTrust.AI',
  nav: {
    loginPath: '/login',
    /** /login → auth.physicianstrust.ai/authorize → final hosted login page */
    authLoginPath: '/u/login',
    skipLinkTarget: '#main-content',
  },
  widget: { namePlaceholder: 'Name', phonePlaceholder: 'Phone Number', submitText: 'Try Now' },
  footer: {
    madeWith: 'Made with Love in the USA',
    copyright: /Copyright © \d{4} PhysiciansTrust\.AI/,
    build: /Build: v\d+\.\d+\.\d+(-\w+)?/,
  },
} as const;
