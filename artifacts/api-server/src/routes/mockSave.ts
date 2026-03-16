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

router.post("/comments/:debateId", (req, res) => {
  const { debateId } = req.params;
  const { authorName, content, parentId } = req.body;
  res.json({
    success: true,
    comment: {
      id: `comment-${Date.now()}`,
      debateId,
      authorName,
      content,
      parentId: parentId || null,
      likes: 0,
      replies: [],
      timestamp: new Date().toISOString()
    }
  });
});

router.get("/comments/:debateId", (_req, res) => {
  res.json({
    comments: [
      {
        id: "comment-1",
        authorName: "Dr. Smith",
        content: "This is a critical debate that impacts how we approach asymptomatic patients. The EARLY TAVR data is compelling but we need longer-term follow-up.",
        likes: 12,
        timestamp: "2025-02-15T10:30:00Z",
        replies: [
          {
            id: "comment-2",
            authorName: "Dr. Johnson",
            content: "Agreed. The 5-year data will be crucial for informing guidelines.",
            likes: 5,
            timestamp: "2025-02-15T11:45:00Z",
            replies: []
          }
        ]
      },
      {
        id: "comment-3",
        authorName: "Dr. Patel",
        content: "We should not forget the valve durability concerns, especially for younger patients who may need reintervention.",
        likes: 8,
        timestamp: "2025-02-16T09:15:00Z",
        replies: []
      }
    ]
  });
});

router.post("/comments/:commentId/like", (req, res) => {
  res.json({ success: true, likes: 1 });
});

export default router;
