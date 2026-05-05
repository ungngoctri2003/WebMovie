"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Share extends Model {
    static associate({ Users, Post }) {
      // Share belongs to a User
      this.belongsTo(Users, { foreignKey: "userId", as: "user" });

      // Share belongs to a Post
      this.belongsTo(Post, { foreignKey: "post_id", as: "post" });
    }
  }

  Share.init(
    {
      userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "users",
          key: "id",
        },
        onDelete: "CASCADE",
      },
      post_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
          model: "posts",
          key: "id",
        },
        onDelete: "CASCADE",
      },
    },
    {
      sequelize,
      modelName: "Share",
    }
  );

  return Share;
};
