"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Reaction extends Model {
    static associate({ Users, Post }) {
      // Reaction belongs to a User
      this.belongsTo(Users, { foreignKey: "userId", as: "user" });

      // Reaction belongs to a Post
      this.belongsTo(Post, { foreignKey: "post_id", as: "post" });
    }
  }

  Reaction.init(
    {
      type: {
        type: DataTypes.STRING, // Like, Love, Haha, etc.
        allowNull: false,
      },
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
      modelName: "Reaction",
    }
  );

  return Reaction;
};
