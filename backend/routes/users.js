const express = require("express");
const router = express.Router();
const login = require('../controllers/login')

const {
  validateVerifyInit,
  validateCreateUser,
} = require("../validators/users");
const userController = require("../controllers/users");
const authValidator = require("../middlewares/auth");
const userinfo = require("../controllers/userinfo");


router.post(
  "/initiate/register",
  userController.initiateRegister
);

router.post("/", userController.create);
router.get("/userinfo", authValidator, userinfo);
router.post("/login",login)

module.exports = router;
