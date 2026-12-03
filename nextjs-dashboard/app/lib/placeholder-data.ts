export const customers = [
  {
    id: 'b6e2d4d0-4085-4f85-9870-b1a97cf818a2',
    name: 'Alex Morgan',
    email: 'alex.morgan@example.test',
    image_url: '/customers/amy-burns.png',
  },
  {
    id: 'fc6d7f63-916b-4c64-b331-239c34d1b894',
    name: 'Jordan Lee',
    email: 'jordan.lee@example.test',
    image_url: '/customers/lee-robinson.png',
  },
  {
    id: '7c9a34a4-6fb9-443a-bf81-6ef4809b4c37',
    name: 'Samira Patel',
    email: 'samira.patel@example.test',
    image_url: '/customers/delba-de-oliveira.png',
  },
  {
    id: 'a90b56e7-5e95-447f-8956-45830aa214d5',
    name: 'Taylor Quinn',
    email: 'taylor.quinn@example.test',
    image_url: '/customers/michael-novotny.png',
  },
];

export const invoices = [
  {
    id: '36a06cb0-41f0-4b13-9ed1-12725a0c4f13',
    customer_id: customers[0].id,
    amount: 666,
    status: 'paid',
    date: '2026-01-15',
  },
  {
    id: 'dc8a1f92-600c-4c0f-b875-7b6ac1f71f23',
    customer_id: customers[1].id,
    amount: 1250,
    status: 'pending',
    date: '2026-02-02',
  },
  {
    id: '1328f712-5f8d-4c30-a1d4-0b372ec9a219',
    customer_id: customers[2].id,
    amount: 3450,
    status: 'paid',
    date: '2026-03-19',
  },
  {
    id: 'a0fd7996-e48c-4a43-92a5-9cc49864fd10',
    customer_id: customers[3].id,
    amount: 890,
    status: 'pending',
    date: '2026-04-04',
  },
];

export const revenue = [
  { month: 'Jan', revenue: 1200 },
  { month: 'Feb', revenue: 1850 },
  { month: 'Mar', revenue: 2400 },
  { month: 'Apr', revenue: 1600 },
];

export const users = [
  {
    id: '9a8f4c10-7844-44d0-b86c-fdbb30f64b50',
    name: 'Dashboard Demo',
    email: 'demo@example.test',
    password: 'demo-password-change-me',
  },
];
