// Central SkillKoder configuration — update batch dates, fees, or webhook URL here.
export const siteConfig = {
  brandName: 'SkillKoder Academy',
  shortName: 'SkillKoder',
  tagline: 'Live Instructor-Led Generative AI & Data Science Training from Hyderabad',
  domain: 'https://skillkoder.com',
  phoneDisplay: '+91 99515 99922',
  phoneHref: '+919951599922',
  whatsappNumber: '919951599922',
  email: 'support@skillkoder.in',
  address: {
    line1: '2-3-720/2/31/C, New Maruti Nagar',
    area: 'Amberpet',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500013',
    landmark: 'Registered Office · Live Online Cohorts (Classroom Expansion Planned)',
    mapUrl: 'https://maps.google.com/?q=2-3-720%2F2%2F31%2FC+New+Maruti+Nagar+Amberpet+Hyderabad+500013',
  },
  hours: 'Mon – Sun: 9:00 AM – 8:30 PM IST',
  languages: ['English', 'Telugu', 'Hindi'],
  stats: [
    { value: '100%', label: 'Live Instructor-Led' },
    { value: 'Real-World', label: 'Project Portfolio' },
    { value: '1-on-1', label: 'Mock Interviews & Reviews' },
    { value: 'Honest', label: 'No Fake Guarantees' },
  ],
  nextBatch: {
    date: 'Saturday, 2 Jan 2027',
    timings: 'Timings shared on call / WhatsApp (+91 99515 99922)',
    seatsLeft: 8,
  },
  additionalPrograms: [
    'Data Analytics (Excel, SQL, Python, Power BI, Tableau)',
    'Power BI & Business Intelligence',
    'Prompt Engineering for Professionals',
  ],
  socials: {
    website: 'https://skillkoder.com',
    linkedin: 'https://linkedin.com',
    youtube: 'https://youtube.com',
    instagram: 'https://instagram.com',
  },
  // Connected Google Apps Script Web App for Contact Form sheet + email notifications.
  leadWebhookUrl:
    'https://script.google.com/macros/s/AKfycbwWw5V-G4asjNXQoP33hVYbNUtGvx0f6Mo0MYE5ue30cai2kNbxQ5KMkGi_IbX5eDvI/exec',
};

export function buildWhatsAppLink(
  message = 'Hi SkillKoder! I would like details about your Generative AI & Data Science courses and the free live demo class.'
) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
