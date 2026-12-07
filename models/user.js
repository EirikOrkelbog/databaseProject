module.exports = (sequelize, Sequelize) => {
  const User = sequelize.define(
    "User",
    {
      firstName: Sequelize.STRING,
      lastName: Sequelize.STRING,
    },
    {
      timestamps: false,
    },
  );
  User.associate = function (models) {
    User.belongsToMany(models.Hotel, { through: models.Rate });
    User.belongsToMany(models.Room, { through: models.Reservation });
  };
  return User;
};
