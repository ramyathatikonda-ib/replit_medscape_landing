import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import mockSaveRouter from "./mockSave.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use(mockSaveRouter);

export default router;
