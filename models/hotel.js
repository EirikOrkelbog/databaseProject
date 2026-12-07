module.exports = (sequelize, Sequelize) => {
  const Hotel = sequelize.define(
    "Hotel",
    {
      name: Sequelize.STRING,
      location: Sequelize.STRING,
    },
    {
      timestamps: false,
    },
  );
  Hotel.associate = function (models) {
    Hotel.hasMany(models.Room);
    Hotel.belongsToMany(models.User, { through: models.Rate });
  };
  return Hotel;
};
