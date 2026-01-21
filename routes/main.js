const express = require("express");
const { login, dashbord } = require("../controllers/main");
const router = express.Router();
const auth = require('../middleware/auth')

router.route("/dashbord").get(auth, dashbord);
router.route("/login").post(login);

module.exports = router;
