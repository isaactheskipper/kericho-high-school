export const SCHOOL = {
  name: 'Kericho High School',
  short: 'Kericho High',
  founded: 1959,
  opened: '15 June 1959',
  motto: 'Education for Life',
  mottoAlt: 'Elimu ni Uhai',
  vision: 'To be a seedbed of greatness.',
  mission:
    'To nurture the boy child to be responsive to global dynamics by providing a conducive teaching and learning environment.',
  scripture: '“The fear of the Lord is the beginning of knowledge, but fools despise wisdom and instruction.” — Proverbs 1:7',
  address: 'P.O. Box 252 – 20200, Kericho, Kenya',
  phoneDisplay: '+254 724 695 627',
  phoneHref: '+254724695627',
  email: 'info@kerichohigh.sc.ke',
  hours: 'Monday – Friday · 8:00 AM – 5:00 PM',
  website: 'https://kerichohigh.sc.ke/',
  twitter: 'https://x.com/KerichoHigh',
  location: 'Kericho, Kericho County · South Rift, Kenya',
  knec: '28512101',
} as const;

export const NAV = [
  { label: 'Discover', to: '/' },
  { label: 'Academics', to: '/academics' },
  { label: 'Student Life', to: '/student-life' },
  { label: 'Sports', to: '/sports' },
  { label: 'News', to: '/news' },
  { label: 'Alumni', to: '/alumni' },
  { label: 'Admissions', to: '/admissions' },
] as const;

export const CORE_VALUES = [
  { n: '01', title: 'Fear of God', note: 'A foundation of faith and purpose.' },
  { n: '02', title: 'Teamwork', note: 'Brotherhood before self.' },
  { n: '03', title: 'Discipline', note: 'The daily practice of greatness.' },
  { n: '04', title: 'Diligence', note: 'Steady work, lasting results.' },
  { n: '05', title: 'Integrity', note: 'Character that outlives the classroom.' },
] as const;

export const DEPARTMENTS = [
  {
    n: '01',
    name: 'Mathematics',
    blurb: 'A wide range of concepts and branches — from arithmetic and algebra to geometry and calculus.',
    image: 'images/classroom-lecture.jpg',
  },
  {
    n: '02',
    name: 'Sciences',
    blurb: 'Understanding the natural world through observation, experimentation and evidence-based reasoning.',
    image: 'images/computer-lab.jpg',
  },
  {
    n: '03',
    name: 'Humanities',
    blurb: 'History, literature, philosophy, religion and cultural studies — the study of the human experience.',
    image: 'images/assembly.jpg',
  },
  {
    n: '04',
    name: 'Languages',
    blurb: 'Linguistics, language learning, communication and cultural dimensions.',
    image: 'images/classroom-smiling.jpg',
  },
  {
    n: '05',
    name: 'Technical & Applied',
    blurb: 'Practical skills, hands-on learning and real-world application.',
    image: 'images/teacher-class.jpg',
  },
] as const;

export const TIMELINE = [
  {
    year: '1959',
    title: 'Eleven boys. Two teachers.',
    text: 'Kericho High opens on 15 June as a District Education Board pioneer school — delayed from January because facilities were not ready. John Bowles is the first head teacher; Wesley Rono the first African teacher.',
  },
  {
    year: '1960s',
    title: 'A single stream becomes a school.',
    text: 'Enrolment grows from eleven boys to around 120. The routines of boarding life, discipline and worship take root.',
  },
  {
    year: '1970s',
    title: 'Room for more.',
    text: 'A second stream is added and the student body reaches roughly 400. The school becomes a regional force in secondary education.',
  },
  {
    year: '1972',
    title: 'A levels begin.',
    text: 'Advanced-level classes are introduced, widening the academic pathway for students in the South Rift.',
  },
  {
    year: 'TODAY',
    title: 'The seedbed still grows.',
    text: 'An extra-county boys’ boarding school guided by the vision: to be a seedbed of greatness. Alumni serve across Kenya in science, public service, law and leadership.',
  },
] as const;

export const LEADERSHIP = [
  { name: 'Mr Richard Mibei', role: 'Senior Principal', note: 'Listed on the official school website.' },
  { name: 'Mr Gilbert Kiptoo', role: 'Deputy Principal — Admin', note: 'Listed on the official school website.' },
  { name: 'Hon. Alice Bett', role: 'Board of Management Chairperson', note: 'Listed on the official school website.' },
  { name: 'Mr Gilbert Too', role: 'Parents’ Association Chairperson', note: 'Listed on the official school website.' },
] as const;

export const CLUBS = [
  { name: 'Drama', patron: 'Mrs Peninah Cheruiyot' },
  { name: 'Scouting', patron: 'Mr Gibson Cheruiyot' },
  { name: 'Journalism & Debating', patron: 'Ms Merceline Cherono' },
  { name: 'Christian Union', patron: 'Mr Joseph Slovo Mwando' },
  { name: 'Y.C.S', patron: 'Mr James Silomelo Namiiti' },
  { name: 'K.S.E.F', patron: 'Mrs Beatrice Wambugu' },
] as const;

export const ALUMNI = [
  { name: 'Prof. Davy Kiprotich Koech', role: 'Scientist · longest-serving CEO, KEMRI' },
  { name: 'Charles Keter', role: 'Former Energy Cabinet Secretary · former Kericho Senator' },
  { name: 'Prof. Paul Chepkwony', role: 'First Governor of Kericho County' },
  { name: 'Hillary Barchok', role: 'Governor, Bomet County' },
  { name: 'Aaron Cheruiyot', role: 'Senator for Kericho County' },
  { name: 'Benjamin Langat', role: 'Member of Parliament, Ainamoi' },
  { name: 'David Ole Sankok', role: 'Member of Parliament' },
  { name: 'Wilson Sossion', role: 'KNUT Secretary General · nominated MP' },
  { name: 'Nelson Koech', role: 'Member of Parliament, Belgut' },
  { name: 'Edwin Kipkemoi Cheres', role: 'Founder & CEO, Vanguard Alliance Kenya' },
] as const;

