// src/mocks/users.js
export const mockUsers = [
  { id: 1, name: 'Super Admin', role: 'superadmin' },
  { id: 2, name: 'Admin Manager', role: 'admin' },
  { id: 3, name: 'Support Agent', role: 'agent' },
  { id: 4, name: 'John Doe', role: 'customer' },
];

// src/mocks/tickets.js
export const mockTickets = [
  { id: 101, title: 'Login Issue', status: 'Open', priority: 'High', assignee: 'Support Agent' },
  { id: 102, title: 'Payment Failure', status: 'In Progress', priority: 'Medium', assignee: 'Support Agent' },
  { id: 103, title: 'Feature Request', status: 'Closed', priority: 'Low', assignee: 'Admin Manager' },
];

// src/mocks/notifications.js
export const mockNotifications = [
  { id: 1, message: 'New ticket #101 created', type: 'info' },
  { id: 2, message: 'Ticket #102 assigned to you', type: 'warning' },
];

// src/mocks/reports.js
export const mockReports = [
  { id: 1, title: 'Tickets per Status', data: { Open: 5, 'In Progress': 3, Closed: 12 } },
  { id: 2, title: 'Average Resolution Time', data: { value: '4h 32m' } },
];
