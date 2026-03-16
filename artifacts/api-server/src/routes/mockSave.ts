import { Router, type IRouter } from "express";

const router: IRouter = Router();

router.post("/mock-save", (_req, res) => {
  res.json({ success: true, message: "Response saved (mock)" });
});

router.post("/poll/:debateId/vote", (req, res) => {
  const { debateId } = req.params;
  const { response } = req.body;
  res.json({ success: true, debateId, response, message: "Vote recorded (mock)" });
});

router.get("/poll/:debateId/stats", (_req, res) => {
  res.json({
    total: 150,
    counts: {
      yes_tavr_savr: 65,
      yes_savr_favored: 45,
      no_surveillance: 40
    }
  });
});

export default router;
