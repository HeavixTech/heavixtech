// Only these published projects use a company-owned case study instead of a stored external URL.
export const portfolioCaseStudies = [
  {
    slug: 'leadfront',
    title: 'LeadFront: AI Voice & Omnichannel Contact Center',
    problem: 'When voice calls, digital messages and scheduling run through separate tools, service teams can lose the context they need to follow up.',
    delivery: 'HeavixTech contributed as a delivery partner to a front-office platform that handles inbound and outbound calls, draws answers from a shared knowledge base, and connects conversations with scheduling and CRM workflows.',
    highlight: 'Teams can manage voice and digital channels together rather than treating each conversation as a separate task.',
    officialUrl: 'https://leadfront.net/',
  },
  {
    slug: 'edi-clearinghouse',
    title: 'EDI Clearinghouse: Medical Claims Processing',
    problem: 'Claims operations teams need to work with standard EDI files while keeping eligibility checks, submissions and acknowledgements easy to track.',
    delivery: 'HeavixTech contributed as a delivery partner to a medical claims clearinghouse and operations portal that reads and generates standard EDI claim transactions, supports eligibility checks, and tracks submissions and responses.',
    highlight: 'The operations portal helps teams follow the status of a submission from the transaction through its acknowledgement.',
  },
  {
    slug: 'regnxt',
    title: 'RegNxt: Regulatory Reporting Automation',
    problem: 'Financial institutions need a clear review trail when preparing regulatory submissions and checking them against reporting rules.',
    delivery: 'HeavixTech contributed as a delivery partner to RegNxt’s regulatory reporting platform, which organizes submissions, applies validation rules and supports review and audit tracking.',
    highlight: 'Reporting teams can follow a submission from preparation to review and see how it was checked along the way.',
    officialUrl: 'https://www.regnxt.eu/',
  },
  {
    slug: 'loadsync',
    title: 'LoadSync: Freight Booking & Tracking',
    problem: 'Freight handoffs get harder to track when shippers, brokers and carriers work from different shipment records.',
    delivery: 'HeavixTech contributed as a delivery partner to LoadSync, a platform for creating and pricing loads, booking carriers, and tracking shipments through delivery.',
    highlight: 'The platform gives shippers, brokers and carriers a shared view of shipment handoffs.',
  },
];

export function findCaseStudyBySlug(slug) {
  return portfolioCaseStudies.find(project => project.slug === slug);
}

export function findCaseStudyByTitle(title) {
  return portfolioCaseStudies.find(project => project.title === title);
}

export const caseStudyPath = (project) => `/portfolio/${project.slug}`;
