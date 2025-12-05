const Employee = require("../models/employee");
const { Op } = require("sequelize");
const router = require("express").Router();

router
  .route("/employees")
  .get(async (req, res) => {
    const { name } = req.query;

    const where = {};
    if (name) {
      where.firstName = { [Op.substring]: name }; 
    }

    try {
      const employees = await Employee.findAll({
        where: Object.keys(where).length ? where : undefined,
      });
      return res.status(200).json(employees);
    } catch (err) {
      return res.status(500).json(err);
    }
  })
  .post(async (req, res) => {
    try {
      const newEmployee = await Employee.create(req.body);
      return res.status(200).json(newEmployee);
    } catch (err) {
      return res.status(500).json(err);
    }
  });

module.exports = router;
