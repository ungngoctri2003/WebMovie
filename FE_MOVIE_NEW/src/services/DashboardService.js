import { baseServices } from "./baseServices";

export class DashboardService extends baseServices {
  constructor() {
    super();
  }

  // Fetch user statistics
  getUserStatistics = () => {
    return this.get(`/dashboard/users`);
  };

  // Fetch ticket revenue
  getTicketRevenue = (year, month) => {
    const query = month ? `?year=${year}&month=${month}` : `?year=${year}`;
    return this.get(`/dashboard/tickets/revenue${query}`);
  };

  // Fetch combo statistics
  getComboStatistics = (year, month) => {
    const query = month ? `?year=${year}&month=${month}` : `?year=${year}`;
    return this.get(`/dashboard/combos${query}`);
  };

  // Fetch feedback statistics
  getFeedbackStatistics = () => {
    return this.get(`/dashboard/feedbacks`);
  };

  // Fetch point transactions
  getPointTransactions = () => {
    return this.get(`/dashboard/points`);
  };

  // Fetch cinema statistics
  getCinemaStatistics = () => {
    return this.get(`/dashboard/cinemas`);
  };

  // Fetch top ticket-buying users
  getTopBuyingUsers = () => {
    return this.get(`/dashboard/cinemas/top-buying-ticket-users`);
  };

  // Fetch top combo-buying users
  getTopComboBuyers = () => {
    return this.get(`/dashboard/cinemas/top-buying-combo-users`);
  };
}

export const dashboardService = new DashboardService();
