import { usePosts } from "./usePosts";
import { useAuth } from "./useAuth";
import CreatePostDialog from "./CreatePostDialog";
import Post from "./post";
import { useState } from "react";
import Navbar from "./Navbar";
import AddIcon from "@mui/icons-material/Add";
import CircularProgress from "@mui/material/CircularProgress";
import Box from "@mui/material/Box";
import { PostData } from "./types/postType";
import SkeletonChildren from "./Skeleton";

export default function Main() {
  const { user, logout } = useAuth();
  const { posts, isLoading, isPostsLoading, addPost, editPost, deletePost } = usePosts(); // Get logic from hook
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostData | null>(null);

  const handleEditClick = (post: PostData) => {
    setSelectedPost(post); // Remember which post we are editing
    setIsDialogOpen(true); // Open the dialog
  };

  return (
    <div>
      {/* show navbar with user info */}
      <Navbar user={user} onLogout={logout} />

      {/* render posts */}
      <div className=" w-full p-4 bg-main-bg min-h-dvh">
        {isPostsLoading ? (
          <SkeletonChildren />
        ) : (
          posts.map((post, index) => (
            <Post
              key={`${post.id}-${index}`}
              post={post}
              onEditClick={() => handleEditClick(post)}
              onDelete={() => deletePost(post.id)}
            />
          ))
        )}
      </div>

      <CreatePostDialog
        open={isDialogOpen}
        postToEdit={selectedPost}
        onClose={() => {
          setIsDialogOpen(false);
          setSelectedPost(null); // Clear after closing
        }}
        onSubmit={
          selectedPost ? (data) => editPost(selectedPost.id, data) : addPost
        }
        isLoading={isLoading} // Passing the hook state
      />

      <button
        className="group flex fixed bottom-10 right-10 items-center justify-start w-10 h-10 bg-blue-600 text-white rounded-full transition-all duration-300 ease-in-out hover:w-40 overflow-hidden"
        onClick={() => setIsDialogOpen(true)}
      >
        <div className="flex items-center pl-2 pr-3">
          <AddIcon />
          <span className="ml-2 whitespace-nowrap opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            Add New Post
          </span>
        </div>
      </button>
    </div>
  );
}
