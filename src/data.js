import { DAY, HOUR } from './utils'

export const CATEGORIES = [
  'Marketing',
  'Software Engineering',
  'Data & Analytics',
  'Design',
  'Content & Writing',
  'Business & Research',
]

export const SKILL_LEVELS = ['Beginner', 'Intermediate', 'Advanced']

export const BADGE_LIBRARY = [
  'Exceeded expectations',
  'Fast delivery',
  'Great communicator',
  'Creative thinker',
]

export const CRITERIA_LABELS = [
  ['quality', 'Quality of work'],
  ['timeliness', 'Timeliness'],
  ['communication', 'Communication'],
  ['creativity', 'Creativity'],
]

export function rewardText(reward) {
  if (!reward) return ''
  const base =
    reward.type === 'Certificate'
      ? 'Certificate'
      : reward.type === 'Internship'
        ? 'Internship consideration'
        : `GHS ${Number(reward.amount || 0).toLocaleString('en-US')}`
  return reward.note ? `${base} ${reward.note}` : base
}

function seedCompanies(now) {
  return [
    {
      id: 'c1',
      name: 'Kente Digital',
      initials: 'KD',
      color: '#0f766e',
      industry: 'Marketing & Advertising',
      location: 'Accra, Ghana',
      description:
        'A brand studio helping West African consumer startups launch with bold, locally-rooted campaigns. We bring in students for short, real projects every quarter.',
      verified: true,
      tasksPosted: 24,
      rating: 4.7,
      reviewCount: 38,
      feedbackRate: 95,
      paymentOnTime: 98,
      reviews: [
        {
          student: 'Kwabena Ofori',
          university: 'University of Ghana',
          rating: 5,
          text: 'Brief was clear, feedback was kind and specific, and payment landed the same week.',
          at: now - 20 * DAY,
        },
        {
          student: 'Efua Asante',
          university: 'University of Ghana',
          rating: 4,
          text: 'Really good first project. Would have liked a slightly longer review window.',
          at: now - 40 * DAY,
        },
      ],
    },
    {
      id: 'c2',
      name: 'BlueLoop Labs',
      initials: 'BL',
      color: '#1d4ed8',
      industry: 'Software & Product',
      location: 'Kumasi, Ghana',
      description:
        'A small product studio building campus and logistics tools. We hire student developers and analysts for scoped 1–2 week builds and give structured feedback every time.',
      verified: true,
      tasksPosted: 12,
      rating: 4.5,
      reviewCount: 19,
      feedbackRate: 91,
      paymentOnTime: 100,
      reviews: [
        {
          student: 'Yaw Darko',
          university: 'Ashesi University',
          rating: 5,
          text: 'They treated my submission seriously and the feedback helped me land my next gig.',
          at: now - 12 * DAY,
        },
        {
          student: 'Ama Mensah',
          university: 'University of Ghana',
          rating: 4,
          text: 'Good briefs and quick replies in the task chat.',
          at: now - 18 * DAY,
        },
      ],
    },
    {
      id: 'c3',
      name: 'GreenLeaf Foods',
      initials: 'GL',
      color: '#15803d',
      industry: 'Food & Consumer Goods',
      location: 'Tema, Ghana',
      description:
        'A growing food brand selling across supermarkets in Greater Accra. We post translation, packaging and data tasks for students who want real commercial work.',
      verified: true,
      tasksPosted: 9,
      rating: 4.2,
      reviewCount: 27,
      feedbackRate: 78,
      paymentOnTime: 94,
      reviews: [
        {
          student: 'Efua Asante',
          university: 'University of Ghana',
          rating: 4,
          text: 'Straightforward work and fair pay.',
          at: now - 9 * DAY,
        },
      ],
    },
    {
      id: 'c4',
      name: 'Axle & Co.',
      initials: 'AX',
      color: '#b45309',
      industry: 'Finance & Consulting',
      location: 'Accra, Ghana',
      description:
        'A boutique advisory firm working with SMEs. We post research and spreadsheet projects for students building a consulting portfolio.',
      verified: true,
      tasksPosted: 6,
      rating: 4.6,
      reviewCount: 14,
      feedbackRate: 88,
      paymentOnTime: 96,
      reviews: [
        {
          student: 'Kofi Boateng',
          university: 'KNUST',
          rating: 5,
          text: 'The evaluation criteria were shared upfront, which made the brief easy to follow.',
          at: now - 5 * DAY,
        },
      ],
    },
  ]
}

