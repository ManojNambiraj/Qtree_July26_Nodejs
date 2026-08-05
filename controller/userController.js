const UserModel = require("../model/userModel");
const bcrypt = require("bcrypt");

const controller = {
  async createUser(req, res) {
    try {
      const { username, age, email, mobile, password } = req.body;

      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(password, salt);

      let existingData = await UserModel.findOne({ email: email });

      if (!existingData) {
        const createdData = await UserModel.insertOne({
          username,
          age,
          email,
          mobile,
          password: hashedPassword,
        });

        res
          .status(200)
          .json({ status: true, message: "User Created Successfully" });
      } else {
        res.status(409).json({ status: false, message: "User already exist" });
      }
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },

  async users(req, res) {
    try {
      const usersList = await UserModel.find();

      res.status(200).json({ status: true, data: usersList });
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },

  async user(req, res) {
    try {
      const { id } = req.params;

      const userData = await UserModel.findOne({ _id: id });

      if (!userData) {
        res.status(404).json({ status: false, message: "User not found" });
      } else {
        res.status(200).json({ status: true, data: userData });
      }
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },

  async updateUser(req, res) {
    try {
      const { id } = req.params;

      const userData = await UserModel.findOne({ _id: id });

      if (!userData) {
        res.status(404).json({ status: false, message: "User not found" });
      } else {
        const { username, age, email, mobile, password } = req.body;

        const updatedData = await UserModel.updateOne(
          { _id: id },
          { $set: { username, age, email, mobile, password } },
        );

        res.status(200).json({
          status: true,
          message: "User Updated Successfully",
          updatedData,
        });
      }
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },

  async deleteUser(req, res) {
    try {
      const { id } = req.params;

      const userData = await UserModel.findOne({ _id: id });

      if (!userData) {
        res.status(404).json({ status: false, message: "User not found" });
      } else {
        const deletedData = await UserModel.deleteOne({ _id: id });

        res
          .status(200)
          .json({ status: true, message: "User Deleted", deletedData });
      }
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },

  async loginUser(req, res) {
    try {
      const { email, password } = req.body;

      const existingUser = await UserModel.findOne({ email: email });

      if (existingUser.email === email) {
        const compare = await bcrypt.compare(password, existingUser.password);

        if(compare){
          res.status(200).json({status: true, message: "Login Successfull"})
        }else{
          res
            .status(401)
            .json({ status: false, message: "Incorrect Password" });
        }
        
      } else {
        res.status(404).json({ status: false, message: "Invalid User details" });
      }
    } catch (err) {
      res
        .status(500)
        .json({ status: false, message: "Something Went wrong", err });
    }
  },
};

module.exports = controller;
