const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Publicacion = require("./Publicacion");

const Comentario = sequelize.define(
  "Comentario",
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
      set(val) {
        this.setDataValue("correo", val?.toString().trim());
      },
      validate: {
        notEmpty: true,
        isEmail(value) {
          const v = require("validator");
          if (!v.isEmail(value)) throw new Error("Formato de email inválido");
        },
      },
    },
    cuerpo: {
      type: DataTypes.TEXT,
      allowNull: false,
      set(val) {
        this.setDataValue("cuerpo", val?.toString().trim());
      },
      validate: { notEmpty: true },
    },
    publicacionId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "publicaciones", key: "id" },
    },
  },
  {
    tableName: "comentarios",
    timestamps: false,
  }
);

Comentario.belongsTo(Publicacion, {
  foreignKey: "publicacionId",
  as: "publicacion",
});

module.exports = Comentario;
