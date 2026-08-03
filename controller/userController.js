const UserModel = require("../model/userModel");

const controller = {
  async createUser(req, res) {
    try {
      const { username, age, email, mobile, password } = req.body;

      let existingData = await UserModel.findOne({ email: email });

      if (!existingData) {
        const createdData = await UserModel.insertOne({
          username,
          age,
          email,
          mobile,
          password,
        });

        res
          .status(200)
          .json({ status: true, message: "User Created Successfully" });
      }else{
        res.status(409).json({status: false, message: "User already exist"})
      }
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },

  async users(req, res){
    try{
      const usersList = await UserModel.find()

      res.status(200).json({ status: true, data: usersList });
    }catch(err){
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  }
};

module.exports = controller;
