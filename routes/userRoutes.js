// import the express
const express = require("express");

// create the router
const router = express.Router();

// import the controller
const userController = require("../controller/userController")

router.get("/users", userController.getAllUsers);
router.get("/users/:id", userController.getUserId);

router.post("/createUser", userController.createUser)
router.delete("/deleteUser/:id", userController.deleteUser);
router.patch("/patchUser/:id", userController.updateUser)

module.exports = router;
