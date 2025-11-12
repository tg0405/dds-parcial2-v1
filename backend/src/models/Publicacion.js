const { DataTypes } = require("sequelize");
const sequelize = require("../db");
const Usuario = require("./Usuario");

const Publicacion = sequelize.define(
  "Publicacion",
  {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    titulo: {
      type: DataTypes.STRING,
      allowNull: false,
      set(val) {
        this.setDataValue("titulo", val?.toString().trim());
      },
      validate: { notEmpty: true },
    },
    cuerpo: {
      type: DataTypes.TEXT,
      allowNull: false,
      set(val) {
        this.setDataValue("cuerpo", val?.toString().trim());
      },
      validate: { notEmpty: true },
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: "usuarios", key: "id" },
    },
  },
  {
    tableName: "publicaciones",
    timestamps: false,
  }
);

Publicacion.belongsTo(Usuario, { foreignKey: "usuarioId", as: "usuario" });

module.exports = Publicacion;
