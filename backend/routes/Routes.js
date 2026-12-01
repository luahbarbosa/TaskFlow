const router = require("express").Router();
const userRouters = require("./UserRoutes");

router.use("/", userRouters);

module.exports = router;