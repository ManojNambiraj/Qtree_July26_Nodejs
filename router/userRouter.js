const router = require("express").Router()
const userController = require("../controller/userController")

router.post("/create", userController.createUser);
router.get("/users", userController.users)

module.exports = router