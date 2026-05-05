const { QueryTypes } = require("sequelize/lib/sequelize");
const { Post, sequelize } = require("../models");

const create = async (req, res) => {
  const { file, body } = req;
  const { title, content, userId } = body;
  console.log("check body", req);
  try {
    if (file?.path) {
      const image_url = file.path.replace(/\\/g, "/");
      const newPost = await Post.create({ title, content, image_url, userId });
      res.status(201).send({
        message: "Tạo bài viết thành công",
        data: newPost,
      });
    } else {
      res.status(403).send("Bạn cần gửi ảnh lên để tạo bài viết");
    }
  } catch (error) {
    res.status(500).send(error);
  }
};

const getAll = async (req, res) => {
  try {
    // Truy vấn danh sách bài viết cùng với tên người dùng
    const posts = await sequelize.query(
      `SELECT
       p.*,
        u.userName
      FROM
        Posts p
      JOIN
        Users u ON p.userId = u.id;`, // Điều kiện JOIN chính xác
      { type: QueryTypes.SELECT }
    );

    // Trả về danh sách bài viết
    res.status(200).send(posts);
  } catch (error) {
    // Xử lý lỗi
    res.status(500).send(error);
  }
};

const getDetails = async (req, res) => {
  try {
    const { id } = req.params;
    const post = await Post.findByPk(id);
    if (post) {
      res.status(200).send(post);
    } else {
      res.status(404).send({ message: "Bài viết không tồn tại" });
    }
  } catch (error) {
    res.status(500).send(error);
  }
};

const deletePost = async (req, res) => {
  try {
    const post = req.details;
    await post.destroy();
    res.status(200).send({
      message: "Xóa bài viết thành công",
    });
  } catch (error) {
    res.status(500).send(error);
  }
};

const update = async (req, res) => {
  const { file, body } = req;
  const { title, content } = body;
  const { id } = req.params;
  try {
    const post = await Post.findByPk(id);
    if (post) {
      let image_url;
      if (file) {
        image_url = file.path.replace(/\\/g, "/");
      } else {
        image_url = post.image_url;
      }
      post.title = title;
      post.content = content;
      post.image_url = image_url;
      await post.save();
      res.status(200).send({
        message: "Cập nhật bài viết  thành công",
        data: post,
      });
    } else {
      res.status(404).send({ message: "Bài viết không tồn tại" });
    }
  } catch (error) {
    res.status(500).send(error);
  }
};

module.exports = {
  create,
  getAll,
  getDetails,
  deletePost,
  update,
};
