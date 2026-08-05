const router = require("express").Router()
const userController = require("../controller/userController")

router.post("/create", userController.createUser);
router.get("/users", userController.users)
router.get("/userdata/:id", userController.user)
router.put("/edit/:id", userController.updateUser)
router.delete("/delete/:id", userController.deleteUser)
router.post("/login", userController.loginUser)

module.exports = router