// src/services/api.js
// Simple mock API service returning data from the local mock files.
import { mockTickets } from '../mocks/tickets.js';
import { mockUsers } from '../mocks/users.js';
import { mockNotifications } from '../mocks/notifications.js';
import { mockReports } from '../mocks/reports.js';

export const getTickets = async () => {
  // Simulate async delay
  await new Promise((res) => setTimeout(res, 100));
  return mockTickets;
};

export const getTicketById = async (id) => {
  await new Promise((res) => setTimeout(res, 100));
  const tickets = await getTickets();
  return tickets.find(t => t.id === Number(id));
};

export const createTicket = async (ticket) => {
  await new Promise((res) => setTimeout(res, 100));
  mockTickets.push({ id: Date.now(), ...ticket });
  return { success: true };
};

export const getUsers = async () => {
  await new Promise((res) => setTimeout(res, 100));
  return mockUsers;
};

export const getNotifications = async () => {
  await new Promise((res) => setTimeout(res, 100));
  return mockNotifications;
};

export const getReports = async () => {
  await new Promise((res) => setTimeout(res, 100));
  return mockReports;
};
