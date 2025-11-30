const express = require("express");
const router = express.Router();
const gc = require("../controllers/groupCartController");
const verifyToken = require("../middleware/authMiddleware");

router.post("/create", verifyToken, gc.createGroup);
router.post("/join", verifyToken, gc.joinGroup);
router.post("/:groupId/add-item", verifyToken, gc.addItem);
router.get("/:groupId", verifyToken, gc.getGroupCart);

module.exports = router;
