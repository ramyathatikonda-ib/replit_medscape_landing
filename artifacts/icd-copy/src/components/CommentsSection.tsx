import { useState, useEffect } from "react";
import { DEBATE_CONTENT } from "@/lib/qnaConfig";
import { useToast } from "@/hooks/use-toast";

interface Comment {
  id: string;
  authorName: string;
  content: string;
  likes: number;
  timestamp: string;
  replies: Comment[];
}

export default function CommentsSection() {
  const [comments, setComments] = useState<Comment[]>([]);
  const [authorName, setAuthorName] = useState("");
  const [commentContent, setCommentContent] = useState("");
  const [replyContent, setReplyContent] = useState("");
  const [activeReplyId, setActiveReplyId] = useState<string | null>(null);
  const [likedComments, setLikedComments] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [sortBy, setSortBy] = useState<"newest" | "popular">("newest");
  const [currentPage, setCurrentPage] = useState(1);
  const commentsPerPage = 5;
  const { toast } = useToast();
  const baseUrl = import.meta.env.BASE_URL.replace(/\/$/, "");

  useEffect(() => {
    fetch(`${baseUrl}/api/comments/${DEBATE_CONTENT.debateId}`)
      .then((res) => res.json())
      .then((data) => setComments(data.comments || []))
      .catch(() => {});
  }, [baseUrl]);

  const handlePostComment = async () => {
    if (!commentContent.trim() || !authorName.trim()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${baseUrl}/api/comments/${DEBATE_CONTENT.debateId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorName: authorName.trim(), content: commentContent.trim(), parentId: null }),
      });
      const data = await res.json();
      if (data.success) {
        setComments((prev) => [data.comment, ...prev]);
        setCommentContent("");
        toast({ title: "Comment posted!", description: "Your comment has been successfully added to the discussion." });
      }
    } catch {
      toast({ title: "Error", description: "Failed to post comment.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePostReply = async (parentId: string) => {
    if (!replyContent.trim() || !authorName.trim()) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`${baseUrl}/api/comments/${DEBATE_CONTENT.debateId}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ authorName: authorName.trim(), content: replyContent.trim(), parentId }),
      });
      const data = await res.json();
      if (data.success) {
        setComments((prev) =>
          prev.map((c) =>
            c.id === parentId ? { ...c, replies: [...(c.replies || []), data.comment] } : c
          )
        );
        setReplyContent("");
        setActiveReplyId(null);
        toast({ title: "Reply posted!", description: "Your reply has been added." });
      }
    } catch {
      toast({ title: "Error", description: "Failed to post reply.", variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleLike = async (commentId: string) => {
    if (likedComments.has(commentId)) {
      toast({ title: "Already liked!", description: "You've already liked this comment." });
      return;
    }
    try {
      await fetch(`${baseUrl}/api/comments/${commentId}/like`, { method: "POST" });
      setComments((prev) =>
        prev.map((c) => (c.id === commentId ? { ...c, likes: c.likes + 1 } : c))
      );
      setLikedComments((prev) => new Set(prev).add(commentId));
      toast({ title: "Comment liked!", description: "Your like has been added to this comment." });
    } catch {}
  };

  const sortedComments = [...comments].sort((a, b) => {
    if (sortBy === "popular") return b.likes - a.likes;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  const totalPages = Math.ceil(sortedComments.length / commentsPerPage);
  const paginatedComments = sortedComments.slice(
    (currentPage - 1) * commentsPerPage,
    currentPage * commentsPerPage
  );

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  return (
    <section className="py-8 md:py-12 bg-white">
      <div className="max-w-2xl mx-auto px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 md:p-8">
          <h3
            className="text-2xl md:text-3xl font-bold text-[#1a1a1a] mb-6"
            style={{ fontFamily: "'EB Garamond', serif" }}
          >
            Discussion
          </h3>

          <div className="mb-6 space-y-3">
            <input
              type="text"
              placeholder="Your name"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00274E] text-sm"
            />
            <textarea
              placeholder="Share your thoughts on this debate..."
              value={commentContent}
              onChange={(e) => setCommentContent(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00274E] min-h-[100px] text-sm"
            />
            <button
              onClick={handlePostComment}
              disabled={isSubmitting || !commentContent.trim() || !authorName.trim()}
              className="px-6 py-2 bg-[#00274E] text-white font-medium rounded-lg hover:bg-[#003366] disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm"
            >
              {isSubmitting ? "Posting..." : "Post Comment"}
            </button>
          </div>

          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-500">{comments.length} comments</span>
            <div className="flex space-x-2">
              <button
                onClick={() => setSortBy("newest")}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  sortBy === "newest" ? "bg-[#00274E] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Newest
              </button>
              <button
                onClick={() => setSortBy("popular")}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  sortBy === "popular" ? "bg-[#00274E] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                Popular
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {paginatedComments.map((comment) => (
              <div key={comment.id} className="border-b border-gray-100 pb-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 h-8 w-8 rounded-full bg-gray-300 flex items-center justify-center">
                    <span className="text-sm font-medium text-gray-700">
                      {comment.authorName.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium text-gray-900 text-sm">{comment.authorName}</span>
                      <span className="text-gray-500 text-xs">{formatDate(comment.timestamp)}</span>
                    </div>
                    <p className="mt-1 text-gray-800 text-sm">{comment.content}</p>
                    <div className="flex items-center space-x-4 mt-2">
                      <button
                        onClick={() => handleLike(comment.id)}
                        className={`flex items-center space-x-1 text-xs transition-colors ${
                          likedComments.has(comment.id) ? "text-blue-500" : "text-gray-500 hover:text-blue-500"
                        }`}
                      >
                        <svg className="w-4 h-4" fill={likedComments.has(comment.id) ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                        </svg>
                        <span>{comment.likes}</span>
                      </button>
                      <button
                        onClick={() => setActiveReplyId(activeReplyId === comment.id ? null : comment.id)}
                        className="flex items-center space-x-1 text-gray-500 hover:text-blue-500 transition-colors text-xs"
                      >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                        </svg>
                        <span>Reply</span>
                      </button>
                    </div>

                    {activeReplyId === comment.id && (
                      <div className="mt-3 ml-2 space-y-2">
                        <textarea
                          placeholder="Write a reply..."
                          value={replyContent}
                          onChange={(e) => setReplyContent(e.target.value)}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#00274E] min-h-[60px] text-sm"
                        />
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handlePostReply(comment.id)}
                            disabled={isSubmitting}
                            className="px-4 py-1.5 bg-[#00274E] text-white text-xs font-medium rounded-lg hover:bg-[#003366] disabled:opacity-50"
                          >
                            {isSubmitting ? "Posting..." : "Post Reply"}
                          </button>
                          <button
                            onClick={() => { setActiveReplyId(null); setReplyContent(""); }}
                            className="px-4 py-1.5 border border-gray-300 text-gray-600 text-xs rounded-lg hover:bg-gray-50"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    )}

                    {comment.replies && comment.replies.length > 0 && (
                      <div className="mt-3 ml-4 space-y-3 border-l-2 border-gray-100 pl-4">
                        {comment.replies.map((reply) => (
                          <div key={reply.id}>
                            <div className="flex items-center space-x-2">
                              <div className="flex-shrink-0 h-6 w-6 rounded-full bg-gray-200 flex items-center justify-center">
                                <span className="text-xs font-medium text-gray-600">
                                  {reply.authorName.charAt(0).toUpperCase()}
                                </span>
                              </div>
                              <span className="font-medium text-gray-900 text-xs">{reply.authorName}</span>
                              <span className="text-gray-500 text-xs">{formatDate(reply.timestamp)}</span>
                            </div>
                            <p className="mt-1 text-gray-700 text-sm ml-8">{reply.content}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="flex justify-center mt-6 space-x-2">
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-full text-sm transition-colors ${
                    currentPage === i + 1 ? "bg-[#00274E] text-white" : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
