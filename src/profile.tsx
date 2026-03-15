import { useAuth } from "./useAuth";
import { usePosts } from "./usePosts";
import Navbar from "./Navbar";
import Post from "./post";
import { useState, useEffect } from "react";
import { useParams } from "react-router";
import { PostData } from "./types/postType";
import CreatePostDialog from "./CreatePostDialog";
import Avatar from "./avatar";
import SkeletonChildren from "./Skeleton";
import { ProfileCard } from "./Skeleton";
import { api } from "./apiClient";

export default function Profile() {
  const { user, logout } = useAuth();

  const { fetchUserPosts, editPost, isLoading, addPost, deletePost } =
    usePosts();

  const { userId } = useParams<{ userId?: string }>();

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedPost, setSelectedPost] = useState<PostData | null>(null);
  const [displayedPosts, setDisplayedPosts] = useState<PostData[]>([]);
  const [viewedUser, setViewedUser] = useState<typeof user | null>(null); // details of the profile being shown
  const [skeleton, setSkeleton] = useState<boolean>(false);
  const handleEditClick = (post: PostData) => {
    setSelectedPost(post); // Remember which post we are editing
    setIsDialogOpen(true); // Open the dialog
  };

  // use a single submit handler so we can patch local state after the API call
  const handleDialogSubmit = async (formData: FormData) => {
    if (selectedPost) {
      const result = await editPost(selectedPost.id, formData);
      if (result?.success && result.post) {
        setDisplayedPosts((prev) =>
          prev.map((p) => (p.id === result.post!.id ? result.post! : p)),
        );
      }
      return result;
    } else {
      const result = await addPost(formData);
      if (result?.success && result.post) {
        setDisplayedPosts((prev) => [result.post!, ...prev]);
      }
      return result;
    }
  };

  useEffect(() => {
    const loadProfileData = async () => {
      // Determine whose ID we are looking at
      const activeId = userId ? parseInt(userId) : user?.id;
      if (!activeId) return;

      try {
        setSkeleton(true);
        // Fetch User Info & Posts in parallel (Faster!)
        const [userRes, postsData] = await Promise.all([
          api.request(`/users/${activeId}`),
          fetchUserPosts(activeId),
        ]);
        const userData = await userRes.json().then((res) => res.data);
        setViewedUser(userData);
        setDisplayedPosts(postsData);
      } catch (err) {
        console.error("Profile load failed", err);
      } finally {
        setSkeleton(false);
      }
    };

    loadProfileData();
  }, [userId, user?.id, fetchUserPosts]); // Only runs when ID changes

  return (
    <div className="bg-main-bg min-h-dvh">
      <CreatePostDialog
        open={isDialogOpen}
        postToEdit={selectedPost}
        onClose={() => {
          setIsDialogOpen(false);
          setSelectedPost(null); // Clear after closing
        }}
        onSubmit={handleDialogSubmit}
        isLoading={isLoading} // Passing the hook state
      />
      <Navbar user={user} onLogout={logout} />

      {skeleton ? (
        <ProfileCard />
      ) : (
        <div className="mt-4 p-4 bg-post-bg border dark:border-0 rounded-lg shadow-md xl:w-2/3 lg:w-2/3 max-sm:w-[95%] max-sm:gap-10 mx-auto flex items-center sm:w-[95%] sm:gap-20 ">
          <Avatar
            src={viewedUser?.image}
            name={viewedUser?.name || "User"}
            size="w-32 h-32"
          />

          <div>
            <h2 className="text-4xl max-sm:text-xl w-fit text-secondary-text">
              {viewedUser?.name}
            </h2>
            <p className="text-gray-700 w-fit text-xl my-2">
              Posts: {viewedUser?.postsCount || displayedPosts.length}
            </p>
            <p className="text-gray-700 w-fit text-xl">
              Comments: {viewedUser?.comments_count}
            </p>
          </div>
        </div>
      )}

      <div className="container mx-auto p-4">
        {skeleton ? (
          <SkeletonChildren />
        ) : (
          [...displayedPosts]
            .reverse()
            .map((post, index) => (
              <Post
                key={`${post.id}-${index}`}
                post={post}
                onEditClick={() => handleEditClick(post)}
                onDelete={() => deletePost(post.id)}
              />
            ))
        )}
      </div>
    </div>
  );
}
