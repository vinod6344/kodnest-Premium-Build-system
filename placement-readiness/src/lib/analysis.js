const STORAGE_KEY = 'placement-readiness-history-v1';

const SKILL_CATEGORIES = {
  coreCs: {
    label: 'Core CS',
    skills: ['DSA', 'OOP', 'DBMS', 'OS', 'Networks']
  },
  languages: {
    label: 'Languages',
    skills: [
      'Java',
      'Python',
      'JavaScript',
      'TypeScript',
      'C',
      'C++',
      'C#',
      'Go'
    ]
  },
  web: {
    label: 'Web',
    skills: ['React', 'Next.js', 'Node.js', 'Express', 'REST', 'GraphQL']
  },
  data: {
    label: 'Data',
    skills: ['SQL', 'MongoDB', 'PostgreSQL', 'MySQL', 'Redis']
  },
  cloud: {
    label: 'Cloud / DevOps',
    skills: ['AWS', 'Azure', 'GCP', 'Docker', 'Kubernetes', 'CI/CD', 'Linux']
  },
  testing: {
    label: 'Testing',
    skills: ['Selenium', 'Cypress', 'Playwright', 'JUnit', 'PyTest']
  }
};

// Helper to escape user-like strings for regex
function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function extractSkills(jdText) {
  const text = jdText || '';
  const result = {
    categories: {},
    generalFresherStack: false
  };

  const lower = text.toLowerCase();

  Object.entries(SKILL_CATEGORIES).forEach(([key, def]) => {
    const found = [];
    def.skills.forEach((skill) => {
      const pattern = new RegExp(`\\b${escapeRegex(skill)}\\b`, 'i');
      if (pattern.test(text)) {
        found.push(skill);
      }
    });
    if (found.length > 0) {
      result.categories[key] = found;
    }
  });

  const hasAny = Object.keys(result.categories).length > 0;
  if (!hasAny) {
    result.generalFresherStack = true;
  }

  // Extra soft skills for internal use (not grouped)
  const hasCommunication = lower.includes('communication');
  const hasResume = lower.includes('resume') || lower.includes('cv');
  const hasAptitude = lower.includes('aptitude');

  return {
    ...result,
    meta: {
      hasCommunication,
      hasResume,
      hasAptitude
    }
  };
}

export function computeReadinessScore({
  extractedSkills,
  company,
  role,
  jdText
}) {
  let score = 35;

  const categoryCount = Object.keys(extractedSkills.categories || {}).length;
  score += Math.min(6, categoryCount) * 5; // max +30

  if (company && company.trim().length > 0) score += 10;
  if (role && role.trim().length > 0) score += 10;
  if ((jdText || '').length > 800) score += 10;

  if (score > 100) score = 100;
  if (score < 0) score = 0;
  return score;
}

