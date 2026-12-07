module.exports = (sequelize, Sequelize) => {
  const Room = sequelize.define(
    "Room",
    {
      capacity: Sequelize.INTEGER,
      pricePerDay: Sequelize.DECIMAL(10, 2),
    },
    {
      timestamps: false,
    },
  );
  Room.associate = function (models) {
    Room.belongsTo(models.Hotel);
    Room.belongsToMany(models.User, { through: models.Reservation });
  };
  return Room;
};