export type Article = {
  slug: string;
  title: string;
  kicker: string;
  date: string;
  source: string;
  sourceUrl: string;
  image: string;
  excerpt: string;
  body: string[];
};

export const ARTICLES: Article[] = [
  {
    slug: '2023-kcse-university-entry',
    title: '77.74% of 2023 candidates attained university direct entry',
    kicker: 'ACADEMICS',
    date: '7 January 2024',
    source: 'Teacher.co.ke',
    sourceUrl: 'https://teacher.co.ke/kericho-high-school-2023-kcse-results',
    image: 'images/exam-hall.jpg',
    excerpt:
      'Of 328 candidates in the 2023 KCSE examinations, 255 attained C+ and above — the direct university entry threshold.',
    body: [
      'A published analysis of the 2023 KCSE results records 328 candidates from Kericho High School. Of those, 255 attained a C+ grade or above, a university direct entry rate of 77.74%.',
      'The published grade distribution includes 23 A- grades, 48 B+ grades and 67 B grades. The analysis is a secondary source; the school itself has not published a conflicting figure.',
      'This article reports a dated, published figure. It is not a current ranking and should not be read as a guarantee of future results.',
    ],
  },
  {
    slug: '2023-kcse-county-table',
    title: 'Kericho High listed at 7.1 in provisional 2023 county results',
    kicker: 'RESULTS',
    date: '8 January 2024',
    source: 'Education News',
    sourceUrl: 'https://educationnews.co.ke/assorted-2023-kcse-results-from-across-the-country',
    image: 'images/classroom-students.jpg',
    excerpt:
      'A provisional county results table published by Education News lists a mean score of 7.1 for Kericho High.',
    body: [
      'Education News published a provisional list of 2023 KCSE mean scores across Kenyan counties. Kericho High appears in the Kericho County section with a mean score of 7.1.',
      'The table was compiled from results released by the then Education Cabinet Secretary. It is a snapshot of one examination year, not a measure of the school over time.',
    ],
  },
  {
    slug: 'education-for-life',
    title: 'Education for Life: the idea behind the motto',
    kicker: 'IDENTITY',
    date: 'Published by the school',
    source: 'Kericho High School — About Us',
    sourceUrl: 'https://kerichohigh.sc.ke/about-us',
    image: 'images/tea-highlands.jpg',
    excerpt:
      'The school describes its purpose as sharpening students “for life after high school” — a philosophy captured in its motto.',
    body: [
      'The official school website states that Kericho High aims to be a pacesetter in academics, infrastructure and co-curricular activities, building a strong foundation for the future.',
      'It says the school will continue to nurture well-rounded students and sharpen them for life after high school. The motto — Education for Life, or Elimu ni Uhai in Swahili — carries that idea in four words.',
      'The philosophy sits alongside the school’s vision of being “a seedbed of greatness” and its five core values: fear of God, teamwork, discipline, diligence and integrity.',
    ],
  },
] as const;

export const GALLERY = [
  { src: 'images/hero-students.jpg', label: 'Outside the classroom', span: 'tall' },
  { src: 'images/tea-highlands.jpg', label: 'The Kericho highlands', span: 'wide' },
  { src: 'images/assembly.jpg', label: 'Assembly', span: 'std' },
  { src: 'images/athletics-start.jpg', label: 'On the track', span: 'std' },
  { src: 'images/boys-writing.jpg', label: 'The work', span: 'tall' },
  { src: 'images/tea-farmer.jpg', label: 'Tea country', span: 'std' },
  { src: 'images/classroom-uniforms.jpg', label: 'In class', span: 'wide' },
  { src: 'images/runners-sunset.jpg', label: 'Running into evening', span: 'std' },
  { src: 'images/teacher-class.jpg', label: 'Learning together', span: 'std' },
  { src: 'images/tea-sunset.jpg', label: 'Highland light', span: 'tall' },
  { src: 'images/football-pitch.jpg', label: 'The field', span: 'std' },
  { src: 'images/students-laughing.jpg', label: 'Brotherhood', span: 'wide' },
] as const;

export const FAQS = [
  {
    q: 'How do I apply for Grade 10 / Form One?',
    a: 'Kericho High School is a public school. Placement for senior school is made through the Ministry of Education’s selection process (KEMIS). The school directs prospective families to contact the office or visit during office hours for guidance.',
  },
  {
    q: 'Can I visit the school before applying?',
    a: 'The official contact page invites enquiries in person during office hours: Monday to Friday, 8:00 AM – 5:00 PM.',
  },
  {
    q: 'Where is the school?',
    a: 'Kericho, Kericho County, Kenya — approximately 3.9 km from Kericho town centre. Postal address: P.O. Box 252 – 20200, Kericho.',
  },
  {
    q: 'What are the school fees?',
    a: 'The school does not publish a current fee schedule in the sources used for this website. Do not rely on figures from older directories. Contact the school office or the county education office for the current, official amount.',
  },
  {
    q: 'Is the school boarding?',
    a: 'Yes. Kericho High School is an extra-county boys’ boarding school. The school draws students from Kericho County and from other counties.',
  },
  {
    q: 'When was the school founded?',
    a: 'It opened on 15 June 1959 with eleven boys and two teachers as one of the District Education Board pioneer schools.',
  },
] as const;

export const IMAGE_DISCLOSURE =
  'Editorial photography on this site is used for illustration and does not depict Kericho High School, its students, staff or facilities.';
