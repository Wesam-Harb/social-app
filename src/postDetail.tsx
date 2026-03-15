import { useParams } from "react-router";
import { useState, useEffect } from "react";
import Post from "./post";
import { PostData, Comment } from "./types/postType";
import { usePosts } from "./usePosts";
import { useAuth } from "./useAuth";
import Avatar from "./avatar";
import { Link } from "react-router";
import { Typography } from "@mui/material";
import Navbar from "./Navbar";
import { SkeletonPostCard } from "./Skeleton";
export default function PostDetail() {
  const { postId } = useParams(); // Get ID from URL
  const [post, setPost] = useState<PostData | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [commentBody, setCommentBody] = useState("");
  const [refetchTrigger, setRefetchTrigger] = useState(0); // Trigger re-fetch when comment is added
  const { deletePost, editPost, addComment, isCommentLoading } = usePosts();
  const { user, logout } = useAuth();
  useEffect(() => {
    const fetchPostData = async () => {
      try {
        const resp = await fetch(
          `https://tarmeezacademy.com/api/v1/posts/${postId}`,
        );
        const result = await resp.json();
        setPost(result.data);
        setComments(result.data.comments || []);
      } catch (error) {
        console.error("Error fetching post:", error);
      }
    };
    fetchPostData();
  }, [postId, refetchTrigger]); // Re-fetch if postId changes or when a new comment is added

  const currentUser = {
    name: window.localStorage.getItem("name") || "User",
    profile_image: window.localStorage.getItem("profile_image") || "",
  };

  return (
    <div>
      <Navbar user={user} onLogout={logout} />

      <div className=" bg-main-bg p-4 min-h-dvh">
        <div className=" p-4">
          {post ? (
            <Post
              post={post}
              onDelete={() => deletePost(post.id)}
              onEditClick={() => editPost}
            />
          ) : (
            <SkeletonPostCard />
          )}
        </div>

        {/* Comment Section Wrapper */}
        <div className="w-2/3 mx-auto mt-6 space-y-6">
          {/* Comment Input */}
          <div className="w-full mt-4">
            <div className="flex items-center gap-3">
              <Avatar
                src={currentUser.profile_image}
                name={currentUser.name}
                size="w-8 h-8"
              />

              <div className="w-full flex-1">
                <div className="dark:bg-post-bg bg-gray-200 rounded-2xl px-4 py-2 focus-within:ring-2 focus-within:ring-[#1976D2] transition">
                  <textarea
                    value={commentBody}
                    onChange={(e) => setCommentBody(e.target.value)}
                    placeholder="Write a comment..."
                    className="w-full bg-transparent resize-none outline-none text-sm text-secondary-text"
                    rows={2}
                  />
                </div>
              </div>

              {/* Button appears when typing */}
              <div className="flex justify-end mt-2">
                <button
                  disabled={commentBody.trim() === "" || isCommentLoading}
                  className="shadow-none normal-case disabled:bg-gray-500 px-4 py-1 rounded-md bg-main-text text-white"
                  onClick={async () => {
                    await addComment(Number(postId), commentBody);
                    setCommentBody("");
                    setRefetchTrigger((prev) => prev + 1); // Trigger re-fetch to show new comment
                  }}
                >
                  POST
                </button>
              </div>
            </div>
          </div>

          {/* Comments List */}
          {post && (
            <div className="space-y-4">
              {[...comments].reverse().map((comment) => (
                <div
                  key={comment.id}
                  className="p-4 border dark:border-0 rounded-lg shadow-sm bg-post-bg"
                >
                  <Link
                    to={`/profile/${post.author.id}`}
                    className="flex items-center gap-2 w-fit"
                  >
                    <div className="flex gap-3">
                      <Avatar
                        src={comment.author.profile_image}
                        name={comment.author.name}
                        size="w-8 h-8"
                      />

                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <Typography
                            variant="subtitle2"
                            fontWeight="bold"
                            className="text-secondary-text"
                          >
                            {comment.author.name}
                          </Typography>
                          <Typography
                            variant="caption"
                            className="text-gray-500"
                          >
                            @{comment.author.username}
                          </Typography>
                        </div>
                      </div>
                    </div>
                  </Link>
                  <Typography
                    variant="body2"
                    className="mt-1 text-gray-700 dark:text-secondary-text"
                  >
                    {comment.body}
                  </Typography>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
