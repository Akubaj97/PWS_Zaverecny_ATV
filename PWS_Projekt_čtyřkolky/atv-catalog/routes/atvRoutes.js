const express       = require("express");
const router        = express.Router();
const ctrl          = require("../controllers/atvController");
const upload        = require("../middlewares/upload");

router.get("/",           ctrl.index);
router.get("/new",        ctrl.newForm);
router.post("/",          upload.single("obrazek"), ctrl.create);
router.get("/:id",        ctrl.show);
router.get("/:id/edit",   ctrl.editForm);
router.put("/:id",        upload.single("obrazek"), ctrl.update);
router.delete("/:id",     ctrl.destroy);

module.exports = router;
