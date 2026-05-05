const {
  Users,
  GroupCinemas,
  Cinemas,
  Transactions,
  Feedback,
  sequelize,
} = require("../models");
const { QueryTypes } = require("sequelize");
const getUserStatistics = async (req, res) => {
  try {
    const totalUsers = await Users.count();
    const activeUsers = await Users.count({ where: { isActive: true } });
    const blockedUsers = await Users.count({ where: { isBlock: true } });

    res.status(200).json({
      totalUsers,
      activeUsers,
      blockedUsers,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching user statistics", error });
  }
};

const getTicketRevenue = async (req, res) => {
  const { year, month } = req.query;
  try {
    const query = `
        SELECT 
          SUM(price) AS totalRevenue,
          COUNT(id) AS totalTicketsSold
        FROM tickets 
        WHERE YEAR(createdAt) = :year
        ${month ? "AND MONTH(createdAt) = :month" : ""}
      `;
    const replacements = { year, ...(month && { month }) };
    const result = await sequelize.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    res.status(200).json({
      totalRevenue: result[0].totalRevenue || 0,
      totalTicketsSold: result[0].totalTicketsSold || 0,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching ticket revenue", error });
  }
};
const getComboStatistics = async (req, res) => {
  const { year, month } = req.query;
  try {
    const query = `
        SELECT 
          SUM(quantity) AS totalCombosSold,
          SUM(price) AS totalRevenue
        FROM combos 
        WHERE YEAR(createdAt) = :year
        ${month ? "AND MONTH(createdAt) = :month" : ""}
      `;
    const replacements = { year, ...(month && { month }) };
    const result = await sequelize.query(query, {
      replacements,
      type: QueryTypes.SELECT,
    });

    res.status(200).json({
      totalCombosSold: result[0].totalCombosSold || 0,
      totalRevenue: result[0].totalRevenue || 0,
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching combo statistics", error });
  }
};
const getFeedbackStatistics = async (req, res) => {
  try {
    const totalFeedbacks = await Feedback.count();

    res.status(200).json({
      totalFeedbacks,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching feedback statistics", error });
  }
};

const getPointTransactions = async (req, res) => {
  try {
    const pointsAdded = await Transactions.sum("pointsAdded");
    const pointsUsed = await Transactions.sum("pointsUsed");

    res.status(200).json({
      pointsAdded: pointsAdded || 0,
      pointsUsed: pointsUsed || 0,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching point transactions", error });
  }
};

const getCinemaStatistics = async (req, res) => {
  try {
    const totalGroupCinemas = await GroupCinemas.count({
      where: { isActive: true },
    });
    const totalCinemas = await Cinemas.count({ where: { isActive: true } });

    res.status(200).json({
      totalGroupCinemas,
      totalCinemas,
    });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error fetching cinema statistics", error });
  }
};
const getTopBuyingUsers = async (req, res) => {
  try {
    const query = `
      SELECT 
        u.userName AS userName,
        u.email AS email,
        COUNT(t.id) AS totalTicketsBought
      FROM tickets t
      JOIN users u ON t.userId = u.id
      GROUP BY u.id, u.userName, u.email
      ORDER BY totalTicketsBought DESC
      LIMIT 5
    `;
    const result = await sequelize.query(query, { type: QueryTypes.SELECT });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching top buying users", error });
  }
};
const getTopComboBuyers = async (req, res) => {
  try {
    const query = `
      SELECT 
        u.userName AS userName,
        u.email AS email,
        SUM(c.quantity) AS totalCombosBought
      FROM combos c
      JOIN users u ON c.idUser = u.id
      GROUP BY u.id, u.userName, u.email
      ORDER BY totalCombosBought DESC
      LIMIT 5
    `;
    const result = await sequelize.query(query, { type: QueryTypes.SELECT });

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({ message: "Error fetching top combo buyers", error });
  }
};
module.exports = {
  getUserStatistics,
  getTicketRevenue,
  getPointTransactions,
  getFeedbackStatistics,
  getCinemaStatistics,
  getComboStatistics,
  getTopBuyingUsers,
  getTopComboBuyers,
};
