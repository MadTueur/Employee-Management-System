const express = require("express");
const router = express.Router();
const jabatanController = require("../controllers/jabatan.controller");

router.get("/", jabatanController.getAll);
router.post("/", jabatanController.create);
router.put("/:id", jabatanController.update);
router.delete("/:id", jabatanController.remove);

module.exports = router;