function seedStudents() {
  return [
    {
      id: 's1',
      name: 'Ama Mensah',
      email: 'ama.mensah@ug.edu.gh',
      university: 'University of Ghana',
      programme: 'BSc Computer Science',
      level: 'Level 300',
      skills: ['Python', 'Excel', 'Figma', 'Data visualisation', 'Copywriting'],
      availability: 12,
      verified: true,
      color: '#7c3aed',
      xp: 340,
      streak: 3,
      badges: ['Fast delivery', 'Great communicator'],
    },
    {
      id: 's2',
      name: 'Kofi Boateng',
      university: 'KNUST',
      programme: 'BSc Statistics',
      level: 'Level 400',
      skills: ['R', 'SPSS', 'Excel'],
      availability: 8,
      verified: true,
      color: '#0891b2',
      xp: 520,
      streak: 2,
      badges: ['Fast delivery'],
    },
    {
      id: 's3',
      name: 'Efua Asante',
      university: 'University of Ghana',
      programme: 'BA Communication Studies',
      level: 'Level 200',
      skills: ['Copywriting', 'Canva', 'Twi translation'],
      availability: 15,
      verified: true,
      color: '#db2777',
      xp: 120,
      streak: 1,
      badges: [],
    },
    {
      id: 's4',
      name: 'Yaw Darko',
      university: 'Ashesi University',
      programme: 'BSc Management Information Systems',
      level: 'Level 300',
      skills: ['React', 'SQL', 'UI design'],
      availability: 10,
      verified: true,
      color: '#ca8a04',
      xp: 460,
      streak: 4,
      badges: ['Creative thinker'],
    },
  ]
}

