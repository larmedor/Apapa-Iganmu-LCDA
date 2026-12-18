import chairmanImage from './assets/images/Chairman image.jpg';

export const chairman = {
  name: 'Hon. Jimoh Olawale Saliu',
  alias: 'Olugbani / Alfa Wale',
  position: 'Executive Chairman',
  image: chairmanImage,
  welcome: 'Leadership is not about holding power, but about empowering others to create lasting change in our communities.',
};

export const councillors = [
  { name: 'Hon. Adigun Abdullahi Arogundade', ward: 'Ward C', role: 'Leader of the House', status: 'requires-confirmation' },
  { name: 'Hon. Ajetunmobi Saheed Babatunde', ward: 'Ward B', role: 'Deputy Leader of the House', status: 'requires-confirmation' },
  { name: 'Hon. Bolaji Lawal', ward: 'Ward G', role: 'Majority Leader', status: 'requires-confirmation' },
  { name: 'Hon. Rasak Toibu Adisa', ward: 'Ward A', role: 'Chief Whip', status: 'requires-confirmation' },
  { name: 'Hon. Amona Omotayo Janet', ward: 'Ward F', role: 'Deputy Chief Whip', status: 'requires-confirmation' },
  { name: 'Hon. Aweda Oluwashola David', ward: 'Ward E', role: 'Councillor', status: 'requires-confirmation' },
  { name: 'Hon. Ajani Olayiwola Idris', ward: 'Ward D', role: 'Councillor', status: 'requires-confirmation' },
];

export const wards = [
  { id: 'a', name: 'Ward A', letter: 'A', councillor: 'Hon. Rasak Toibu Adisa' },
  { id: 'b', name: 'Ward B', letter: 'B', councillor: 'Hon. Ajetunmobi Saheed Babatunde' },
  { id: 'c', name: 'Ward C', letter: 'C', councillor: 'Hon. Adigun Abdullahi Arogundade' },
  { id: 'd', name: 'Ward D', letter: 'D', councillor: 'Hon. Ajani Olayiwola Idris' },
  { id: 'e', name: 'Ward E', letter: 'E', councillor: 'Hon. Aweda Oluwashola David' },
  { id: 'f', name: 'Ward F', letter: 'F', councillor: 'Hon. Amona Omotayo Janet' },
  { id: 'g', name: 'Ward G', letter: 'G', councillor: 'Hon. Bolaji Lawal' },
];

export const projects = [
  {
    id: 'akinola-street-sari',
    title: 'Construction of Road and Drainage at Akinola Street',
    location: 'Sari',
    ward: 'Ward A',
    category: 'Infrastructure & Drainage',
    status: 'Requires confirmation',
    image: 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2020/08/Picture1-600x470.jpg',
  },
  {
    id: 'amusu-street-badia',
    title: 'Rehabilitation of Amusu Street',
    location: 'Badia',
    ward: 'Ward A',
    category: 'Infrastructure',
    status: 'Requires confirmation',
    image: 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2020/08/Picture2-600x459.jpg',
  },
  {
    id: 'makanjuola-street-sari',
    title: 'Construction of Roadway and Drainage System',
    location: 'Makanjuola Street, Sari',
    ward: 'Ward A',
    category: 'Infrastructure & Drainage',
    status: 'Requires confirmation',
    image: 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2025/10/Picture3-600x504.jpg',
  },
  {
    id: 'sari-area-office',
    title: 'Provision of Workstation to Sari Area Office',
    location: 'Sari',
    ward: 'Ward A',
    category: 'Public Facilities',
    status: 'Requires confirmation',
    image: 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2025/10/Picture4-600x533.jpg',
  },
];

export const news = [
  {
    slug: 'mosadoloun-onigemo-road-construction',
    title: 'Update on Mosadoloun / Onigemo Ongoing Construction',
    date: '13 December 2026',
    category: 'Community',
    image: 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2025/10/Picture3-600x504.jpg',
  },
  {
    slug: 'community-day-celebration',
    title: 'Apapa-Iganmu LCDA Glows at Lagos 2026 Community Day Celebration',
    date: '11 December 2026',
    category: 'Government Programme',
    image: 'https://apapaiganmulcda.lg.gov.ng/wp-content/uploads/2026/12/APAPA-IGANMU-LCDA-GLOWS-AT-LAGOS-549x560.jpg',
  },
];

export const departments = [
  { name: 'Administration & Human Resources', description: 'Coordination of council administration, workforce support and institutional operations.' },
  { name: 'Works & Infrastructure', description: 'Road, drainage and public facility planning and implementation.' },
  { name: 'Environmental Health', description: 'Community sanitation, environmental health awareness and public health support.' },
  { name: 'Education', description: 'Support for educational development and learning environments within the LCDA.' },
  { name: 'Health', description: 'Primary healthcare support and community health programmes.' },
  { name: 'Planning, Budget & Statistics', description: 'Development planning, budget coordination and institutional records.' },
];
