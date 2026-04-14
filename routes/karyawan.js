const express = require("express");
const router = express.Router();
const karyawanController = require("../controllers/karyawan.controller");

router.get("/", karyawanController.getAll);
router.post("/", karyawanController.create);
router.put("/:id", karyawanController.update);
router.delete("/:id", karyawanController.remove);

module.exports = router;
