// Competitor landscape data mapped by course focus for fair, factual SEO comparisons.
// Note: Focuses on public positioning & verified format differences—no unverified claims or defamatory language.

export const competitorGroups = {
  genaiHyderabad: {
    heading: 'How SkillKoder Compares to Other GenAI Institutes in Hyderabad',
    subheading:
      'Comparing SkillKoder Academy against local classroom hubs, specialized GenAI institutes, and executive programs commonly shortlisted in Hyderabad.',
    rows: [
      {
        name: 'SkillKoder Academy (You Are Here)',
        highlight: true,
        format: '100% Live Online (Hyderabad-based)',
        focus: 'LLMs, RAG, LangGraph, Agentic AI & LLMOps',
        feeRange: '₹20,000 flat',
        languageSupport: 'English · Telugu · Hindi',
        careerClaims: 'Honest prep & mock interviews (no fake guarantees)',
      },
      {
        name: 'Generative AI Masters (Kukatpally)',
        format: 'Online / Offline / Hybrid',
        focus: 'LLMs, RAG, LangChain & Agentic AI',
        feeRange: 'Request quote',
        languageSupport: 'English · Telugu · Hindi',
        careerClaims: 'Portfolio projects & placement assistance',
      },
      {
        name: 'Learnbay / Innomatics / Brolly Academy',
        format: 'Classroom / Hybrid / Live Online',
        focus: 'GenAI, ML & Multi-module Upskilling',
        feeRange: 'Varies by track',
        languageSupport: 'Primarily English',
        careerClaims: 'Mentor support & capstone projects',
      },
      {
        name: 'Quality Thought / Naresh i Technologies',
        format: 'Large Classroom & Online Hubs',
        focus: 'Broad IT + AI / Data add-on tracks',
        feeRange: 'Varies by batch',
        languageSupport: 'English (regional batch varies)',
        careerClaims: 'Placement drives & training support',
      },
      {
        name: 'IIIT Hyderabad / IIT / ISB Executive Programs',
        format: 'Cohort / Executive Education',
        focus: 'Academic credentials & leadership strategy',
        feeRange: 'Premium executive tier',
        languageSupport: 'English only',
        careerClaims: 'Institute certificate & alumni network',
      },
    ],
  },
  dataScienceHyderabad: {
    heading: 'How SkillKoder Compares to Other Data Science Institutes in Hyderabad',
    subheading:
      'A transparent look at popular Data Science options in Hyderabad—Innomatics, ExcelR, DataMites, 360DigiTMG, Learnbay, and AI Campus.',
    rows: [
      {
        name: 'SkillKoder Academy (You Are Here)',
        highlight: true,
        format: '100% Live Online (16 Weeks)',
        focus: 'Python, SQL, Power BI, ML, DL & GenAI',
        feeRange: '₹20,000 flat',
        languageSupport: 'English · Telugu · Hindi',
        careerClaims: 'Honest prep, mock interviews & portfolio review',
      },
      {
        name: 'Innomatics Research Labs',
        format: 'Classroom / Hybrid (JNTU & Dilsukhnagar)',
        focus: 'Data Analytics, ML, DL & GenAI',
        feeRange: 'Varies by track',
        languageSupport: 'English',
        careerClaims: 'Partner certifications & placement cell',
      },
      {
        name: 'ExcelR / DataMites / 360DigiTMG',
        format: 'Classroom & Live Online',
        focus: 'Standard Data Science, Python, R & Tableau',
        feeRange: 'Typically ₹35,000–₹1,00,000+',
        languageSupport: 'English',
        careerClaims: 'Certifications & placement assistance',
      },
      {
        name: 'Learnbay / AI Campus / Online IT Guru',
        format: 'Hybrid / Live Online',
        focus: 'Career-switcher & professional tracks',
        feeRange: 'Varies by program',
        languageSupport: 'English',
        careerClaims: 'Capstones & mentor guidance',
      },
    ],
  },
  onlineGenai: {
    heading: 'How SkillKoder Compares to Online GenAI Platforms',
    subheading:
      'See how a live ₹20,000 instructor-led cohort compares with self-paced MOOCs, short workshops, and university-partnered online programs.',
    rows: [
      {
        name: 'SkillKoder Academy (You Are Here)',
        highlight: true,
        format: '100% Live Cohort (Evening / Weekend)',
        focus: 'Production LLMs, RAG, Agentic AI & Projects',
        feeRange: '₹20,000 flat',
        languageSupport: 'English · Telugu · Hindi',
        careerClaims: 'Direct Q&A, code reviews & mock interviews',
      },
      {
        name: 'GrowthSchool / Outskill / Be10x / Skill Nation',
        format: 'Short Live Workshops & Productivity Cohorts',
        focus: 'Non-coding AI tools & workplace productivity',
        feeRange: 'Low-ticket workshop + cohort upsell',
        languageSupport: 'English',
        careerClaims: 'Tool mastery & workflow enablement',
      },
      {
        name: 'upGrad / Great Learning / Simplilearn / Coding Ninjas',
        format: 'Structured Bootcamps & Univ. Programs',
        focus: 'Broad AI/GenAI certs & multi-month tracks',
        feeRange: 'Mid to high-ticket (₹60k–₹3L)',
        languageSupport: 'English',
        careerClaims: 'University badges & career services',
      },
      {
        name: 'DeepLearning.AI / Coursera / DataCamp / Udemy',
        format: 'Self-Paced Pre-Recorded Courses',
        focus: 'Concept videos, certificates & quick tutorials',
        feeRange: 'Free to monthly subscription',
        languageSupport: 'English (subtitles vary)',
        careerClaims: 'Self-directed learning, no live mentor debugging',
      },
    ],
  },
};

export function getCompetitorGroup(courseKey = '') {
  if (courseKey.includes('data-science') || courseKey.includes('data-analytics') || courseKey.includes('power-bi')) {
    return competitorGroups.dataScienceHyderabad;
  }
  if (courseKey.includes('online') || courseKey.includes('prompt')) {
    return competitorGroups.onlineGenai;
  }
  return competitorGroups.genaiHyderabad;
}
