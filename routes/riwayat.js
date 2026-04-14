const express = require("express");
const router = express.Router();
const riwayatController = require("../controllers/riwayat.controller");

router.get("/:id_karyawan", riwayatController.getByKaryawan);
router.post("/", riwayatController.create);

module.exports = router;
