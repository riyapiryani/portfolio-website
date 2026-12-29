// Edit this file to change the words and links on the site.

// Paste your Google Apps Script web app URL (ends in /exec) to switch on the guest book.
export const GUESTBOOK_URL = 'https://script.google.com/macros/s/AKfycbxoG7eu-YJxq7rC2l-7UvODl0x_i0EO0wyRxVA0a-mvmlrBW1bxbRfXWbyja3VSgl3_Dg/exec';
const allPlaces = [
  {
    id: 'about', label: 'about me', box: [60, 340, 270, 190], title: 'the window seat',
    items: [
      { name: 'hi, I’m riya', body: 'cs + ppe, business minor. probably somewhere between a codebase and a philosophy reading.' },
      { name: 'currently brewing', body: 'software at About Thyme and Northeastern SGA, plus office hours for discrete structures.' },
    ],
  },
  {
    id: 'projects', label: 'menu · projects', box: [420, 60, 280, 196], title: 'on the menu',
    items: [
      { name: 'Who Runs Your Feed?', body: 'My political science capstone: an interactive site on how social media recommendation algorithms shape political information and participation.', tags: 'research · web', links: [['visit the site', 'https://riyapiryani.github.io/feed-forward/']] },
      { name: 'Political bias detector', body: 'Classifies news articles as left, center or right. A Linear SVM on 37,554 articles scored 0.788 macro-F1 in cross-validation, but 0.511 on outlets it had never seen.', tags: 'Python · scikit-learn · NLP', links: [['code', 'https://github.com/riyapiryani/detecting-political-bias'], ['report', './bias-detector-report.pdf']] },
      { name: 'Offload', body: 'A productivity app that organizes scattered thoughts into actionable categories, to reduce cognitive overload.', tags: 'Swift · SwiftUI', links: [['design', 'https://www.figma.com/design/qZJNj5cySGinWfqiE5ZwDr/offload---app-design?node-id=0-1&t=oHIczC4x6HBFS7Gv-1']] },
      { name: 'Flock', body: 'A group trip planner with voting cards, availability grids and multi-step trip flows.', tags: 'Swift · SwiftUI · Node.js', links: [['design', 'https://www.figma.com/design/jQGR5161dS3c6Tpo3kkUYp/flock---app-design?node-id=0-1&t=OFzEDsK6jxu33igW-1']] },
      { name: 'Fair housing', body: 'Co-authored research on housing market disparities in Toronto, Hong Kong and Singapore.', tags: 'Python · Pandas', links: [['paper (p. 45)', 'https://journal.stemfellowship.org/doi/pdf/10.17975/sfj-2023-002?download=true']] },
      { name: 'Accessible locator', body: 'An app to help people with disabilities find accessible places.', tags: 'Figma · JavaScript · Java', links: [['prototype', 'https://www.figma.com/proto/GU0814HMLUl31L4XJIZCQS/Riya-Piryani---TU20?node-id=0-1&t=d4NkGCe0eSoLxyay-1']] },
    ],
  },
  {
    id: 'experience', label: 'experience', box: [420, 250, 180, 150], title: 'behind the counter',
    items: [
      { name: 'About Thyme', tags: 'Oct 2026 – now', body: 'Software Engineer. Leading a multi-page cafe website with an interactive menu and Toast online ordering.' },
      { name: 'Northeastern SGA', tags: 'Sept 2026 – now', body: 'Full-Stack Software Engineer on the open source website CMS, building UI improvements and a drag-and-drop editor.', links: [['code', 'https://github.com/SGAOperations/website-development']] },
      { name: 'Notability', tags: 'Jan – June 2026', body: 'Software Engineer Co-op. Built a math solver at a hackathon and raised automated regression coverage by 50%+.' },
      { name: 'Teaching Assistant', tags: 'Aug 2025 – now', body: 'Discrete Structures at Northeastern: recitations, office hours and grading for 300+ students.' },
      { name: 'Languages', body: 'Java, Python, C++, Swift, SQL, JavaScript, TypeScript, R, HTML/CSS, Racket' },
      { name: 'Frameworks + tools', body: 'React, Next.js, TailwindCSS, SwiftUI, Node.js, Prisma, PostgreSQL, Supabase, Docker, XCUI, Pandas, NumPy, scikit-learn, Git, CircleCI, Linear, Vercel, Figma' },
    ],
  },
  {
    id: 'contact', label: 'ring to say hi', box: [800, 290, 140, 110], title: 'say hello',
    items: [
      { name: 'Email', body: 'riyapiryani@gmail.com', links: [['write to me', 'mailto:riyapiryani@gmail.com']] },
      { name: 'GitHub', body: 'riyapiryani', links: [['see my code', 'https://github.com/riyapiryani']] },
      { name: 'LinkedIn', body: 'riya-piryani', links: [['connect', 'https://www.linkedin.com/in/riya-piryani/']] },
    ],
  },
  {
    id: 'fun', label: 'off the clock', box: [965, 190, 150, 200], title: 'after closing',
    items: [
      { name: 'Photography', body: 'Photos I’ve taken, on VSCO.', links: [['my VSCO', 'https://vsco.co/yourstrulyriya']] },
      { name: 'Cafe hopping', body: 'My cafe rankings, on Beli.', links: [['my Beli', 'https://beliapp.co/app/ryebread%E2%80%A2_%E2%80%A2']] },
      { name: 'Figure skating', body: 'That’s what the skates on the wall are for.' },
    ],
  },
  // Keep this last: the drawing's animations use the order above.
  { id: 'guestbook', label: 'guest book', box: [735, 230, 85, 58], title: 'the guest book', items: [] },
];

export const places = allPlaces.filter((p) => p.id !== 'guestbook' || GUESTBOOK_URL);
