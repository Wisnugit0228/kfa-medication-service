import { Router } from "express";
import { getKfaByNameController } from "../controllers/kfaController.js";

const router = Router();

router.get("/", (req, res) => {
    res.send("Hello World!");
});
router.get("/kfamedication/:keyword", getKfaByNameController)

export default router;