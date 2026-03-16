import { Router, type IRouter } from "express";
import healthRouter from "./health";
import mockSaveRouter from "./mockSave";

const router: IRouter = Router();

router.use(healthRouter);
router.use(mockSaveRouter);

export default router;
