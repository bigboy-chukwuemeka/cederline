import moneyImage from '../assets/images/_ts-q10b2772133-insight-money.jpg'
import businessImage from '../assets/images/_ts-q38a5833fdd-insight-business.jpg'
import digitalImage from '../assets/images/_ts-qf07bcb11d4-insight-digital.jpg'

export const faqGroups = [
  {
    title: 'General Banking',
    questions: [
      ['Where can I learn about Cedarline services?', 'Explore the Personal Banking, Business Banking, Digital Banking and Services pages for more information.'],
    ],
  },
  {
    title: 'Personal Banking',
    questions: [
      ['How do I manage everyday banking?', 'Sign in to Cedarline online banking to review your account information and manage your account tools.'],
    ],
  },
  {
    title: 'Business Banking',
    questions: [
      ['Where can I learn about business banking?', 'Visit the Business Banking page for information and guidance for businesses.'],
    ],
  },
  {
    title: 'Digital Banking',
    questions: [
      ['Can I access online banking on mobile?', 'Yes. Cedarline online banking is designed to work across desktop and mobile devices.'],
      ['What should I do before using a shared device?', 'Do not save your password, sign out when finished, and close the browser window. Never share authentication codes.'],
    ],
  },
  {
    title: 'Account Access',
    questions: [
      ['How do I sign in?', 'Select Login to access Cedarline online banking.'],
      ['What if I have forgotten my password?', 'Choose the password recovery option on the sign-in page and follow the instructions provided there.'],
    ],
  },
  {
    title: 'Security',
    questions: [
      ['How can I identify a phishing message?', 'Be cautious of unexpected requests for passwords, codes or urgent payments. Avoid unfamiliar links and verify requests through a known, trusted channel.'],
      ['What should I do about a suspicious message?', 'Do not reply, open links or share sensitive information. Sign in directly to Cedarline and review your account activity if you are concerned.'],
    ],
  },
]

export const helpArticles = [
  { title: 'Getting started with online access', text: 'Use the Login link to access Cedarline online banking. For sign-in guidance, visit the Frequently Asked Questions page.', category: 'Account access' },
  { title: 'I cannot sign in', text: 'Check that your email and password are entered correctly. Use password recovery on the login page if needed.', category: 'Account access' },
  { title: 'Understanding payments and transfers', text: 'Check recipient and transaction details carefully before confirming a payment or transfer.', category: 'Payments' },
  { title: 'Protecting your account', text: 'Use a unique password, avoid sharing one-time codes, and access your account from a trusted device and secure network.', category: 'Security' },
  { title: 'Finding banking information', text: 'Browse the Personal Banking, Business Banking, Digital Banking, Services, Security and FAQ pages for guidance.', category: 'General banking' },
]

export const insightArticles = [
  {
    slug: 'building-clearer-money-habits',
    category: 'Money management',
    title: 'Building clearer money habits, one step at a time',
    excerpt: 'A practical way to understand everyday spending and make a plan that feels manageable.',
    date: 'Financial education',
    image: moneyImage,
    imageAlt: 'Notebook and calculator used to plan a household budget',
    paragraphs: [
      'A clear view of your money starts with a simple inventory: what comes in, what needs to go out, and what you want to set aside. A short weekly review can make recurring expenses easier to spot.',
      'Choose a small number of priorities and revisit them regularly. Plans work best when they reflect your actual circumstances and can be adjusted as those circumstances change.',
      'Consider speaking with a qualified financial professional before making decisions specific to your circumstances.',
    ],
  },
  {
    slug: 'planning-for-business-cash-flow',
    category: 'Business finance',
    title: 'A straightforward approach to business cash flow',
    excerpt: 'Understand the timing of business income and expenses with a simple cash-flow review.',
    date: 'Financial education',
    image: businessImage,
    imageAlt: 'Small business owner reviewing financial documents with a colleague',
    paragraphs: [
      'A cash-flow review helps a business understand when money is expected to arrive and when obligations are due. Start with a realistic calendar of expected receipts and planned payments.',
      'Review the forecast regularly and note assumptions that may change. A forecast is a planning tool, not a guarantee of future results.',
      'For tax or accounting decisions, consider consulting a qualified professional familiar with your business.',
    ],
  },
  {
    slug: 'safer-digital-banking-routines',
    category: 'Digital banking',
    title: 'Simple routines for safer digital banking',
    excerpt: 'Small, repeatable habits can help you protect your information online.',
    date: 'Financial education',
    image: digitalImage,
    imageAlt: 'Person using a smartphone and laptop for secure digital tasks',
    paragraphs: [
      'Use a unique password for financial accounts and enable available multi-factor verification. Never share a one-time passcode, even with someone claiming to provide support.',
      'Pause before opening unexpected links or attachments. If a message creates urgency or asks for sensitive information, verify it through a trusted channel you find independently.',
      'For account-specific help, sign in to Cedarline online banking and review your account information.',
    ],
  },
]

export const services = [
  { icon: '01', title: 'Personal Banking', text: 'Information for individuals exploring everyday account management and personal financial services.', href: '/personal-banking', link: 'Explore personal banking' },
  { icon: '02', title: 'Business Banking', text: 'An overview for businesses considering banking and financial management needs.', href: '/business-banking', link: 'Explore business banking' },
  { icon: '03', title: 'Savings Information', text: 'General guidance for thinking about saving goals and responsible money habits.', href: '/personal-banking#savings', link: 'Learn about savings' },
  { icon: '04', title: 'Payments and Transfers', text: 'Explore guidance on payment and transfer topics for everyday banking.', href: '/personal-banking#payments', link: 'Explore payment information' },
  { icon: '05', title: 'Digital Banking', text: 'Understand the convenience and care involved in digital access to banking.', href: '/digital-banking', link: 'Explore digital banking' },
  { icon: '06', title: 'Account Management', text: 'Sign in to review your account information and manage your online banking tools.', href: '/_ts-q996a1ea10e-Login', link: 'Access your account' },
  { icon: '07', title: 'Banking Support', text: 'Find guidance on account access, security and common banking questions.', href: '/help', link: 'Visit the Help Centre' },
  { icon: '08', title: 'Financial Education', text: 'Explore articles on money management, business finance and digital safety.', href: '/insights', link: 'Explore financial insights' },
]
