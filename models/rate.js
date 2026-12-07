module.exports = (sequelize, Sequelize) => {
  const Rate = sequelize.define(
    "Rate",
    {
      value: {
        type: Sequelize.INTEGER,
        validate: {
          min: 1,
          max: 5,
        },
      },
    },
    {
      timestamps: false,
      allowNull: false,
    },
  );
  return Rate;
};
