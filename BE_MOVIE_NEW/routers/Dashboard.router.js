const express = require("express");
const dashboardRouter = express.Router();
const {
  getUserStatistics,
  getTicketRevenue,
  getComboStatistics,
  getFeedbackStatistics,
  getPointTransactions,
  getCinemaStatistics,
  getTopBuyingUsers,
  getTopComboBuyers,
} = require("../controllers/dashboard.controller");

dashboardRouter.get("/users", getUserStatistics);
dashboardRouter.get("/tickets/revenue", getTicketRevenue);
dashboardRouter.get("/combos", getComboStatistics);
dashboardRouter.get("/feedbacks", getFeedbackStatistics);
dashboardRouter.get("/points", getPointTransactions);
dashboardRouter.get("/cinemas", getCinemaStatistics);
dashboardRouter.get("/cinemas/top-buying-ticket-users", getTopBuyingUsers); //Success
dashboardRouter.get("/cinemas/top-buying-combo-users", getTopComboBuyers); //Success

module.exports = dashboardRouter;
