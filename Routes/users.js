const express = require("express");
const router = express.Router();
const { body } = require("express-validator");
const userController = require("../Controllers/userController");
const fetchuser = require('../Middleware/authMiddleware');

// Route 1: Create a user using :POST "api/user/createuser"
router.post(
  "/createuser",
  [
    body("name", "Enter a valid name").isLength({ min: 4 }),
    body("password", "Enter minimum five characters").isLength({ min: 5 }),
    body("email", "Enter a valid email").isEmail(),
  ],
  userController.createUser
);

// Route 2: Authenticate a user using :POST "api/user/login"
router.post(
  "/login",
  [
    body("email", "Enter a valid email").isEmail(),
    body("password", "Password cannot be blank").exists(),
  ],
  userController.loginUser
);

// Route 3: Get logged-in user details using :POST "api/user/getuser"
router.post(
  "/getuser",
  fetchuser,
  userController.getUser
);

module.exports = router;
