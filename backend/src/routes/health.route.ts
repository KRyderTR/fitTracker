import { Router } from "express";
import { healthCheck } from "../controllers/health.cotroller";

const router = Router();

router.get("/", healthCheck);

export default router;