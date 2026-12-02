/* DEV ONLY (localhost + ?data=…): datasets for stress-testing the UI. Never active on the deployed site. */
const venues = [
  { id: 'main-arena', name: 'Main Arena', notes: 'NABC 2027 main stage.' },
  { id: 'north-hall', name: 'North Hall', notes: '' },
  { id: 'expo-halls', name: 'Exhibition Halls (1–6)', notes: 'Six halls on the lower level.' },
  { id: 'outdoor', name: 'Outdoor / Tent Area', notes: '' },
  { id: 'all', name: 'Whole Venue', notes: '' },
];
const D = { setup: '2027-07-01', d1: '2027-07-02', d2: '2027-07-03', d3: '2027-07-04', teardown: '2027-07-05' };
const T = (n, o) => ({ id: 't' + n, title: 'Task', description: '', day: 'setup', startDate: D.setup, startTime: '09:00', eta: D.setup + 'T11:00', venue: 'all', category: 'Venue', priority: 'medium', status: 'todo', leadName: '', leadEmail: '', leadPhone: '', team: [], notes: '', reminderHours: [], ...o });

const demo = {
  venues, milestones: [
    { id: 'm1', day: 'setup', time: '07:00', label: 'Venue setup starts', venue: 'all', category: 'Venue' },
    { id: 'm2', day: 'setup', time: '10:00', label: 'AV crew starts', venue: 'main-arena', category: 'AV' },
  ],
  tasks: [
    T(1, { title: 'Stage and LED wall install', category: 'AV', venue: 'main-arena', startTime: '10:00', eta: D.setup + 'T17:00', leadName: 'Jane Doe', leadEmail: 'jane@example.com', leadPhone: '+1 408 555 0100', status: 'in_progress', priority: 'high' }),
    T(2, { title: 'Erect tents', category: 'Tent', venue: 'outdoor', startTime: '08:00', eta: D.setup + 'T14:00', leadName: 'Ravi Kumar', leadEmail: 'ravi@example.com', leadPhone: '+1 650 555 0101' }),
    T(3, { title: 'Registration opens', day: 'd1', startDate: D.d1, category: 'Registration', startTime: '08:00', eta: D.d1 + 'T08:30', leadName: 'Mina Das', leadEmail: 'mina@example.com', status: 'done' }),
  ],
};

const longName = 'Aleksandra Wiśniewska-Kowalczyk-Montgomery III';
const longEmail = 'bartholomew.fitzgerald@northwind-industries-holdings.example.com';
const worst = {
  venues: [...venues, { id: 'long', name: 'Exhibition Hall Annex B — Overflow Parking & Shuttle Staging Area (North Lot)', notes: 'x'.repeat(0) }],
  milestones: [
    { id: 'm1', day: 'setup', time: '07:00', label: 'Venue setup starts — loading dock opens for all contractors, caterers, AV crews and the tent company, badge check required at Gate 3', venue: 'long', category: 'Venue' },
    { id: 'm2', day: 'setup', time: '23:59', label: 'AV', venue: 'all', category: 'Audio/Visual & Lighting Production' },
  ],
  tasks: [
    T(1, { title: 'Install and calibrate the full main-stage LED wall, truss, line-array speakers, monitor wedges, lighting rig and backup generators before the 6 PM walkthrough', description: 'Coordinate with the venue electrician. <b>Bold?</b> & "quotes" <script>alert(1)</script>', category: 'Audio/Visual & Lighting Production', venue: 'long', priority: 'high', status: 'blocked', leadName: longName, leadEmail: longEmail, leadPhone: '+91 (0)33 2222 3333 ext. 4567', team: Array.from({ length: 14 }, (_, i) => ({ name: 'Member ' + (i + 1) + ' ' + 'Longsurname'.repeat(2), email: 'member' + (i + 1) + '@' + 'subdomain.'.repeat(3) + 'example.com', phone: '555' })), notes: 'N'.repeat(300) }),
    T(2, { title: 'অনুষ্ঠান শুরুর আগে মঞ্চ সাজানো ও শব্দ পরীক্ষা', category: 'Program', leadName: 'অনিন্দিতা মুখোপাধ্যায়', leadEmail: 'anindita@example.com', leadPhone: '+880 1711-123456', status: 'in_progress' }),
    T(3, { title: 'Jo', leadName: 'J', leadEmail: 'j@x.io', category: 'Tent', venue: 'outdoor' }),
    T(4, { title: '🎪 Tent 🔥 + 🎤 Sound check 😅', leadName: '🎉', leadEmail: 'party@example.com', category: 'AV' }),
    T(5, { title: 'No lead, no team, no notes', leadName: '', leadEmail: '', leadPhone: '' }),
    T(6, { title: 'Overdue task with 1 team member', startDate: D.setup, eta: D.setup + 'T09:30', leadName: 'Madeleine', leadEmail: 'm@example.com', team: [{ name: 'Only One', email: '', phone: '' }] }),
    T(7, { title: 'Done task with a very long title that should be struck through and still readable on a narrow phone screen', status: 'done', leadName: 'Zoë Müller-Šimůnek', leadEmail: 'zoe@example.com' }),
    T(8, { title: 'Multi-day: overnight security', startDate: D.d1, day: 'd1', startTime: '22:00', eta: D.d2 + 'T06:00', category: 'Security', leadName: 'Night Shift Supervisor', leadEmail: 'security@example.com' }),
    T(9, { title: 'Unbreakable value: ' + 'A'.repeat(60), category: 'Volunteers', leadName: 'Z'.repeat(40), leadEmail: 'z'.repeat(50) + '@example.com' }),
  ],
};
const one = { venues, milestones: [], tasks: [worst.tasks[2]] };
const empty = { venues, milestones: [], tasks: [] };
const huge = { venues, milestones: worst.milestones, tasks: Array.from({ length: 1000 }, (_, i) => T(i, { title: 'Task #' + i + ' — ' + ['Load in', 'Sound check', 'Signage', 'Catering', 'Cleanup'][i % 5], day: ['setup', 'd1', 'd2', 'd3', 'teardown'][i % 5], startDate: Object.values(D)[i % 5], category: ['AV', 'Tent', 'Venue', 'Expo', 'Food'][i % 5], leadName: 'Lead ' + i, leadEmail: 'lead' + i + '@example.com', status: ['todo', 'in_progress', 'blocked', 'done'][i % 4] })) };

export const sets = { demo, worst, one, empty, huge };
export function mountToggle(current) {
  const bar = document.createElement('div');
  bar.id = 'devbar';
  bar.innerHTML = Object.keys(sets).map((k) => `<a href="?data=${k}" class="${k === current ? 'on' : ''}">${k}</a>`).join('');
  document.body.appendChild(bar);
}