export function buildChecklist(extractedSkills) {
  const hasCore = !!extractedSkills.categories.coreCs;
  const hasDSA = extractedSkills.categories.coreCs?.includes('DSA');
  const hasWeb = !!extractedSkills.categories.web;
  const hasData = !!extractedSkills.categories.data;
  const hasCloud = !!extractedSkills.categories.cloud;
  const hasTesting = !!extractedSkills.categories.testing;

  const rounds = [];

  // Round 1
  rounds.push({
    title: 'Round 1: Aptitude / Basics',
    items: [
      'Revise quantitative aptitude (percentages, ratios, probability).',
      'Refresh basic programming constructs (loops, conditionals, functions).',
      'Review CS fundamentals at a high level (time complexity, data types).',
      'Practice 10–15 quick MCQs covering general technical awareness.',
      'Solve at least one timed aptitude set to simulate screening.'
    ]
  });

  // Round 2
  const round2 = {
    title: 'Round 2: DSA + Core CS',
    items: [
      'Revisit time and space complexity with Big-O examples.',
      'Prepare to explain trade-offs between common data structures.'
    ]
  };

  if (hasDSA) {
    round2.items.push(
      'Solve 5–8 DSA problems focusing on arrays, strings, and hash maps.',
      'Practice 3 problems each from trees and graphs at your comfort level.'
    );
  }
  if (hasCore) {
    round2.items.push(
      'Revise OS concepts: processes vs threads, scheduling, deadlocks.',
      'Review DBMS: normalization, transactions, indexing, ACID properties.',
      'Cover OOP principles with examples from your projects.'
    );
  }

  while (round2.items.length < 5) {
    round2.items.push(
      'Prepare concise explanations for at least three core CS topics.'
    );
  }
  rounds.push(round2);

  // Round 3
  const round3 = {
    title: 'Round 3: Tech interview (projects + stack)',
    items: [
      'Pick 2–3 main projects and prepare a 60-second summary for each.',
      'List clear responsibilities and impact for every project line on your resume.'
    ]
  };

  if (hasWeb) {
    round3.items.push(
      'Review how your frontend and backend communicate (REST/GraphQL, status codes).',
      'Be ready to draw a simple architecture diagram for a feature in your project.'
    );
  }

  if (hasData) {
    round3.items.push(
      'Prepare to explain key database choices (SQL vs NoSQL) in your projects.',
      'Review how you designed queries and indexing for performance.'
    );
  }

  if (hasCloud) {
    round3.items.push(
      'Review how deployments, CI/CD, or cloud services are wired in your projects.'
    );
  }

  while (round3.items.length < 5) {
    round3.items.push(
      'Prepare 2–3 stories that show ownership, debugging, and learning.'
    );
  }
  rounds.push(round3);

  // Round 4
  const round4 = {
    title: 'Round 4: Managerial / HR',
    items: [
      'Prepare crisp answers for “Tell me about yourself” and “Why this role?”.',
      'List 3 strengths and 2 improvement areas with concrete examples.',
      'Practice answering questions on failures, conflicts, and ambiguity.',
      'Prepare 3–4 thoughtful questions to ask the interviewer.'
    ]
  };

  if (extractedSkills.meta?.hasCommunication) {
    round4.items.push(
      'Record yourself explaining a project and refine clarity and pace.'
    );
  }

  while (round4.items.length < 5) {
    round4.items.push(
      'Do at least one mock HR round with a friend or mentor.'
    );
  }
  rounds.push(round4);

  return { rounds };
}

export function buildPlan(extractedSkills) {
  const hasWeb = !!extractedSkills.categories.web;
  const hasData = !!extractedSkills.categories.data;
  const hasCloud = !!extractedSkills.categories.cloud;
  const hasTesting = !!extractedSkills.categories.testing;

  const days = [
    {
      label: 'Day 1–2: Basics + Core CS',
      items: [
        'Refresh core CS topics: OS, DBMS, OOP, and networking basics aligned to the JD.',
        'Revisit time complexity and data structure trade-offs with 5–7 short problems.',
        'Summarize your top 2–3 projects in your own words without looking at the resume.'
      ]
    },
    {
      label: 'Day 3–4: DSA + Coding Practice',
      items: [
        'Solve 8–12 DSA problems spanning arrays, strings, and hash-based problems.',
        'Attempt at least one timed coding round per day under interview constraints.'
      ]
    },
    {
      label: 'Day 5: Project + Resume Alignment',
      items: [
        'Align your resume bullets with the tools and skills highlighted in the JD.',
        'Prepare architecture and design explanations for your main project.'
      ]
    },
    {
      label: 'Day 6: Mock Interview Questions',
      items: [
        'Run a mock technical round focusing on system understanding and debugging.',
        'Run a mock HR/managerial round focusing on communication and situational answers.'
      ]
    },
    {
      label: 'Day 7: Revision + Weak Areas',
      items: [
        'Identify 2–3 weak areas from the week and revise key concepts.',
        'Revisit common interview questions for your stack and practice concise answers.'
      ]
    }
  ];

  if (hasWeb) {
    days[1].items.push(
      'Implement or refactor one small feature in React/Next.js matching the JD stack.'
    );
    days[2].items.push(
      'Review component patterns, state management, and API integration in your frontend.'
    );
  }

  if (hasData) {
    days[1].items.push(
      'Write SQL queries for joins, aggregations, and indexing scenarios.'
    );
    days[4].items.push('Revise indexing, query plans, and transactions in your database.');
  }

  if (hasCloud) {
    days[2].items.push(
      'Walk through your deployment pipeline or cloud architecture for a project.'
    );
  }

  if (hasTesting) {
    days[3].items.push(
      'Prepare 2–3 examples of how you tested features using the tools mentioned in the JD.'
    );
  }

  return { days };
}

