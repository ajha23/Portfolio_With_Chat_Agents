export const personSchema = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Akhilesh Jha',
  jobTitle: 'Senior Software Engineer',
  url: 'https://akhileshjha.com',
  sameAs: [
    'https://github.com/akhileshjha',
    'https://linkedin.com/in/akhileshjha',
    'https://twitter.com/akhileshjha',
  ],
  knowsAbout: [
    'Software Engineering',
    'Artificial Intelligence',
    'Fintech',
    'Full Stack Development',
    'JavaScript',
    'React',
    'Node.js',
  ],
  alumniOf: {
    '@type': 'Organization',
    name: 'Your University',
  },
}

export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Akhilesh Jha Portfolio',
  url: 'https://akhileshjha.com',
  description: 'Senior Software Engineer portfolio showcasing AI and fintech projects',
  author: {
    '@type': 'Person',
    name: 'Akhilesh Jha',
  },
}

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'Akhilesh Jha Consulting',
  description: 'Software engineering and AI consulting services',
  url: 'https://akhileshjha.com/services',
  priceRange: '$$',
  areaServed: 'Worldwide',
  serviceType: [
    'Software Development',
    'AI Development',
    'Technical Consulting',
  ],
}

