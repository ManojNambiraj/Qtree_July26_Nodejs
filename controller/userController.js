const UserModel = require("../model/userModel");

const controller = {
  async createuser(req, res) {
    const { name, age, email, mobile, password } = req.body;

    const createdData = await UserModel.insertOne({
      name,
      age,
      email,
      mobile,
      password,
    });

    res.json({ status: true, message: "User Created Successfully" });
  },
};

module.exports = controller;
