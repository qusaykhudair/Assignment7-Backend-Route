import { DataTypes } from "sequelize";
import sequelize from "../../connection.js";

const role = {
  user: "user",
  admin: "admin",
};

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },

    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        len: [7, 100],
      },
    },

    role: {
      type: DataTypes.ENUM(...Object.values(role)),
      defaultValue: role.user,
    },
  },
  {
    timestamps: true,
    hooks: {
      beforeCreate(user) {
        if (user.name.length <= 2) {
          throw new Error("Name must be longer than 2 characters");
        }
      },
    },
  }
);

export default User;
