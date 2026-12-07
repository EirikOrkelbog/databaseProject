module.exports = (sequelize, Sequelize) => {
  const Reservation = sequelize.define(
    "Reservation",
    {
      startDate: Sequelize.DATE,
      endDate: Sequelize.DATE,
    },
    {
      timestamps: false,
    },
  );
  return Reservation;
};