function seedTasks(now) {
  const day = DAY
  const hour = HOUR

  return [
    {
      id: 't1',
      title: 'Design a social media launch kit for a new snack brand',
      companyId: 'c1',
      category: 'Marketing',
      level: 'Intermediate',
      description:
        'We are launching “Kelewele Crunch”, a plantain snack, and need three feed posts that introduce the brand before the campus sampling week. The target audience is students aged 18–24.',
      deliverables: [
        '3 feed post graphics (editable Figma file)',
        'Caption sheet for each post',
        '1-page design rationale',
      ],
      criteria: [
        'Posts follow the brand colour palette and logo rules in the brief',
        'Captions match the playful, local tone of the brand',
        'Rationale clearly explains each design choice',
      ],
      slots: 3,
      reward: { type: 'Pay', amount: 800, note: '' },
      applyBy: now + 4 * day,
      workDays: 7,
      createdAt: now - 1 * day,
      status: 'open',
      applicants: [
        {
          id: 'ap-t1-s2',
          studentId: 's2',
          name: 'Kofi Boateng',
          university: 'KNUST',
          pitch:
            'I have designed social kits for two campus societies and I already produce a food newsletter. I can turn around the three posts within four days of being accepted.',
          status: 'applied',
          appliedAt: now - 12 * hour,
        },
        {
          id: 'ap-t1-s4',
          studentId: 's4',
          name: 'Yaw Darko',
          university: 'Ashesi University',
          pitch:
            'I run a small design page on Instagram with 3k followers and I understand how snack brands sell to students. My portfolio link is in my profile.',
          status: 'applied',
          appliedAt: now - 30 * hour,
        },
      ],
      chat: [],
      milestones: [],
    },
    {
      id: 't2',
      title: 'Build a campus events landing page',
      companyId: 'c2',
      category: 'Software Engineering',
      level: 'Intermediate',
      description:
        'We need a responsive one-page site that lists upcoming campus events, with filter buttons by faculty and a signup form that shows a confirmation message. Mobile view matters most.',
      deliverables: ['Live URL (deployed)', 'GitHub repo with README', 'Short handover note'],
      criteria: [
        'Page works on a 375px mobile screen without horizontal scroll',
        'Faculty filters update the list instantly',
        'Code is readable and the README explains how to run it',
      ],
      slots: 1,
      reward: { type: 'Pay', amount: 1200, note: '' },
      applyBy: now - 6 * day,
      workDays: 7,
      createdAt: now - 14 * day,
      status: 'in_progress',
      applicants: [
        {
          id: 'ap-t2-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch:
            'I have built two event sites with React and I test on a real phone before deliver. I can share a staging link within three days.',
          status: 'in_progress',
          appliedAt: now - 7 * day,
          acceptedAt: now - 3 * day - 10 * hour,
          deadline: now + 3 * day + 14 * hour,
        },
      ],
      chat: [
        {
          from: 'company',
          text: 'Hi Ama! Please include the 375px mobile view in your QA pass. Shout if anything in the brief is unclear.',
          at: now - 2 * day,
        },
        {
          from: 'student',
          text: 'Thanks! The draft is up at the staging link and the mobile view is included. Filters work, I am polishing the signup confirmation now.',
          at: now - 1 * day,
        },
      ],
      milestones: [
        { title: 'Working draft deployed', due: now + 2 * day, done: true },
        { title: 'Final version + README', due: now + 3 * day + 14 * hour, done: false },
      ],
    },
    {
      id: 't3',
      title: 'Clean and visualise Q3 sales data',
      companyId: 'c2',
      category: 'Data & Analytics',
      level: 'Beginner',
      description:
        'Our Q3 export has duplicate rows, inconsistent date formats and some missing regions. Clean it, then build a short summary chart for the monthly review.',
      deliverables: ['Cleaned CSV', 'Chart image (PNG)', '5-bullet summary of findings'],
      criteria: [
        'Duplicates and date formats are handled consistently',
        'Chart is readable without opening the raw data',
        'Summary is accurate and to the point',
      ],
      slots: 1,
      reward: { type: 'Pay', amount: 600, note: '' },
      applyBy: now - 8 * day,
      workDays: 5,
      createdAt: now - 15 * day,
      status: 'under_review',
      applicants: [
        {
          id: 'ap-t3-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch:
            'I clean messy survey data weekly for a research group. I will document every assumption I make about the missing regions.',
          status: 'submitted',
          appliedAt: now - 9 * day,
          acceptedAt: now - 6 * day,
          deadline: now - 1 * day,
          submittedAt: now - 20 * hour,
          late: false,
          submissionNote:
            'Removed 180 duplicate rows, standardised dates to ISO format, and filled 12 missing regions from the branch code column. Chart and summary are in the shared folder.',
        },
      ],
      chat: [],
      milestones: [],
    },
    {
      id: 't4',
      title: 'Write FAQ answers for a new product',
      companyId: 'c1',
      category: 'Content & Writing',
      level: 'Beginner',
      description:
        'Our new skincare line launches next month and we need 10 friendly FAQ answers covering delivery, returns and ingredients.',
      deliverables: ['10 FAQ answers in a Google Doc', 'List of 5 suggested support questions'],
      criteria: [
        'Answers are clear, friendly and free of jargon',
        'Delivery and return answers match the policy attached',
        'No spelling or grammar errors',
      ],
      slots: 2,
      reward: { type: 'Pay', amount: 450, note: '' },
      applyBy: now - 30 * day,
      workDays: 6,
      createdAt: now - 36 * day,
      status: 'completed',
      applicants: [
        {
          id: 'ap-t4-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch:
            'I write the campus newsletter and I enjoy turning policy language into simple answers customers actually understand.',
          status: 'completed',
          appliedAt: now - 31 * day,
          acceptedAt: now - 26 * day,
          deadline: now - 20 * day,
          submittedAt: now - 21 * day,
          late: false,
          submissionNote: 'All 10 answers plus the suggested support questions, in the shared doc.',
          feedback: {
            ratings: { quality: 5, timeliness: 5, communication: 5, creativity: 4 },
            well: 'Clear, friendly tone and every answer followed the brief. The work needed almost no edits.',
            improve:
              'Add short links between related answers (for example delivery → returns) so customers can find follow-ups.',
            comment:
              'One of the smoothest collaborations this quarter. Ama delivered a day early and asked smart clarifying questions before starting.',
            badges: ['Fast delivery', 'Great communicator'],
            wouldAgain: true,
            at: now - 19 * day,
          },
        },
      ],
      chat: [],
      milestones: [],
    },
    {
      id: 't5',
      title: 'Market research: student spending habits',
      companyId: 'c4',
      category: 'Business & Research',
      level: 'Advanced',
      description:
        'Survey 60 students on monthly spending across food, transport and data, then package the findings into a client-ready research brief with 5 recommendation slides.',
      deliverables: ['Survey dataset', '8-page research brief', '5 recommendation slides'],
      criteria: [
        'Sample is balanced across at least 3 universities',
        'Findings are backed by the dataset',
        'Recommendations are specific and actionable',
      ],
      slots: 2,
      reward: { type: 'Pay', amount: 1500, note: '+ certificate' },
      applyBy: now + 2 * day,
      workDays: 10,
      createdAt: now - 3 * day,
      status: 'open',
      applicants: [
        {
          id: 'ap-t5-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch:
            'I ran a 120-student dining survey last semester and I am comfortable with both the fieldwork and the analysis. I can share the summary deck from that project.',
          status: 'applied',
          appliedAt: now - 2 * day,
        },
      ],
      chat: [],
      milestones: [],
    },
    {
      id: 't6',
      title: 'Pitch deck for an agri-tech startup',
      companyId: 'c2',
      category: 'Design',
      level: 'Intermediate',
      description:
        'Design a 10-slide investor pitch deck for a seed-stage agri-tech startup, using their existing brand assets and the founder’s notes.',
      deliverables: ['10-slide deck (editable file)', 'PDF export', 'Speaker notes'],
      criteria: [
        'Deck follows the supplied brand assets',
        'Slides tell a clear story from problem to ask',
        'Text is readable on a projector',
      ],
      slots: 1,
      reward: { type: 'Pay', amount: 900, note: '' },
      applyBy: now - 20 * day,
      workDays: 6,
      createdAt: now - 26 * day,
      status: 'expired',
      applicants: [
        {
          id: 'ap-t6-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch: 'I designed the deck for our hackathon team and it placed second. I work fast in Figma.',
          status: 'expired',
          appliedAt: now - 21 * day,
          acceptedAt: now - 16 * day,
          deadline: now - 10 * day,
        },
      ],
      chat: [],
      milestones: [],
    },
    {
      id: 't7',
      title: 'Translate product labels into Twi',
      companyId: 'c3',
      category: 'Content & Writing',
      level: 'Beginner',
      description:
        'Translate 6 short product labels from English into natural Twi, keeping the tone warm and the nutrition terms accurate.',
      deliverables: ['Translated label sheet', 'Notes on any terms that needed judgement'],
      criteria: [
        'Translations read naturally to a native speaker',
        'Nutrition terms match the approved glossary',
        'Formatting of the sheet is preserved',
      ],
      slots: 2,
      reward: { type: 'Pay', amount: 350, note: '' },
      applyBy: now + 6 * day,
      workDays: 3,
      createdAt: now - 2 * day,
      status: 'open',
      applicants: [],
      chat: [],
      milestones: [],
    },
    {
      id: 't8',
      title: 'Excel dashboard for monthly expenses',
      companyId: 'c4',
      category: 'Data & Analytics',
      level: 'Intermediate',
      description:
        'Turn our monthly expense export into an Excel dashboard with category totals, a trend chart and a clean summary tab the partners can read in two minutes.',
      deliverables: ['Excel workbook (.xlsx)', 'One-paragraph how-to-use note'],
      criteria: [
        'Dashboard updates correctly when new rows are pasted in',
        'Numbers reconcile with the source export',
        'Layout is clean enough for non-technical partners',
      ],
      slots: 1,
      reward: { type: 'Pay', amount: 700, note: '' },
      applyBy: now + 3 * day,
      workDays: 5,
      createdAt: now - 4 * day,
      status: 'open',
      applicants: [],
      chat: [],
      milestones: [],
    },
    {
      id: 't9',
      title: 'QA test our mobile signup flow',
      companyId: 'c2',
      category: 'Software Engineering',
      level: 'Beginner',
      description:
        'Run through our Android signup flow 20 times across different inputs, log every bug with steps to reproduce, and rate how frustrating each was for a first-time user.',
      deliverables: ['Bug log with reproduction steps', 'Short UX frustration summary'],
      criteria: [
        'Every bug has clear reproduction steps',
        'Tested on at least one real phone',
        'Summary highlights the most frustrating moments',
      ],
      slots: 2,
      reward: { type: 'Pay', amount: 400, note: '+ certificate' },
      applyBy: now + 5 * day,
      workDays: 4,
      createdAt: now - 1 * day,
      status: 'open',
      applicants: [],
      chat: [],
      milestones: [],
    },
    {
      id: 't10',
      title: 'Format a 40-page policy document',
      companyId: 'c3',
      category: 'Content & Writing',
      level: 'Beginner',
      description:
        'Take a raw 40-page policy draft and format it into a clean Word document with consistent headings, a table of contents and page numbers.',
      deliverables: ['Formatted Word document', 'List of sections with missing content'],
      criteria: [
        'Heading styles are consistent throughout',
        'Table of contents updates correctly',
        'Page numbers and margins match the house style',
      ],
      slots: 1,
      reward: { type: 'Pay', amount: 300, note: '' },
      applyBy: now - 42 * day,
      workDays: 6,
      createdAt: now - 48 * day,
      status: 'completed',
      applicants: [
        {
          id: 'ap-t10-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch: 'I format documents for a student NGO regularly and I am careful with styles and page numbering.',
          status: 'completed',
          appliedAt: now - 43 * day,
          acceptedAt: now - 40 * day,
          deadline: now - 34 * day,
          submittedAt: now - 35 * day,
          late: false,
          submissionNote: 'Formatted document attached, plus a short list of sections that were missing content.',
          feedback: {
            ratings: { quality: 4, timeliness: 4, communication: 5, creativity: 3 },
            well: 'Communication was excellent and the missing-content list saved us time.',
            improve: 'Add a style page at the front so future editors keep the same formatting.',
            comment: 'Solid, dependable work. We would happily post another formatting task.',
            badges: ['Great communicator'],
            wouldAgain: true,
            at: now - 33 * day,
          },
        },
      ],
      chat: [],
      milestones: [],
    },
    {
      id: 't11',
      title: 'Design a recruitment one-pager',
      companyId: 'c1',
      category: 'Design',
      level: 'Intermediate',
      description:
        'Design a one-page recruitment flyer for our internship programme, aimed at final-year students. Print-ready and a version for Instagram.',
      deliverables: ['Print-ready PDF', 'Instagram version (1080×1350)', 'Source file'],
      criteria: [
        'Key dates and application link are unmissable',
        'Design matches the brand typography',
        'Reads well in both print and square formats',
      ],
      slots: 1,
      reward: { type: 'Pay', amount: 500, note: '' },
      applyBy: now - 57 * day,
      workDays: 6,
      createdAt: now - 63 * day,
      status: 'completed',
      applicants: [
        {
          id: 'ap-t11-s1',
          studentId: 's1',
          name: 'Ama Mensah',
          university: 'University of Ghana',
          pitch: 'I have designed three recruitment flyers for student societies and I can share examples.',
          status: 'completed',
          appliedAt: now - 58 * day,
          acceptedAt: now - 55 * day,
          deadline: now - 49 * day,
          submittedAt: now - 48 * day,
          late: false,
          submissionNote: 'Both versions delivered, plus the editable source file.',
          feedback: {
            ratings: { quality: 5, timeliness: 4, communication: 5, creativity: 5 },
            well: 'The Instagram version outperformed our expectations and the dates were impossible to miss.',
            improve: 'Start with thumbnails of two layout options before finishing — it would speed up review.',
            comment: 'Creative and reliable. We used the flyer across three campuses.',
            badges: ['Creative thinker', 'Fast delivery'],
            wouldAgain: true,
            at: now - 47 * day,
          },
        },
      ],
      chat: [],
      milestones: [],
    },
  ]
}

export function seedState() {
  const now = Date.now()
  return {
    tasks: seedTasks(now),
    companies: seedCompanies(now),
    students: seedStudents(),
    me: 's1',
    role: 'student',
    companyId: 'c2',
  }
}
