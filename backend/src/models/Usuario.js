const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const validator = require("validator");

const Usuario = sequelize.define(
  "Usuario",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false,
      set(val) {
        this.setDataValue("nombre", val?.toString().trim());
      },
      validate: { notEmpty: true },
    },
    correo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: { msg: "El correo ya está en uso" },
      set(val) {
        this.setDataValue("correo", val?.toString().trim());
      },
      validate: {
        notEmpty: true,
        isEmail(value) {
          if (!validator.isEmail(value))
            throw new Error("Formato de email inválido");
        },
      },
    },
    ciudad: {
      type: DataTypes.STRING,
      allowNull: false,
      set(val) {
        this.setDataValue("ciudad", val?.toString().trim());
      },
      validate: { notEmpty: true },
    },
  },
  {
    tableName: "usuarios",
    timestamps: false,
  }
);

module.exports = Usuario;