export function generateQuestions(extractedSkills) {
  const questions = [];

  const add = (q) => {
    if (questions.length < 10 && !questions.includes(q)) {
      questions.push(q);
    }
  };

  const cats = extractedSkills.categories || {};

  if (cats.data?.includes('SQL')) {
    add('Explain indexing in SQL and when it helps performance.');
    add('How would you design database tables for an online course platform?');
  }

  if (cats.web?.includes('React')) {
    add('Explain how state management works in React and when you would use context or external stores.');
    add('How do you optimize React components to avoid unnecessary re-renders?');
  }

  if (cats.web?.includes('Next.js')) {
    add('Compare server-side rendering and static generation in Next.js.');
  }

  if (cats.web?.includes('Node.js')) {
    add('How does the Node.js event loop work, and why is it suitable for I/O-bound workloads?');
  }

  if (cats.coreCs?.includes('DSA')) {
    add('How would you optimize search in a large sorted dataset?');
    add('Describe a time you chose one data structure over another and why.');
  }

  if (cats.languages?.includes('Java')) {
    add('Explain how the JVM manages memory (heap, stack, GC).');
  }

  if (cats.languages?.includes('Python')) {
    add('What are Python generators and when would you use them?');
  }

  if (cats.cloud?.includes('AWS')) {
    add('How would you design a simple, highly available web service on AWS?');
  }

  if (cats.testing && cats.testing.length > 0) {
    add('How do you design a test strategy for a new feature end-to-end?');
  }

  if (extractedSkills.meta?.hasCommunication) {
    add('Describe how you explain a complex technical topic to a non-technical stakeholder.');
  }

  while (questions.length < 10) {
    add(
      'Walk me through a debugging incident where you found and fixed a non-trivial bug.'
    );
    if (questions.length >= 10) break;
    add(
      'How do you ensure code quality and readability when working with a team?'
    );
    if (questions.length >= 10) break;
    add(
      'Tell me about a project decision you disagreed with and how you handled it.'
    );
  }

  return questions.slice(0, 10);
}

export function analyzeJobDescription({ company, role, jdText }) {
  const extractedSkills = extractSkills(jdText);
  const checklist = buildChecklist(extractedSkills);
  const plan = buildPlan(extractedSkills);
  const questions = generateQuestions(extractedSkills);
  const readinessScore = computeReadinessScore({
    extractedSkills,
    company,
    role,
    jdText
  });

  return {
    company: company || '',
    role: role || '',
    jdText: jdText || '',
    extractedSkills,
    checklist,
    plan,
    questions,
    readinessScore
  };
}

export function loadHistory() {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((item) => item && item.id)
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  } catch {
    return [];
  }
}

export function saveToHistory(entry) {
  if (typeof window === 'undefined') return entry;
  const now = new Date().toISOString();
  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const enriched = { ...entry, id, createdAt: now };

  try {
    const existing = loadHistory();
    const next = [enriched, ...existing];
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Swallow storage errors – analysis still works in-memory.
  }

  return enriched;
}

export function getAnalysisById(id) {
  const all = loadHistory();
  if (!id) return all[0] || null;
  return all.find((item) => item.id === id) || null;
}

export function updateHistoryEntry(id, updates) {
  if (typeof window === 'undefined' || !id) return null;
  try {
    const all = loadHistory();
    const index = all.findIndex((item) => item.id === id);
    if (index === -1) return null;
    
    const updated = { ...all[index], ...updates };
    all[index] = updated;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
    return updated;
  } catch {
    return null;
  }
}

