const express = require("express");
const {
  createmaid,
  getallmaids,
  getbyid,
  updatemaid,
  deletemaid,
} = require("../controller/maidcontroller");
const auth = require("../controller/auth.controller");
const router = express.Router();
router.post("/maids", auth.protect, createmaid);
router.get("/maids", auth.protect, auth.adminOnly, getallmaids);
router.get("/maids/:id", auth.protect, auth.adminOnly, getbyid);
router.put("/maids/:id", auth.protect, auth.adminOnly, updatemaid);
router.delete("/maids/:id", auth.protect, auth.adminOnly, deletemaid);
module.exports = router;
