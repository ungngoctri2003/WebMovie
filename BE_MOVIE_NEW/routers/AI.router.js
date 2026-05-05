const express = require("express");
const { sequelize } = require("../models");
const { QueryTypes } = require("sequelize");

const aiRouter = express.Router();

aiRouter.post("/query-database", async (req, res) => {
  const { question } = req.body;

  if (!question || typeof question !== "string" || question.trim() === "") {
    return res.status(400).json({ message: "Câu hỏi không hợp lệ." });
  }

  try {
    // Phân tích câu hỏi để xác định bảng và truy vấn
    let result;
    if (question.toLowerCase().includes("phim")) {
      result = await sequelize.query(
        `SELECT * FROM Films WHERE isActive = true LIMIT 10`,
        { type: QueryTypes.SELECT }
      );
    } else if (question.toLowerCase().includes("rạp")) {
      result = await sequelize.query(
        `SELECT * FROM Cinemas WHERE isActive = true LIMIT 10`,
        { type: QueryTypes.SELECT }
      );
    } else if (question.toLowerCase().includes("combo")) {
      result = await sequelize.query(
        `SELECT * FROM PopcornDrinks WHERE isActive = true LIMIT 10`,
        { type: QueryTypes.SELECT }
      );
    } else if (question.toLowerCase().includes("người dùng")) {
      result = await sequelize.query(
        `SELECT * FROM Users WHERE isActive = true LIMIT 10`,
        { type: QueryTypes.SELECT }
      );
    } else {
      return res.status(400).json({ message: "Không hiểu câu hỏi." });
    }

    res.status(200).json({ success: true, data: result });
  } catch (error) {
    console.error("Error querying database:", error);
    res.status(500).json({ message: "Lỗi khi truy vấn cơ sở dữ liệu." });
  }
});

module.exports = aiRouter;
