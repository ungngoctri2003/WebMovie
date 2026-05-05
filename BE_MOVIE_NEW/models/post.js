"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Post extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate({ Users, Comment, Reaction, Share }) {
      // Post belongs to a User
      this.belongsTo(Users, { foreignKey: "userId", as: "user" });

      // One Post has many Comments
      this.hasMany(Comment, {
        foreignKey: "post_id",
        as: "comments",
        onDelete: "CASCADE",
      });

      // One Post has many Reactions
      this.hasMany(Reaction, {
        foreignKey: "post_id",
        as: "reactions",
        onDelete: "CASCADE",
      });

      // One Post has many Shares
      this.hasMany(Share, {
        foreignKey: "post_id",
        as: "shares",
        onDelete: "CASCADE",
      });
    }
  }

  Post.init(
    {
      title: DataTypes.STRING,
      content: DataTypes.TEXT,
      image_url: DataTypes.STRING,
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
    },
    {
      sequelize,
      modelName: "Post",
    }
  );
  return Post;
};
